import Link from "next/link";
import { FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import {
  AboutCallout,
  HeroMetrics,
  SizeRiskChart,
  SeasonalityChart,
  TopSpeciesChart,
  WarningEffectiveness,
  DataQualityInsights,
  YearlyTrendChart,
} from "@/components/dashboard";
import { getData } from "@/lib/get-data";

export default function DashboardPage() {
  const data = getData();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader
        title="Wildlife Strike Overview"
        subtitle="Aviation safety analytics"
        action={
          <Button asChild size="sm">
            <Link href="/report"><FileText className="size-4" /> Pilot Report</Link>
          </Button>
        }
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 p-4 md:p-8">
        <AboutCallout />

        <section>
          <HeroMetrics
            metrics={data.metrics}
            dateRange={data.dataQuality.dateRange}
          />
        </section>

        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-foreground">Trend</h2>
            <p className="text-sm text-muted-foreground">Is this getting better or worse?</p>
          </div>
          <YearlyTrendChart data={data.yearlyTrend} />
        </section>

        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-foreground">Risk Analysis</h2>
            <p className="text-sm text-muted-foreground">How wildlife size drives damage probability</p>
          </div>
          <SizeRiskChart data={data.sizeRiskData} />
        </section>

        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-foreground">Patterns</h2>
            <p className="text-sm text-muted-foreground">When strikes peak and which species are most dangerous</p>
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            <SeasonalityChart data={data.seasonality} />
            <TopSpeciesChart data={data.topDamagingSpecies} />
          </div>
        </section>

        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-foreground">Prevention</h2>
            <p className="text-sm text-muted-foreground">Warning system effectiveness</p>
          </div>
          <WarningEffectiveness data={data.warningEffectiveness} />
        </section>

        <section>
          <DataQualityInsights
            dataQuality={data.dataQuality}
            remainsCollectedPercent={data.dataQuality.remainsCollectedPercent}
          />
        </section>
      </main>

      <AppFooter />
    </div>
  );
}
