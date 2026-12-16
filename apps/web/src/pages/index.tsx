import { ReactNode, useState } from "react";
import dynamic from "next/dynamic";
import { AppShell } from "@/components/layout/app-shell";
import { KpiCards } from "@/components/overview/kpi-cards";
import { MaterialChart } from "@/components/overview/material-chart";
import { TopSuppliers } from "@/components/overview/top-suppliers";
import type { Indicator } from "@/hooks/use-hexes";
import { indicatorLabel } from "@/lib/indicators";

const HexMap = dynamic(() => import("@/components/map/hex-map"), {
  ssr: false,
  loading: () => <p className="p-4 text-sm text-muted">Loading map…</p>,
});

function Card({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-lg border border-line bg-white ${className}`}>
      <div className="px-4 pt-4">
        <h2 className="font-semibold">{title}</h2>
        {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

export default function Home() {
  const [indicator, setIndicator] = useState<Indicator>("water_stress");

  return (
    <AppShell title="Overview">
      <div className="space-y-4">
        <KpiCards />
        <div className="grid grid-cols-5 gap-4">
          <Card
            title="Impact by location"
            subtitle={`H3 hexagons shaded by ${indicatorLabel(indicator).toLowerCase()} risk`}
            className="col-span-3"
          >
            <div className="h-[420px]">
              <HexMap indicator={indicator} onIndicatorChange={setIndicator} />
            </div>
          </Card>
          <Card
            title="Impact by material"
            subtitle={`Share of total ${indicatorLabel(indicator).toLowerCase()} contribution`}
            className="col-span-2"
          >
            <MaterialChart indicator={indicator} />
          </Card>
        </div>
        <Card
          title="Top 5 highest-risk suppliers"
          subtitle="Average of water stress, GHG and deforestation scores at the supplier's location"
        >
          <div className="-m-4">
            <TopSuppliers />
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
