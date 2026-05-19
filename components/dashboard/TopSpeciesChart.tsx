import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { SpeciesRiskData } from "@/lib/types";

interface TopSpeciesChartProps {
  data: SpeciesRiskData[];
}

export function TopSpeciesChart({ data }: TopSpeciesChartProps) {
  const maxRate = Math.max(...data.map((d) => d.damageRate));
  const highestDamaged = data.reduce((max, curr) =>
    curr.damaged > max.damaged ? curr : max
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Damage Rate by Species</CardTitle>
        <CardDescription>
          How often each species causes aircraft damage when struck
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-1.5">
          {data.map((item) => {
            const barWidth = (item.damageRate / maxRate) * 100;
            const isPriority = item.species === highestDamaged.species;

            return (
              <div
                key={item.species}
                className={`flex items-center gap-3 rounded-lg px-2 py-1 ${isPriority ? "bg-aviation-blue/5" : ""}`}
              >
                <span
                  className="w-28 shrink-0 truncate text-xs font-medium text-muted-foreground sm:w-32"
                  title={item.species}
                >
                  {item.species}
                </span>
                <div className="h-4 flex-1 overflow-hidden rounded-sm bg-muted/60">
                  <div
                    className="h-full rounded-sm bg-aviation-blue transition-all duration-500"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
                <span className="w-10 shrink-0 text-right text-xs tabular-nums font-medium text-foreground">
                  {item.damageRate}%
                </span>
              </div>
            );
          })}
        </div>

        {/* Insight */}
        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <p className="text-sm font-medium text-foreground">
            {highestDamaged.species}: {highestDamaged.damaged} damaged aircraft from {highestDamaged.incidents} strikes ({highestDamaged.damageRate}%). That&apos;s the highest absolute damage count of any identified species.
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Reliable species ID requires remains collection, not pilot visual identification at speed.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
