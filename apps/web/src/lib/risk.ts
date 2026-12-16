export type RiskLevel = "Low" | "Moderate" | "Elevated" | "High" | "Critical";

export function riskLevel(score: number): RiskLevel {
  if (score <= 25) return "Low";
  if (score <= 50) return "Moderate";
  if (score <= 70) return "Elevated";
  if (score <= 85) return "High";
  return "Critical";
}

// Full class names, because Tailwind can't see dynamically built ones.
export const RISK_STYLE: Record<RiskLevel, string> = {
  Low: "bg-risk-low/15 text-risk-low",
  Moderate: "bg-risk-moderate/20 text-[#8a6500]",
  Elevated: "bg-risk-elevated/15 text-[#a8510f]",
  High: "bg-risk-high/15 text-risk-high",
  Critical: "bg-risk-critical/15 text-risk-critical",
};

export const RISK_RGB: Record<RiskLevel, [number, number, number]> = {
  Low: [46, 125, 91],
  Moderate: [217, 163, 27],
  Elevated: [229, 122, 46],
  High: [200, 85, 61],
  Critical: [143, 42, 31],
};

export const RISK_RANGES: { level: RiskLevel; range: string }[] = [
  { level: "Low", range: "0-25" },
  { level: "Moderate", range: "26-50" },
  { level: "Elevated", range: "51-70" },
  { level: "High", range: "71-85" },
  { level: "Critical", range: "86-100" },
];
