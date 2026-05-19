import { parseCSV, parseCost } from "./csv-parser";
import type {
  WildlifeSize,
  SizeRiskData,
  SpeciesRiskData,
  WarningEffectivenessData,
  DashboardMetrics,
  MonthlyData,
  SeasonalSummary,
  SeasonalityData,
  YearlyTrendData,
} from "./types";

const VALID_SIZES: WildlifeSize[] = ["Small", "Medium", "Large"];

const MIN_SAMPLE_SIZE = 30;

export interface DataQualityMetrics {
  totalIncidents: number;
  totalDamaged: number;
  unknownSpecies: {
    total: number;
    percent: number;
    small: { count: number; percent: number };
    medium: { count: number; percent: number };
    large: { count: number; percent: number };
    totalCost: number;
    costPercent: number;
  };
  costData: {
    totalCost: number;
    incidentsWithCost: number;
    damagedWithCost: number;
    damagedWithoutCost: number;
    likelyIncorrect: number;
    possiblyAccurate: number;
    likelyIncorrectPercent: number;
    noDamageWithCost: number;
    noDamageWithoutCost: number;
  };
  effectData: {
    none: number;
    precautionaryLanding: number;
    abortedTakeoff: number;
    engineShutDown: number;
    other: number;
    emptyWhenDamagedPercent: number;
  };
  remainsCollectedPercent: number;
  precipitationEmptyPercent: number;
  remarksEmptyPercent: number;
  dateRange: {
    earliest: string;
    latest: string;
  };
}

export interface ProcessedData {
  metrics: DashboardMetrics;
  sizeRiskData: SizeRiskData[];
  topDamagingSpecies: SpeciesRiskData[];
  warningEffectiveness: WarningEffectivenessData;
  dataQuality: DataQualityMetrics;
  seasonality: SeasonalityData;
  yearlyTrend: YearlyTrendData[];
}

