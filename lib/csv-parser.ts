export interface RawBirdStrikeRecord {
  RecordID: string;
  AircraftType: string;
  AirportName: string;
  AltitudeBin: string;
  MakeModel: string;
  NumberStruck: string;
  NumberStruckActual: string;
  Effect: string;
  FlightDate: string;
  Damage: string;
  Engines: string;
  Operator: string;
  OriginState: string;
  FlightPhase: string;
  ConditionsPrecipitation: string;
  "RemainsCollected?": string;
  RemainsSentToSmithsonian: string;
  Remarks: string;
  WildlifeSize: string;
  ConditionsSky: string;
  WildlifeSpecies: string;
  PilotWarned: string;
  Cost: string;
  Altitude: string;
  PeopleInjured: string;
  "IsAircraftLarge?": string;
}

export function parseCSV(csvContent: string): RawBirdStrikeRecord[] {
  const records: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < csvContent.length; i++) {
    const char = csvContent[i];
    const nextChar = csvContent[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        field += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      row.push(field.trim());
      field = "";
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && nextChar === "\n") {
        i++;
      }
      if (field || row.length > 0) {
        row.push(field.trim());
        records.push(row);
        row = [];
        field = "";
      }
    } else {
      field += char;
    }
  }

  if (field || row.length > 0) {
    row.push(field.trim());
    records.push(row);
  }

  if (records.length === 0) return [];

  const headers = records[0]!;
  const result: RawBirdStrikeRecord[] = [];

  for (let i = 1; i < records.length; i++) {
    const values = records[i]!;
    if (values.length === headers.length) {
      const record: Record<string, string> = {};
      headers.forEach((header, idx) => {
        record[header] = values[idx] ?? "";
      });
      result.push(record as unknown as RawBirdStrikeRecord);
    }
  }

  return result;
}

export function parseCost(costStr: string): number {
  if (!costStr || costStr.trim() === "") return 0;
  const cleaned = costStr.replace(/[,"\$]/g, "").trim();
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

