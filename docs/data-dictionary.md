# Data dictionary (DEMO DATA, all values invented)

## Indicators

| Indicator     | Unit  | Range | Real source to use later     |
| ------------- | ----- | ----- | ---------------------------- |
| water_stress  | index | 0-100 | WRI Aqueduct                 |
| ghg           | index | 0-100 | emission factors + grid data |
| deforestation | index | 0-100 | Global Forest Watch          |

## Impact formula

    impact = volume_t x intensity(material, indicator) x hex_score / 100

- volume_t: tonnes of material from a supplier
- intensity: relative impact per tonne of that material (intensity.csv)
- hex_score: indicator value in the H3 hexagon (resolution 4) where the supplier sits

Every API response carries `demo_data: true` until real data is loaded.

## Supplier risk score (demo)

risk = round(average(water_stress, ghg, deforestation hex scores at the supplier's H3 cell))
Implemented in apps/api/src/modules/impact/impact.calculator.ts (compositeRisk).
