import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface TopSupplier {
  supplier_id: string;
  name: string;
  country: string;
  tier: number;
  material: string;
  volume_t: number;
  risk: number;
}

export function useTopSuppliers(limit = 5) {
  return useQuery({
    queryKey: ["top-suppliers", limit],
    queryFn: () =>
      api
        .get<{
          rows: TopSupplier[];
        }>("/suppliers/top-risk", { params: { limit } })
        .then((r) => r.data.rows),
  });
}
