import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { WarningEffectivenessData } from "@/lib/types";

interface WarningEffectivenessProps {
  data: WarningEffectivenessData;
}

export function WarningEffectiveness({ data }: WarningEffectivenessProps) {
  const { warned, notWarned } = data;

  // Visual: comparative bar showing both rates on the same scale
  const maxRate = Math.max(warned.damageRate, notWarned.damageRate);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Warning System Effectiveness</CardTitle>
        <CardDescription>
          Damage rate comparison when pilots receive wildlife advisories
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-4">
          {/* Warned */}
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-foreground">Pilot warned</span>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold tabular-nums text-risk-low">
                  {warned.damageRate}%
                </span>
                <span className="text-xs text-muted-foreground">
                  of {warned.incidents.toLocaleString()} strikes
                </span>
              </div>
            </div>
            <div className="h-3 overflow-hidden rounded-sm bg-muted/60">
              <div
                className="h-full rounded-sm bg-risk-low transition-all duration-500"
                style={{ width: `${(warned.damageRate / maxRate) * 100}%` }}
              />
            </div>
          </div>

          {/* Not warned */}
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-foreground">Not warned</span>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold tabular-nums text-risk-high">
                  {notWarned.damageRate}%
                </span>
                <span className="text-xs text-muted-foreground">
                  of {notWarned.incidents.toLocaleString()} strikes
                </span>
              </div>
            </div>
            <div className="h-3 overflow-hidden rounded-sm bg-muted/60">
              <div
                className="h-full rounded-sm bg-risk-high transition-all duration-500"
                style={{ width: `${(notWarned.damageRate / maxRate) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Key insight */}
        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <p className="text-sm font-medium text-foreground">
            A {(notWarned.damageRate - warned.damageRate).toFixed(1)} percentage point gap in damage rate between warned and unwarned pilots.
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            This is an observed correlation. Airports with warning systems may also have better wildlife management programs overall.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
