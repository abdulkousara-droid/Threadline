import { Droplet, Cloud, TreePine, CheckCircle2 } from "lucide-react";
import { ReactNode } from "react";
import { useKpis } from "@/hooks/use-kpis";
import { RiskPill } from "@/components/ui/risk-pill";

function Card({
  label,
  icon,
  children,
}: {
  label: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-line bg-white p-4">
      <div className="flex items-center justify-between text-xs text-muted">
        {label} {icon}
      </div>
      {children}
    </div>
  );
}

const pct = (n: number) => `${Math.round(n * 100)}%`;

export function KpiCards() {
  const { data, isLoading, error } = useKpis();

  if (error) return <p className="text-sm text-accent">Could not load KPIs.</p>;
  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-lg bg-line" />
        ))}
      </div>
    );
  }

  const { water_stress: w, ghg, deforestation: d } = data.indicators;
  const indicator = (label: string, icon: ReactNode, v: typeof w) => (
    <Card label={label} icon={icon}>
      <div className="mt-2 text-3xl font-semibold">
        {v.exposure}{" "}
        <span className="text-sm font-normal text-muted">/ 100</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <RiskPill score={v.exposure} />
        <span className="text-xs text-muted">
          {pct(v.high_risk_share)} of volume in high-risk areas
        </span>
      </div>
    </Card>
  );

  return (
    <div className="grid grid-cols-4 gap-4">
      {indicator("Water stress exposure", <Droplet size={14} />, w)}
      {indicator("GHG exposure", <Cloud size={14} />, ghg)}
      {indicator("Deforestation exposure", <TreePine size={14} />, d)}
      <Card label="Suppliers mapped" icon={<CheckCircle2 size={14} />}>
        <div className="mt-2 text-3xl font-semibold">
          {data.suppliers_mapped}
        </div>
        <div className="mt-2 text-xs text-muted">
          Demo data, all suppliers located
        </div>
      </Card>
    </div>
  );
}
