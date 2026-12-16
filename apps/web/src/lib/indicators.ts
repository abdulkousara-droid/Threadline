import type { Indicator } from "@/hooks/use-hexes";

export const INDICATORS: { value: Indicator; label: string }[] = [
  { value: "water_stress", label: "Water stress" },
  { value: "ghg", label: "GHG emissions" },
  { value: "deforestation", label: "Deforestation risk" },
];
export const indicatorLabel = (i: Indicator) =>
  INDICATORS.find((x) => x.value === i)!.label;
