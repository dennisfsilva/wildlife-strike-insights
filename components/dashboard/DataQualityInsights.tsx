import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface DataQualityProps {
  dataQuality: {
    totalDamaged: number;
    unknownSpecies: {
      percent: number;
    };
    costData: {
      likelyIncorrectPercent: number;
    };
  };
  remainsCollectedPercent: number;
}

export function DataQualityInsights({ dataQuality, remainsCollectedPercent }: DataQualityProps) {
  const items = [
    {
      title: "Cost Accuracy",
      finding: `${dataQuality.costData.likelyIncorrectPercent}% of damaged incidents report $0 cost despite serious effects like engine shutdowns and aborted takeoffs. The cost field is filled in, but the value contradicts what happened.`,
      solution: "The report form only shows cost and affected parts when damage is confirmed. No damage means no cost questions, preventing contradictions before they enter the data.",
    },
    {
      title: "Species Identification",
      finding: `${dataQuality.unknownSpecies.percent}% of species are unidentified. Pilots can't visually ID wildlife at flight speed, so this is expected. The real pipeline is remains collection, but only ${remainsCollectedPercent}% of remains are currently collected.`,
      solution: "A \"Remains visible?\" toggle in the form triggers the collection workflow for professional lab identification, the only reliable way to ID species.",
    },
    {
      title: "Structured Observations",
      finding: "Valuable observations like flock size, strike location on the aircraft, and wildlife behaviour are buried in free-text remarks. This data can't be filtered, aggregated, or analysed at scale.",
      solution: "Structured fields capture affected parts, number struck, and flight conditions as selectable options, so every report is immediately usable for analysis.",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>How Structured Reporting Helps</CardTitle>
        <CardDescription>
          Three data quality patterns in the current dataset, and how the report form addresses each
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="rounded-lg border border-border bg-muted/30 p-4">
              <p className="text-sm font-semibold text-foreground">{item.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.finding}</p>
              <div className="mt-3 border-t border-border pt-3">
                <p className="text-sm text-foreground">{item.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
