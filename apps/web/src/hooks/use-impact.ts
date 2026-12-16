import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Indicator } from "./use-hexes";

export interface ImpactRow {
  key: string;
  impact: number;
  volume_t: number;
  share: number;
}

export function useImpact(
  indicator: Indicator,
  groupBy: "material" | "country" | "tier" | "supplier",
) {
  return useQuery({
    queryKey: ["impact", indicator, groupBy],
    queryFn: () =>
      api
        .get<{
          rows: ImpactRow[];
        }>("/impact", { params: { indicator, group_by: groupBy } })
        .then((r) => r.data.rows),
  });
}
