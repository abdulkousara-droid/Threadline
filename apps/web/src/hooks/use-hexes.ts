import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export type Indicator = "water_stress" | "ghg" | "deforestation";
export interface Cell {
  h3: string;
  score: number;
}

export function useHexes(indicator: Indicator) {
  return useQuery({
    queryKey: ["hexes", indicator],
    queryFn: () =>
      api
        .get<{ cells: Cell[] }>("/hexes", { params: { indicator } })
        .then((r) => r.data.cells),
  });
}
