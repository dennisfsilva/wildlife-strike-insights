import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { EffectType } from "@/lib/types";

interface ImpactStepProps {
  data: {
    pilotWarned: boolean | null;
    effect: EffectType | "";
    damageObserved: "none" | "confirmed" | "";
    affectedParts: string[];
    estimatedCost: string;
    remainsVisible: boolean;
  };
  onChange: (field: string, value: boolean | string | string[] | null) => void;
}

const effectOptions: { value: EffectType; label: string }[] = [
  { value: "None", label: "None (continued normally)" },
  { value: "Precautionary Landing", label: "Precautionary landing" },
  { value: "Aborted Take-off", label: "Aborted take-off" },
  { value: "Engine Shut Down", label: "Engine shut down" },
  { value: "Other", label: "Other" },
];

const aircraftParts = [
  "Windshield",
  "Engine",
  "Wing",
  "Fuselage",
  "Landing gear",
  "Radome/Nose",
  "Tail",
  "Other",
];

export function ImpactStep({ data, onChange }: ImpactStepProps) {
  const showCostInput = data.damageObserved === "confirmed";

  const handlePartToggle = (part: string) => {
    const currentParts = data.affectedParts;
    if (currentParts.includes(part)) {
      onChange("affectedParts", currentParts.filter((p) => p !== part));
    } else {
      onChange("affectedParts", [...currentParts, part]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div>
          <Label className="text-base">
            Were you warned about wildlife activity? <span className="text-risk-high">*</span>
          </Label>
          <p className="mt-1 text-sm text-muted-foreground">
            This helps measure warning system effectiveness
          </p>
        </div>
        <RadioGroup
          value={data.pilotWarned === true ? "yes" : data.pilotWarned === false ? "no" : ""}
          onValueChange={(value) => onChange("pilotWarned", value === "yes")}
          className="flex flex-wrap gap-4"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="yes" id="warned-yes" />
            <Label htmlFor="warned-yes" className="font-normal">Yes</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="no" id="warned-no" />
            <Label htmlFor="warned-no" className="font-normal">No</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-2">
        <Label>
          Effect on flight <span className="text-risk-high">*</span>
        </Label>
        <Select
          value={data.effect}
          onValueChange={(value) => onChange("effect", value)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select effect on flight" />
          </SelectTrigger>
          <SelectContent>
            {effectOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <Label>Did you observe damage? <span className="text-risk-high">*</span></Label>
        <RadioGroup
          value={data.damageObserved}
          onValueChange={(value) => onChange("damageObserved", value)}
          className="flex flex-wrap gap-4"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="none" id="damage-none" />
            <Label htmlFor="damage-none" className="font-normal">No damage</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="confirmed" id="damage-confirmed" />
            <Label htmlFor="damage-confirmed" className="font-normal">Damage observed</Label>
          </div>
        </RadioGroup>
      </div>

      {data.damageObserved === "confirmed" && (
        <div className="space-y-3">
          <Label>What was affected?</Label>
          <div className="grid grid-cols-2 gap-2">
            {aircraftParts.map((part) => (
              <Label key={part} className="flex items-center gap-2 cursor-pointer font-normal">
                <Checkbox
                  checked={data.affectedParts.includes(part)}
                  onCheckedChange={() => handlePartToggle(part)}
                />
                {part}
              </Label>
            ))}
          </div>
        </div>
      )}

      {showCostInput && (
        <div className="space-y-2">
          <Label htmlFor="estimatedCost">Estimated repair cost</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
            <Input
              id="estimatedCost"
              type="number"
              min="0"
              placeholder="e.g. 50000"
              value={data.estimatedCost}
              onChange={(e) => onChange("estimatedCost", e.target.value)}
              className="pl-7"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Even a rough estimate helps improve cost tracking accuracy.
          </p>
        </div>
      )}

      <div className="rounded-lg border border-aviation-blue/20 bg-aviation-blue/5 p-4">
        <label className="flex cursor-pointer items-start gap-3">
          <Checkbox
            checked={data.remainsVisible}
            onCheckedChange={(checked) => onChange("remainsVisible", !!checked)}
            className="mt-0.5 shrink-0"
          />
          <div>
            <span className="font-medium text-foreground">Remains visible on aircraft or runway</span>
            <p className="mt-1 text-sm text-muted-foreground">
              Triggers maintenance inspection and remains collection for professional species identification.
            </p>
          </div>
        </label>
      </div>
    </div>
  );
}
