import { GroupBy, Indicator } from "../../common";
import { getStrategy } from "./strategy.registry";

export interface SupplierImpactRow {
  supplierId: string;
  material: string;
  country: string;
  tier: number;
  volumeT: number;
  hexScore: number;
  intensity: number;
}

export interface ImpactGroup {
  key: string;
  impact: number;
  volume_t: number;
  share: number;
}

const round = (n: number, d: number) => Math.round(n * 10 ** d) / 10 ** d;

/** Pure function: easy to unit test, no database. */
export function calculateImpact(
  rows: SupplierImpactRow[],
  indicator: Indicator,
  groupBy: GroupBy,
): ImpactGroup[] {
  const strategy = getStrategy(indicator);
  const groups = new Map<string, { impact: number; volume: number }>();
  for (const r of rows) {
    const key = groupBy === "supplier" ? r.supplierId : String(r[groupBy]);
    const g = groups.get(key) ?? { impact: 0, volume: 0 };
    g.impact += strategy.calculate({
      volumeT: r.volumeT,
      material: r.material,
      hexScore: r.hexScore,
      intensity: r.intensity,
    });
    g.volume += r.volumeT;
    groups.set(key, g);
  }
  const total = [...groups.values()].reduce((s, g) => s + g.impact, 0) || 1;
  return [...groups.entries()]
    .map(([key, g]) => ({
      key,
      impact: round(g.impact, 2),
      volume_t: g.volume,
      share: round(g.impact / total, 4),
    }))
    .sort((a, b) => b.impact - a.impact);
}

export interface Exposure {
  exposure: number; // volume-weighted average hex score, 0-100
  high_risk_share: number; // share of volume in hexes scoring 71 or more
}

export function calculateExposure(rows: SupplierImpactRow[]): Exposure {
  const volume = rows.reduce((s, r) => s + r.volumeT, 0);
  if (volume === 0) return { exposure: 0, high_risk_share: 0 };
  const weighted = rows.reduce((s, r) => s + r.volumeT * r.hexScore, 0);
  const high = rows
    .filter((r) => r.hexScore >= 71)
    .reduce((s, r) => s + r.volumeT, 0);
  return {
    exposure: round(weighted / volume, 1),
    high_risk_share: round(high / volume, 3),
  };
}

/** Composite supplier risk (demo rule): plain average of the indicator scores at the supplier's hexagon. */
export function compositeRisk(scores: Record<Indicator, number>): number {
  const values = Object.values(scores);
  return values.length
    ? Math.round(values.reduce((a, b) => a + b, 0) / values.length)
    : 0;
}
