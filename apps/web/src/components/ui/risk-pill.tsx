import { riskLevel, RISK_STYLE } from "@/lib/risk";

export function RiskPill({ score }: { score: number }) {
  const level = riskLevel(score);
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${RISK_STYLE[level]}`}
    >
      {Math.round(score)} · {level}
    </span>
  );
}
