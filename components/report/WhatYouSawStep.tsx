import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { WildlifeSize } from "@/lib/types";

interface WhatYouSawStepProps {
  data: {
    wildlifeSize: WildlifeSize | "";
    speciesIdentified: boolean | null;
    species: string;
    speciesOther: string;
    numberStruck: string;
  };
  onChange: (field: string, value: string | boolean) => void;
  sizeDamageRates: Record<WildlifeSize, number>;
  sizeRiskMultiplier: number;
}

const sizeOptions: { size: WildlifeSize; examples: string }[] = [
  { size: "Small", examples: "Sparrow, starling, dove" },
  { size: "Medium", examples: "Pigeon, gull, duck" },
  { size: "Large", examples: "Goose, eagle, vulture" },
];

const commonSpecies = [
  "Canada goose",
  "Gull (unknown type)",
  "Starling",
  "Pigeon/Dove",
  "Hawk",
  "Vulture",
  "Duck",
  "White-tailed deer",
  "Killdeer",
  "Other",
];

const numberOptions = ["1", "2 to 10", "11 to 100", "Over 100"];

const riskLevel = (rate: number) => {
  if (rate < 10) return { label: "Low risk", className: "text-risk-low" };
  if (rate < 30) return { label: "Medium risk", className: "text-risk-medium" };
  return { label: "High risk", className: "text-risk-high" };
};

export function WhatYouSawStep({ data, onChange, sizeDamageRates, sizeRiskMultiplier }: WhatYouSawStepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div>
          <Label className="text-base">
            Wildlife size <span className="text-risk-high">*</span>
          </Label>
          <p className="mt-1 text-sm text-muted-foreground">
            This is the most important field for risk assessment
          </p>
        </div>
        <RadioGroup
          value={data.wildlifeSize}
          onValueChange={(value) => onChange("wildlifeSize", value)}
          className="gap-2"
        >
          {sizeOptions.map(({ size, examples }) => {
            const rate = sizeDamageRates[size];
            const risk = riskLevel(rate);
            return (
              <Label
                key={size}
                htmlFor={`size-${size}`}
                className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 font-normal has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5"
              >
                <RadioGroupItem value={size} id={`size-${size}`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{size}</p>
                    <span className={`text-xs font-medium ${risk.className}`}>
                      {rate}% · {risk.label}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{examples}</p>
                </div>
              </Label>
            );
          })}
        </RadioGroup>
        <p className="text-xs text-muted-foreground">
          Large wildlife is {sizeRiskMultiplier}x more likely to cause damage than small wildlife.
        </p>
      </div>

      <div className="space-y-3">
        <Label>Could you identify the species?</Label>
        <RadioGroup
          value={data.speciesIdentified === true ? "yes" : data.speciesIdentified === false ? "no" : ""}
          onValueChange={(value) => {
            const identified = value === "yes";
            onChange("speciesIdentified", identified);
            if (!identified) {
              onChange("species", "");
            }
          }}
          className="flex flex-wrap gap-4"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="yes" id="species-yes" />
            <Label htmlFor="species-yes" className="font-normal">Yes, I recognized it</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="no" id="species-no" />
            <Label htmlFor="species-no" className="font-normal">No / Unsure</Label>
          </div>
        </RadioGroup>
      </div>

      {data.speciesIdentified && (
        <div className="space-y-2">
          <Label>Select species:</Label>
          <Select
            value={data.species}
            onValueChange={(value) => {
              onChange("species", value);
              if (value !== "Other") onChange("speciesOther", "");
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choose a species" />
            </SelectTrigger>
            <SelectContent>
              {commonSpecies.map((species) => (
                <SelectItem key={species} value={species}>
                  {species}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {data.species === "Other" && (
            <Input
              type="text"
              placeholder="Enter species name"
              value={data.speciesOther}
              onChange={(e) => onChange("speciesOther", e.target.value)}
            />
          )}
          <p className="text-xs text-muted-foreground">
            Don&apos;t see the species? Select &ldquo;Other&rdquo; to type it in. SIZE is what matters most for risk
            assessment.
          </p>
        </div>
      )}

      <div className="space-y-2">
        <Label>Number struck</Label>
        <Select
          value={data.numberStruck}
          onValueChange={(value) => onChange("numberStruck", value)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select number" />
          </SelectTrigger>
          <SelectContent>
            {numberOptions.map((num) => (
              <SelectItem key={num} value={num}>
                {num}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
