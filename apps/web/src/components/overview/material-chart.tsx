import {
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useImpact } from "@/hooks/use-impact";
import type { Indicator } from "@/hooks/use-hexes";
import { indicatorLabel } from "@/lib/indicators";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function MaterialChart({ indicator }: { indicator: Indicator }) {
  const { data, isLoading, error } = useImpact(indicator, "material");

  if (error)
    return <p className="text-sm text-accent">Could not load chart.</p>;
  if (isLoading || !data)
    return <div className="h-72 animate-pulse rounded bg-line" />;

  const rows = data.map((r) => ({
    name: cap(r.key),
    pct: Math.round(r.share * 1000) / 10,
  }));
  const top = rows[0];

  return (
    <>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={rows}
            layout="vertical"
            margin={{ left: 0, right: 48, top: 4, bottom: 4 }}
          >
            <XAxis type="number" hide domain={[0, "dataMax"]} />
            <YAxis
              type="category"
              dataKey="name"
              width={80}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              formatter={(v) => `${v}%`}
              cursor={{ fill: "rgba(0,0,0,0.04)" }}
            />
            <Bar dataKey="pct" fill="#1F4D3A" radius={4} barSize={14}>
              <LabelList
                dataKey="pct"
                position="right"
                formatter={(v) => `${v}%`}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-xs text-muted">
        {top.name} accounts for {top.pct}% of{" "}
        {indicatorLabel(indicator).toLowerCase()} contribution.
      </p>
    </>
  );
}
