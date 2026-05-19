import { getData } from "@/lib/get-data";
import { calculateRiskMultiplier } from "@/lib/data";
import { ReportForm } from "@/components/report/ReportForm";
import type { WildlifeSize } from "@/lib/types";

export default function ReportPage() {
  const data = getData();
  const multiplier = calculateRiskMultiplier(data.sizeRiskData);

  const sizeDamageRates: Record<WildlifeSize, number> = {
    Small: 0,
    Medium: 0,
    Large: 0,
  };
  for (const item of data.sizeRiskData) {
    sizeDamageRates[item.size] = item.damageRate;
  }

  return (
    <ReportForm
      sizeRiskMultiplier={multiplier}
      sizeDamageRates={sizeDamageRates}
    />
  );
}
