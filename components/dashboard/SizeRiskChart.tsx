import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { calculateRiskMultiplier } from "@/lib/data";
import type { SizeRiskData } from "@/lib/types";

interface SizeRiskChartProps {
  data: SizeRiskData[];
}

function getRiskColor(damageRate: number) {
  if (damageRate >= 20) return { bar: "bg-risk-high", text: "text-risk-high" };
  if (damageRate >= 10) return { bar: "bg-risk-medium", text: "text-risk-medium" };
  return { bar: "bg-risk-low", text: "text-risk-low" };
}

export function SizeRiskChart({ data }: SizeRiskChartProps) {
  const maxRate = Math.max(...data.map((d) => d.damageRate));
  const multiplier = calculateRiskMultiplier(data);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk by Wildlife Size</CardTitle>
        <CardDescription>
          Damage rate per size category. The strongest predictor of aircraft damage.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-4">
          {data.map((item) => {
            const { bar, text } = getRiskColor(item.damageRate);
            const barWidth = (item.damageRate / maxRate) * 100;

            return (
              <div key={item.size} className="space-y-1.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-foreground">{item.size}</span>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-lg font-bold tabular-nums ${text}`}>
                      {item.damageRate}%
                    </span>
                    <span className="text-xs text-muted-foreground">
                      of {item.incidents.toLocaleString()} strikes
                    </span>
                  </div>
                </div>
                <div className="h-3 overflow-hidden rounded-sm bg-muted/60">
                  <div
                    className={`h-full rounded-sm ${bar} transition-all duration-500`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <p className="text-sm font-medium text-foreground">
            Large wildlife are <span className="font-bold text-risk-high">{multiplier}x more likely</span> to cause damage than small wildlife.
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Capturing wildlife size in reports enables immediate risk stratification, even when species is unknown.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
