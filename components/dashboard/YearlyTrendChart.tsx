import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { YearlyTrendData } from "@/lib/types";

interface YearlyTrendChartProps {
  data: YearlyTrendData[];
}

export function YearlyTrendChart({ data }: YearlyTrendChartProps) {
  const maxIncidents = Math.max(...data.map((d) => d.incidents));
  const firstYear = data[0];
  const lastYear = data[data.length - 1];

  const trend =
    firstYear && lastYear && lastYear.incidents > firstYear.incidents
      ? "increasing"
      : "decreasing";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Incidents Over Time</CardTitle>
        <CardDescription>
          Reporting volume is{" "}
          <span className="font-medium text-foreground">
            {trend}
          </span>
          {firstYear && lastYear && (
            <>, from {firstYear.incidents.toLocaleString()} ({firstYear.year}) to {lastYear.incidents.toLocaleString()} ({lastYear.year}). Growth likely reflects improved reporting practices, not more strikes.</>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-1.5">
          {data.map((d) => {
            const barWidth = maxIncidents > 0 ? (d.incidents / maxIncidents) * 100 : 0;
            const isPeak = d.incidents === maxIncidents;
            return (
              <div key={d.year} className={`flex items-center gap-3 rounded-lg px-2 py-1 ${isPeak ? "bg-aviation-blue/5" : ""}`}>
                <span className="w-10 text-xs tabular-nums text-muted-foreground">{d.year}</span>
                <div className="h-4 flex-1 overflow-hidden rounded-sm bg-muted/60">
                  <div
                    className="h-full rounded-sm bg-aviation-blue transition-all duration-500"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
                <span className="w-12 text-right text-xs tabular-nums text-muted-foreground">
                  {d.incidents.toLocaleString()}
                </span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
