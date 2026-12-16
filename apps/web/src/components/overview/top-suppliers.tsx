import Link from "next/link";
import { useTopSuppliers } from "@/hooks/use-top-suppliers";
import { RiskPill } from "@/components/ui/risk-pill";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function TopSuppliers() {
  const { data, isLoading, error } = useTopSuppliers(5);

  if (error)
    return <p className="p-4 text-sm text-accent">Could not load suppliers.</p>;
  if (isLoading || !data)
    return <div className="m-4 h-48 animate-pulse rounded bg-line" />;

  return (
    <table className="w-full text-sm">
      <thead className="text-left text-xs text-muted">
        <tr>
          {["Supplier", "Country", "Tier", "Material", "Risk score", ""].map(
            (h) => (
              <th key={h} className="px-4 py-2 font-medium">
                {h}
              </th>
            ),
          )}
        </tr>
      </thead>
      <tbody>
        {data.map((s) => (
          <tr key={s.supplier_id} className="border-t border-line">
            <td className="px-4 py-3 font-medium">{s.name}</td>
            <td className="px-4 py-3">{s.country}</td>
            <td className="px-4 py-3">
              <span className="rounded bg-page px-2 py-0.5 text-xs">
                Tier {s.tier}
              </span>
            </td>
            <td className="px-4 py-3">{cap(s.material)}</td>
            <td className="px-4 py-3">
              <RiskPill score={s.risk} />
            </td>
            <td className="px-4 py-3 text-right">
              <Link
                href="/suppliers"
                className="text-xs font-medium text-brand hover:underline"
              >
                View
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
