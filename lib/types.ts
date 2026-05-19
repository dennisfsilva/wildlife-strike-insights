export type WildlifeSize = "Small" | "Medium" | "Large";

export type FlightPhase =
  | "Taxi"
  | "Take-off run"
  | "Climb"
  | "Descent"
  | "Approach"
  | "Landing Roll"
  | "Parked";

export type EffectType =
  | "None"
  | "Precautionary Landing"
  | "Aborted Take-off"
  | "Engine Shut Down"
  | "Other";

export type SkyCondition = "No Cloud" | "Some Cloud" | "Overcast";
export interface SizeRiskData {
  size: WildlifeSize;
  incidents: number;
  damageRate: number;
  avgCostPerDamage: number;
  totalCost: number;
}

export interface MonthlyData {
  month: number;
  monthName: string;
  incidents: number;
  damaged: number;
  damageRate: number;
  pctLargeBirds: number;
}

export interface SeasonalSummary {
  summerIncidents: number;
  summerDamageRate: number;
  winterIncidents: number;
  winterDamageRate: number;
  summerPctLarge: number;
  winterPctLarge: number;
  volumeMultiplier: number;
  riskMultiplier: number;
}

export interface SeasonalityData {
  monthly: MonthlyData[];
  summary: SeasonalSummary;
}

export interface WarningEffectivenessData {
  warned: {
    incidents: number;
    damageRate: number;
    cost: number;
  };
  notWarned: {
    incidents: number;
    damageRate: number;
    cost: number;
  };
  reductionPercent: number;
  potentialSavings: number;
}

export interface YearlyTrendData {
  year: number;
  incidents: number;
  damaged: number;
  damageRate: number;
}

export interface SpeciesRiskData {
  species: string;
  incidents: number;
  damaged: number;
  damageRate: number;
  totalCost: number;
}

export interface DashboardMetrics {
  totalIncidents: number;
  totalDamaged: number;
  damagePercent: number;
  unknownSpeciesPercent: number;
  totalCost: number;
  costReportingPercent: number;
  warningReductionPercent: number;
}
