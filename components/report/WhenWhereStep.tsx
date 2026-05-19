import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FlightPhase } from "@/lib/types";


interface WhenWhereStepProps {
  data: {
    date: string;
    time: string;
    airport: string;
    flightPhase: FlightPhase | "";
  };
  onChange: (field: string, value: string) => void;
}

const flightPhases: FlightPhase[] = [
  "Taxi",
  "Take-off run",
  "Climb",
  "Approach",
  "Descent",
  "Landing Roll",
  "Parked",
];

const quickSelectAirports = [
  "Dallas/Fort Worth (DFW)",
  "Denver International (DEN)",
  "Sacramento (SMF)",
  "Salt Lake City (SLC)",
  "JFK International (JFK)",
];

export function WhenWhereStep({ data, onChange }: WhenWhereStepProps) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="date">Date <span className="text-risk-high">*</span></Label>
          <Input
            id="date"
            type="date"
            value={data.date}
            onChange={(e) => onChange("date", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="time">Time (Local)</Label>
          <Input
            id="time"
            type="time"
            value={data.time}
            onChange={(e) => onChange("time", e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="airport">Airport <span className="text-risk-high">*</span></Label>
        <Input
          id="airport"
          type="text"
          placeholder="Enter airport name or code"
          value={data.airport}
          onChange={(e) => onChange("airport", e.target.value)}
        />
        {!data.airport && (
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {quickSelectAirports.map((airport) => (
              <button
                key={airport}
                type="button"
                onClick={() => onChange("airport", airport)}
                className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                {airport}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label>Flight Phase <span className="text-risk-high">*</span></Label>
        <Select
          value={data.flightPhase}
          onValueChange={(value) => onChange("flightPhase", value)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select flight phase" />
          </SelectTrigger>
          <SelectContent>
            {flightPhases.map((phase) => (
              <SelectItem key={phase} value={phase}>
                {phase}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
