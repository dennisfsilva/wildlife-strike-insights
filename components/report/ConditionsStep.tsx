import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { SkyCondition } from "@/lib/types";


interface ConditionsStepProps {
  data: {
    conditionsSky: SkyCondition | "";
    conditionsPrecipitation: string[];
    remarks: string;
    altitude: string;
  };
  onChange: (field: string, value: string | boolean | string[]) => void;
}

const skyOptions: { value: SkyCondition; label: string }[] = [
  { value: "No Cloud", label: "No Cloud" },
  { value: "Some Cloud", label: "Some Cloud" },
  { value: "Overcast", label: "Overcast" },
];

const precipOptions = ["None", "Rain", "Fog", "Snow"];

const remarkExamples = [
  "Flock of ~20 starlings at 500ft",
  "Single large strike, no warning",
  "Heard impact on right engine",
];

export function ConditionsStep({ data, onChange }: ConditionsStepProps) {
  const handlePrecipToggle = (value: string) => {
    const current = data.conditionsPrecipitation;
    if (value === "None") {
      onChange("conditionsPrecipitation", current.includes("None") ? [] : ["None"]);
      return;
    }
    const withoutNone = current.filter((v) => v !== "None");
    if (current.includes(value)) {
      onChange("conditionsPrecipitation", withoutNone.filter((v) => v !== value));
    } else {
      onChange("conditionsPrecipitation", [...withoutNone, value]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label>Sky Conditions</Label>
        <RadioGroup
          value={data.conditionsSky}
          onValueChange={(value) => onChange("conditionsSky", value)}
          className="flex flex-wrap gap-4"
        >
          {skyOptions.map((option) => (
            <div key={option.value} className="flex items-center gap-2">
              <RadioGroupItem value={option.value} id={`sky-${option.value}`} />
              <Label htmlFor={`sky-${option.value}`} className="font-normal">{option.label}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <Label>Precipitation</Label>
        <div className="grid grid-cols-2 gap-2">
          {precipOptions.map((option) => (
            <Label key={option} className="flex items-center gap-2 cursor-pointer font-normal">
              <Checkbox
                checked={data.conditionsPrecipitation.includes(option)}
                onCheckedChange={() => handlePrecipToggle(option)}
              />
              {option}
            </Label>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="altitude">Altitude in feet</Label>
        <Input
          id="altitude"
          type="number"
          placeholder="e.g. 1500"
          value={data.altitude}
          onChange={(e) => onChange("altitude", e.target.value)}
          min={0}
          max={50000}
        />
        <p className="text-xs text-muted-foreground">
          Approximate altitude at time of strike. Helps identify high-risk altitude bands.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="remarks">Additional notes</Label>
        <Textarea
          id="remarks"
          placeholder="Describe what you observed..."
          value={data.remarks}
          onChange={(e) => onChange("remarks", e.target.value)}
          rows={3}
          className="resize-none"
        />
        <div className="text-xs text-muted-foreground">
          <p className="mb-1">Example notes:</p>
          <ul className="list-inside list-disc space-y-0.5">
            {remarkExamples.map((example) => (
              <li key={example}>&ldquo;{example}&rdquo;</li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  );
}
