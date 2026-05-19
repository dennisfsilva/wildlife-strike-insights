import { Card, CardContent } from "@/components/ui/card";
import { formatNumber, formatCurrency } from "@/lib/data";
import type { DashboardMetrics } from "@/lib/types";

interface MetricCardProps {
  value: string;
  label: string;
  sublabel: string;
  variant?: "default" | "muted" | "warning";
}

function MetricCard({ value, label, sublabel, variant = "default" }: MetricCardProps) {
  const valueColor = {
    default: "text-foreground",
    muted: "text-muted-foreground",
    warning: "text-risk-medium",
  }[variant];

  return (
    <Card>
      <CardContent className="p-5 sm:p-6">
        <p className={`text-3xl font-bold tracking-tight ${valueColor} sm:text-4xl`}>
          {value}
        </p>
        <p className="mt-2 text-sm font-medium text-foreground">{label}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{sublabel}</p>
      </CardContent>
    </Card>
  );
}

interface HeroMetricsProps {
  metrics: DashboardMetrics;
  dateRange?: { earliest: string; latest: string };
}

export function HeroMetrics({ metrics, dateRange }: HeroMetricsProps) {
  let yearSpan = "";
  if (dateRange) {
    const startYear = new Date(dateRange.earliest).getFullYear();
    const endYear = new Date(dateRange.latest).getFullYear();
    if (!isNaN(startYear) && !isNaN(endYear)) {
      yearSpan = `${startYear}–${endYear}`;
    }
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        value={formatNumber(metrics.totalIncidents)}
        label="Wildlife Strikes Reported"
        sublabel={yearSpan ? `FAA Wildlife Strike Database (${yearSpan})` : "FAA Wildlife Strike Database"}
      />
      <MetricCard
        value={`${metrics.damagePercent}%`}
        label="Resulted in Aircraft Damage"
        sublabel={`${formatNumber(metrics.totalDamaged)} confirmed damage incidents`}
        variant="default"
      />
      <MetricCard
        value={`${metrics.unknownSpeciesPercent}%`}
        label="Species Not Identified"
        sublabel="Identification depends on remains collection"
        variant="warning"
      />
      <MetricCard
        value={formatCurrency(metrics.totalCost)}
        label="Total Recorded Cost"
        sublabel={`From ${formatNumber(metrics.totalDamaged)} damage incidents over ${yearSpan || "12 years"}`}
      />
    </div>
  );
}
