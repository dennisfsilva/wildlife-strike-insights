import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { WildlifeSize, FlightPhase, EffectType, SkyCondition } from "@/lib/types";

interface ConfirmationProps {
  data: {
    date: string;
    time: string;
    airport: string;
    flightPhase: FlightPhase | "";
    wildlifeSize: WildlifeSize | "";
    speciesIdentified: boolean | null;
    species: string;
    speciesOther: string;
    numberStruck: string;
    pilotWarned: boolean | null;
    effect: EffectType | "";
    damageObserved: string;
    affectedParts: string[];
    estimatedCost: string;
    conditionsSky: SkyCondition | "";
    conditionsPrecipitation: string[];
    remarks: string;
    remainsVisible: boolean;
    altitude: string;
  };
  onReset: () => void;
  sizeDamageRates: Record<WildlifeSize, number>;
}

export function Confirmation({ data, onReset, sizeDamageRates }: ConfirmationProps) {
  const damageRate = data.wildlifeSize ? sizeDamageRates[data.wildlifeSize as WildlifeSize] : 0;

  const formattedDate = (() => {
    if (!data.date) return "Not specified";
    const [year, month, day] = data.date.split("-");
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const monthName = months[parseInt(month!, 10) - 1] ?? month;
    const datePart = `${monthName} ${parseInt(day!, 10)}, ${year}`;
    if (!data.time) return datePart;
    const [h, m] = data.time.split(":");
    const hour = parseInt(h!, 10);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${datePart}, ${hour12}:${m} ${ampm}`;
  })();

  return (
    <div className="space-y-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-risk-low/10">
        <CircleCheck className="size-8 text-risk-low" />
      </div>

      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Report Submitted</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Thank you for contributing to aviation safety.
        </p>
      </div>

      <Card>
        <CardContent className="p-4 text-left">
          <h3 className="mb-3 font-semibold text-foreground">Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date & Time</span>
              <span>{formattedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Airport</span>
              <span>{data.airport || "Not specified"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Flight Phase</span>
              <span>{data.flightPhase || "Not specified"}</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Size</span>
              <span className="font-medium">
                {data.wildlifeSize}{" "}
                <span className="text-muted-foreground">({damageRate}% damage risk)</span>
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Species</span>
              <span>{data.species === "Other" ? data.speciesOther : data.species || "Unknown"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Number</span>
              <span>{data.numberStruck || "Not specified"}</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Warned</span>
              <span>
                {data.pilotWarned === true ? "Yes" : data.pilotWarned === false ? "No" : "N/A"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Effect</span>
              <span>{data.effect || "Not specified"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Damage</span>
              <span>{data.damageObserved === "confirmed" ? "Yes" : data.damageObserved === "none" ? "No" : "Not specified"}</span>
            </div>
            {data.affectedParts.length > 0 && (
              <div className="flex justify-between gap-4">
                <span className="shrink-0 text-muted-foreground">Affected</span>
                <span className="text-right">{data.affectedParts.join(", ")}</span>
              </div>
            )}
            {data.estimatedCost && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Cost</span>
                <span>${Number(data.estimatedCost).toLocaleString()}</span>
              </div>
            )}
            {(data.conditionsSky || data.conditionsPrecipitation.length > 0) && (
              <>
                <Separator className="my-2" />
                {data.conditionsSky && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sky</span>
                    <span>{data.conditionsSky}</span>
                  </div>
                )}
                {data.conditionsPrecipitation.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Precipitation</span>
                    <span>{data.conditionsPrecipitation.join(", ")}</span>
                  </div>
                )}
              </>
            )}
            {data.altitude && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Altitude</span>
                <span>{Number(data.altitude).toLocaleString()} ft</span>
              </div>
            )}
            {data.remarks && (
              <div>
                <span className="text-muted-foreground">Notes</span>
                <p className="mt-1">{data.remarks}</p>
              </div>
            )}
            {data.remainsVisible && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Remains</span>
                <span className="text-risk-medium">Visible on aircraft</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-sm text-muted-foreground">
        This report feeds into the wildlife strike analytics dashboard, helping track warning system effectiveness, improve cost accuracy, and identify high-risk species.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button onClick={onReset}>Submit Another Report</Button>
        <Button variant="outline" asChild>
          <Link href="/dashboard">Back to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
