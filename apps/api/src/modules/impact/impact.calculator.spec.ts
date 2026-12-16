import {
  calculateImpact,
  SupplierImpactRow,
  compositeRisk,
} from "./impact.calculator";

const row = (o: Partial<SupplierImpactRow>): SupplierImpactRow => ({
  supplierId: "A",
  material: "cotton",
  country: "India",
  tier: 3,
  volumeT: 100,
  hexScore: 80,
  intensity: 1,
  ...o,
});

describe("calculateImpact", () => {
  const rows = [
    row({ supplierId: "A" }),
    row({ supplierId: "B", country: "USA", tier: 4, hexScore: 40 }),
    row({
      supplierId: "C",
      material: "polyester",
      country: "China",
      tier: 2,
      volumeT: 200,
      intensity: 0.2,
    }),
  ];

  it("matches hand calculation (volume x intensity x score / 100)", () => {
    const by = Object.fromEntries(
      calculateImpact(rows, "water_stress", "supplier").map((r) => [
        r.key,
        r.impact,
      ]),
    );
    expect(by).toEqual({ A: 80, B: 40, C: 32 });
  });

  it("groups by material and shares sum to 1", () => {
    const out = calculateImpact(rows, "water_stress", "material");
    expect(out.find((r) => r.key === "cotton")!.impact).toBe(120);
    expect(out.reduce((s, r) => s + r.share, 0)).toBeCloseTo(1, 3);
    expect(out[0].key).toBe("cotton"); // sorted by impact desc
  });

  it("handles empty input and zero scores without NaN", () => {
    expect(calculateImpact([], "ghg", "country")).toEqual([]);
    const z = calculateImpact([row({ hexScore: 0 })], "ghg", "country");
    expect(z[0].impact).toBe(0);
    expect(Number.isNaN(z[0].share)).toBe(false);
  });

  it("compositeRisk averages the indicator scores", () => {
    expect(
      compositeRisk({ water_stress: 80, ghg: 40, deforestation: 60 }),
    ).toBe(60);
  });
});
