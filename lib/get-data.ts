import fs from "fs";
import path from "path";
import { processData } from "./data-processor";
import type { ProcessedData } from "./data-processor";

let cachedData: ProcessedData | null = null;

export function getData(): ProcessedData {
  if (cachedData) {
    return cachedData;
  }

  try {
    const csvPath = path.join(process.cwd(), "public", "Bird_strikes.csv");
    const csvContent = fs.readFileSync(csvPath, "utf-8");
    cachedData = processData(csvContent);
    return cachedData;
  } catch (error) {
    throw new Error(
      `Failed to load wildlife strike data: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}
