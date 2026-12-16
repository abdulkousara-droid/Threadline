import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface Kpis {
  demo_data: boolean;
  suppliers_mapped: number;
  indicators: Record<
    "water_stress" | "ghg" | "deforestation",
    { exposure: number; high_risk_share: number }
  >;
}

export function useKpis() {
  return useQuery({
    queryKey: ["kpis"],
    queryFn: () => api.get<Kpis>("/impact/kpis").then((r) => r.data),
  });
}