export function processData(csvContent: string): ProcessedData {
  const records = parseCSV(csvContent);
  const totalIncidents = records.length;

  const damagedRecords = records.filter((r) => r.Damage === "Caused damage");
  const noDamageRecords = records.filter((r) => r.Damage === "No damage");
  const totalDamaged = damagedRecords.length;

  let totalCost = 0;
  let incidentsWithCost = 0;
  records.forEach((r) => {
    const cost = parseCost(r.Cost);
    if (cost > 0) {
      totalCost += cost;
      incidentsWithCost++;
    }
  });

  const sizeStats: Record<string, { total: number; damaged: number; cost: number }> = {};
  VALID_SIZES.forEach((size) => {
    sizeStats[size] = { total: 0, damaged: 0, cost: 0 };
  });

  records.forEach((r) => {
    const size = r.WildlifeSize;
    if (VALID_SIZES.includes(size as WildlifeSize)) {
      sizeStats[size]!.total++;
      if (r.Damage === "Caused damage") {
        sizeStats[size]!.damaged++;
      }
      sizeStats[size]!.cost += parseCost(r.Cost);
    }
  });

  const sizeRiskData: SizeRiskData[] = VALID_SIZES.map((size) => {
    const stats = sizeStats[size]!;
    const damageRate = stats.total > 0 ? (stats.damaged / stats.total) * 100 : 0;
    const avgCostPerDamage = stats.damaged > 0 ? Math.round(stats.cost / stats.damaged) : 0;
    return {
      size,
      incidents: stats.total,
      damageRate: Math.round(damageRate * 10) / 10,
      avgCostPerDamage,
      totalCost: Math.round(stats.cost),
    };
  }).sort((a, b) => b.damageRate - a.damageRate);

  const speciesStats: Record<string, { total: number; damaged: number; cost: number }> = {};

  records.forEach((r) => {
    const species = r.WildlifeSpecies || "Unknown";
    if (!speciesStats[species]) {
      speciesStats[species] = { total: 0, damaged: 0, cost: 0 };
    }
    speciesStats[species]!.total++;
    if (r.Damage === "Caused damage") {
      speciesStats[species]!.damaged++;
    }
    speciesStats[species]!.cost += parseCost(r.Cost);
  });

  let unknownTotal = 0;
  let unknownSmall = 0;
  let unknownMedium = 0;
  let unknownLarge = 0;
  let unknownCost = 0;

  records.forEach((r) => {
    const species = r.WildlifeSpecies || "";
    if (species.toLowerCase().includes("unknown")) {
      unknownTotal++;
      unknownCost += parseCost(r.Cost);

      if (species.includes("small")) unknownSmall++;
      else if (species.includes("medium")) unknownMedium++;
      else if (species.includes("large")) unknownLarge++;
    }
  });

  // Top damaging species (known species only, min 30 incidents for statistical reliability)
  const topDamagingSpecies: SpeciesRiskData[] = Object.entries(speciesStats)
    .filter(([name, s]) => s.total >= MIN_SAMPLE_SIZE && !name.toLowerCase().includes("unknown"))
    .map(([name, s]) => ({
      species: name,
      incidents: s.total,
      damaged: s.damaged,
      damageRate: s.total > 0 ? Math.round((s.damaged / s.total) * 1000) / 10 : 0,
      totalCost: Math.round(s.cost),
    }))
    .sort((a, b) => b.damageRate - a.damageRate)
    .slice(0, 10);

  let damagedWithCost = 0;
  let damagedWithoutCost = 0;
  let likelyIncorrect = 0;
  let possiblyAccurate = 0;

  const SERIOUS_EFFECTS = ["Engine Shut Down", "Aborted Take-off", "Precautionary Landing", "Other"];

  damagedRecords.forEach((r) => {
    const cost = parseCost(r.Cost);
    const effect = r.Effect || "";

    if (cost > 0) {
      damagedWithCost++;
    } else {
      damagedWithoutCost++;
      if (SERIOUS_EFFECTS.includes(effect)) {
        likelyIncorrect++;
      } else if (effect === "None") {
        possiblyAccurate++;
      }
    }
  });

  let noDamageWithCost = 0;
  let noDamageWithoutCost = 0;

  noDamageRecords.forEach((r) => {
    const cost = parseCost(r.Cost);
    if (cost > 0) {
      noDamageWithCost++;
    } else {
      noDamageWithoutCost++;
    }
  });

  let effectNone = 0;
  let effectPrecautionary = 0;
  let effectAborted = 0;
  let effectEngineShutdown = 0;
  let effectOther = 0;

  records.forEach((r) => {
    const effect = r.Effect || "";
    if (effect === "None" || effect === "") effectNone++;
    else if (effect === "Precautionary Landing") effectPrecautionary++;
    else if (effect === "Aborted Take-off") effectAborted++;
    else if (effect === "Engine Shut Down") effectEngineShutdown++;
    else effectOther++;
  });

  const parsedDates: Date[] = [];
  records.forEach((r) => {
    const dateStr = r.FlightDate;
    if (dateStr) {
      const parts = dateStr.split(" ")[0]?.split("/");
      if (parts && parts.length === 3) {
        const month = parseInt(parts[0]!, 10);
        const day = parseInt(parts[1]!, 10);
        let year = parseInt(parts[2]!, 10);
        if (year < 50) year += 2000;
        else if (year < 100) year += 1900;

        const date = new Date(year, month - 1, day);
        if (!isNaN(date.getTime())) {
          parsedDates.push(date);
        }
      }
    }
  });

  const minDate = parsedDates.length > 0 ? new Date(Math.min(...parsedDates.map(d => d.getTime()))) : null;
  const maxDate = parsedDates.length > 0 ? new Date(Math.max(...parsedDates.map(d => d.getTime()))) : null;

  const dataQuality: DataQualityMetrics = {
    totalIncidents,
    totalDamaged,
    unknownSpecies: {
      total: unknownTotal,
      percent: Math.round((unknownTotal / totalIncidents) * 1000) / 10,
      small: {
        count: unknownSmall,
        percent: Math.round((unknownSmall / totalIncidents) * 1000) / 10,
      },
      medium: {
        count: unknownMedium,
        percent: Math.round((unknownMedium / totalIncidents) * 1000) / 10,
      },
      large: {
        count: unknownLarge,
        percent: Math.round((unknownLarge / totalIncidents) * 1000) / 10,
      },
      totalCost: Math.round(unknownCost),
      costPercent: totalCost > 0 ? Math.round((unknownCost / totalCost) * 1000) / 10 : 0,
    },
    costData: {
      totalCost: Math.round(totalCost),
      incidentsWithCost,
      damagedWithCost,
      damagedWithoutCost,
      likelyIncorrect,
      possiblyAccurate,
      likelyIncorrectPercent:
        totalDamaged > 0 ? Math.round((likelyIncorrect / totalDamaged) * 1000) / 10 : 0,
      noDamageWithCost,
      noDamageWithoutCost,
    },
    effectData: {
      none: effectNone,
      precautionaryLanding: effectPrecautionary,
      abortedTakeoff: effectAborted,
      engineShutDown: effectEngineShutdown,
      other: effectOther,
      emptyWhenDamagedPercent: totalDamaged > 0
        ? Math.round(
            (damagedRecords.filter((r) => !r.Effect || r.Effect.trim() === "").length / totalDamaged) * 1000
          ) / 10
        : 0,
    },
    remainsCollectedPercent: Math.round(
      (records.filter((r) => r["RemainsCollected?"] === "True").length / totalIncidents) * 1000
    ) / 10,
    precipitationEmptyPercent: Math.round(
      (records.filter((r) => !r.ConditionsPrecipitation || r.ConditionsPrecipitation.trim() === "").length / totalIncidents) * 1000
    ) / 10,
    remarksEmptyPercent: Math.round(
      (records.filter((r) => !r.Remarks || r.Remarks.trim() === "").length / totalIncidents) * 1000
    ) / 10,
    dateRange: {
      earliest: minDate ? minDate.toLocaleDateString("en-US") : "Unknown",
      latest: maxDate ? maxDate.toLocaleDateString("en-US") : "Unknown",
    },
  };

  const warnedYes = records.filter((r) => r.PilotWarned === "Y");
  const warnedNo = records.filter((r) => r.PilotWarned === "N");

  const warnedYesDamaged = warnedYes.filter((r) => r.Damage === "Caused damage").length;
  const warnedNoDamaged = warnedNo.filter((r) => r.Damage === "Caused damage").length;

  let warnedYesCost = 0;
  let warnedNoCost = 0;
  warnedYes.forEach((r) => (warnedYesCost += parseCost(r.Cost)));
  warnedNo.forEach((r) => (warnedNoCost += parseCost(r.Cost)));

  const warnedYesRate = warnedYes.length > 0 ? (warnedYesDamaged / warnedYes.length) * 100 : 0;
  const warnedNoRate = warnedNo.length > 0 ? (warnedNoDamaged / warnedNo.length) * 100 : 0;

  const reductionPercent =
    warnedNoRate > 0 ? Math.round(((warnedNoRate - warnedYesRate) / warnedNoRate) * 100) : 0;

  const potentialDamageAvoided = Math.round(
    warnedNo.length * ((warnedNoRate - warnedYesRate) / 100)
  );
  const avgDamageCost = totalDamaged > 0 ? totalCost / totalDamaged : 0;
  const potentialSavings = Math.round(potentialDamageAvoided * avgDamageCost);

  const warningEffectiveness: WarningEffectivenessData = {
    warned: {
      incidents: warnedYes.length,
      damageRate: Math.round(warnedYesRate * 10) / 10,
      cost: Math.round(warnedYesCost),
    },
    notWarned: {
      incidents: warnedNo.length,
      damageRate: Math.round(warnedNoRate * 10) / 10,
      cost: Math.round(warnedNoCost),
    },
    reductionPercent,
    potentialSavings,
  };

  // Seasonality computation
  const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthStats: Record<number, { total: number; damaged: number; large: number }> = {};
  for (let m = 1; m <= 12; m++) {
    monthStats[m] = { total: 0, damaged: 0, large: 0 };
  }

  records.forEach((r) => {
    const dateStr = r.FlightDate;
    if (dateStr) {
      const parts = dateStr.split(" ")[0]?.split("/");
      if (parts && parts.length >= 1) {
        const month = parseInt(parts[0]!, 10);
        if (month >= 1 && month <= 12) {
          monthStats[month]!.total++;
          if (r.Damage === "Caused damage") {
            monthStats[month]!.damaged++;
          }
          if (r.WildlifeSize === "Large") {
            monthStats[month]!.large++;
          }
        }
      }
    }
  });

  const monthly: MonthlyData[] = [];
  for (let m = 1; m <= 12; m++) {
    const s = monthStats[m]!;
    monthly.push({
      month: m,
      monthName: MONTH_NAMES[m - 1]!,
      incidents: s.total,
      damaged: s.damaged,
      damageRate: s.total > 0 ? Math.round((s.damaged / s.total) * 1000) / 10 : 0,
      pctLargeBirds: s.total > 0 ? Math.round((s.large / s.total) * 1000) / 10 : 0,
    });
  }

  const summer = [6, 7, 8].reduce((acc, m) => {
    const s = monthStats[m]!;
    return { total: acc.total + s.total, damaged: acc.damaged + s.damaged, large: acc.large + s.large };
  }, { total: 0, damaged: 0, large: 0 });
  const winter = [12, 1, 2].reduce((acc, m) => {
    const s = monthStats[m]!;
    return { total: acc.total + s.total, damaged: acc.damaged + s.damaged, large: acc.large + s.large };
  }, { total: 0, damaged: 0, large: 0 });

  const summerDamageRate = summer.total > 0 ? (summer.damaged / summer.total) * 100 : 0;
  const winterDamageRate = winter.total > 0 ? (winter.damaged / winter.total) * 100 : 0;
  const summerPctLarge = summer.total > 0 ? (summer.large / summer.total) * 100 : 0;
  const winterPctLarge = winter.total > 0 ? (winter.large / winter.total) * 100 : 0;

  const seasonalSummary: SeasonalSummary = {
    summerIncidents: summer.total,
    summerDamageRate: Math.round(summerDamageRate * 10) / 10,
    winterIncidents: winter.total,
    winterDamageRate: Math.round(winterDamageRate * 10) / 10,
    summerPctLarge: Math.round(summerPctLarge * 10) / 10,
    winterPctLarge: Math.round(winterPctLarge * 10) / 10,
    volumeMultiplier: winter.total > 0 ? Math.round((summer.total / winter.total) * 10) / 10 : 0,
    riskMultiplier: summerDamageRate > 0 ? Math.round((winterDamageRate / summerDamageRate) * 10) / 10 : 0,
  };

  const seasonality: SeasonalityData = { monthly, summary: seasonalSummary };

  // Yearly trend computation
  const yearStats: Record<number, { total: number; damaged: number }> = {};
  records.forEach((r) => {
    const dateStr = r.FlightDate;
    if (dateStr) {
      const parts = dateStr.split(" ")[0]?.split("/");
      if (parts && parts.length === 3) {
        let year = parseInt(parts[2]!, 10);
        if (year < 50) year += 2000;
        else if (year < 100) year += 1900;
        if (year >= 2000 && year <= 2020) {
          if (!yearStats[year]) yearStats[year] = { total: 0, damaged: 0 };
          yearStats[year]!.total++;
          if (r.Damage === "Caused damage") yearStats[year]!.damaged++;
        }
      }
    }
  });

  const yearlyTrend: YearlyTrendData[] = Object.entries(yearStats)
    .map(([y, s]) => ({
      year: parseInt(y, 10),
      incidents: s.total,
      damaged: s.damaged,
      damageRate: s.total > 0 ? Math.round((s.damaged / s.total) * 1000) / 10 : 0,
    }))
    .sort((a, b) => a.year - b.year);

  const metrics: DashboardMetrics = {
    totalIncidents,
    totalDamaged,
    damagePercent: totalIncidents > 0 ? Math.round((totalDamaged / totalIncidents) * 1000) / 10 : 0,
    unknownSpeciesPercent: dataQuality.unknownSpecies.percent,
    totalCost: Math.round(totalCost),
    costReportingPercent: totalIncidents > 0 ? Math.round((incidentsWithCost / totalIncidents) * 1000) / 10 : 0,
    warningReductionPercent: reductionPercent,
  };

  return {
    metrics,
    sizeRiskData,
    topDamagingSpecies,
    warningEffectiveness,
    dataQuality,
    seasonality,
    yearlyTrend,
  };
}

export function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `$${Math.round(value / 1000)}K`;
  }
  return `$${value}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

export function calculateRiskMultiplier(sizeData: SizeRiskData[]): number {
  const largeRate = sizeData.find((d) => d.size === "Large")?.damageRate ?? 0;
  const smallRate = sizeData.find((d) => d.size === "Small")?.damageRate ?? 1;
  return Math.round((largeRate / smallRate) * 10) / 10;
}
