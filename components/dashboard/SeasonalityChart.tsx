import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { SeasonalityData } from "@/lib/types";

interface SeasonalityChartProps {
  data: SeasonalityData;
}

function getRiskColor(damageRate: number): { bar: string; text: string; level: "low" | "medium" | "high" } {
  if (damageRate >= 15) return { bar: "bg-risk-high", text: "text-risk-high", level: "high" };
  if (damageRate >= 10) return { bar: "bg-risk-medium", text: "text-risk-medium", level: "medium" };
  return { bar: "bg-risk-low", text: "text-risk-low", level: "low" };
}

const LEGEND_ITEMS = [
  { level: "low", color: "bg-risk-low", label: "< 10%" },
  { level: "medium", color: "bg-risk-medium", label: "10–15%" },
  { level: "high", color: "bg-risk-high", label: "> 15%" },
] as const;

export function SeasonalityChart({ data }: SeasonalityChartProps) {
  const { monthly, summary } = data;
  const maxIncidents = Math.max(...monthly.map((m) => m.incidents));
  const maxDamageRate = Math.max(...monthly.map((m) => m.damageRate));

  const levelsPresent = new Set(monthly.map((m) => getRiskColor(m.damageRate).level));

  const peakRisk = getRiskColor(maxDamageRate);
  const peakBg = { low: "bg-risk-low/5", medium: "bg-risk-medium/5", high: "bg-risk-high/5" }[peakRisk.level];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Seasonal Risk Pattern</CardTitle>
        <CardDescription>
          Monthly incident volume. Bar color shows damage rate.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-1.5">
          {monthly.map((month) => {
            const barWidth = maxIncidents > 0 ? (month.incidents / maxIncidents) * 100 : 0;
            const { bar, text } = getRiskColor(month.damageRate);
            const isPeak = month.damageRate === maxDamageRate;

            return (
              <div
                key={month.month}
                className={`flex items-center gap-3 rounded-lg px-2 py-1 ${isPeak ? peakBg : ""}`}
              >
                <span className="w-8 text-xs font-medium text-muted-foreground">{month.monthName}</span>
                <div className="h-4 flex-1 overflow-hidden rounded-sm bg-muted/60">
                  <div
                    className={`h-full rounded-sm ${bar} transition-all duration-500`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
                <span className="w-12 text-right text-xs tabular-nums text-muted-foreground">
                  {month.incidents.toLocaleString()}
                </span>
                <span className={`w-10 text-right text-xs tabular-nums font-medium ${text}`}>
                  {month.damageRate}%
                </span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <span>Damage rate:</span>
          {LEGEND_ITEMS.filter((item) => levelsPresent.has(item.level)).map((item) => (
            <div key={item.level} className="flex items-center gap-1.5">
              <div className={`size-2.5 rounded-full ${item.color}`} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Insight */}
        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <p className="text-sm font-medium text-foreground">
            Summer has {summary.volumeMultiplier}x more incidents, but winter strikes are{" "}
            {summary.riskMultiplier}x more likely to cause damage.
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Winter has {summary.winterPctLarge}% large wildlife vs {summary.summerPctLarge}% in summer. The seasonal risk difference is driven by wildlife size.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
