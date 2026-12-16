"""Generate fake (DEMO) supply chain data for Threadline.

All data is invented. Output: CSV files in data/generated/.
Run:  python -m threadline_seed.generate
"""
import csv
import random
from pathlib import Path

import h3

H3_RES = 4  # ~22 km edge; coarse enough to look like a hex grid on a world map
INDICATORS = ["water_stress", "ghg", "deforestation"]

# (country, lat, lon, tier, material, suppliers, base risk per indicator)
CLUSTERS = [
    ("India", 22.3, 72.6, 4, "cotton", 4, {"water_stress": 84, "ghg": 60, "deforestation": 30}),
    ("India", 11.0, 77.0, 3, "cotton", 3, {"water_stress": 76, "ghg": 66, "deforestation": 25}),
    ("USA", 33.6, -101.9, 4, "cotton", 3, {"water_stress": 74, "ghg": 45, "deforestation": 10}),
    ("Uzbekistan", 41.3, 69.2, 4, "cotton", 3, {"water_stress": 79, "ghg": 55, "deforestation": 12}),
    ("Brazil", -13.0, -55.5, 4, "cotton", 3, {"water_stress": 61, "ghg": 48, "deforestation": 70}),
    ("China", 30.0, 120.6, 2, "polyester", 5, {"water_stress": 55, "ghg": 82, "deforestation": 8}),
    ("China", 31.9, 120.3, 3, "viscose", 3, {"water_stress": 58, "ghg": 78, "deforestation": 40}),
    ("Indonesia", -1.6, 103.6, 3, "viscose", 3, {"water_stress": 40, "ghg": 62, "deforestation": 88}),
    ("Australia", -33.0, 147.0, 4, "wool", 3, {"water_stress": 50, "ghg": 40, "deforestation": 20}),
    ("Brazil", -21.0, -51.0, 4, "leather", 3, {"water_stress": 45, "ghg": 58, "deforestation": 82}),
    ("France", 49.5, 2.5, 4, "linen", 3, {"water_stress": 22, "ghg": 25, "deforestation": 5}),
    ("China", 23.1, 113.3, 3, "nylon", 3, {"water_stress": 48, "ghg": 80, "deforestation": 6}),
    ("Bangladesh", 23.8, 90.4, 1, "cotton", 4, {"water_stress": 71, "ghg": 70, "deforestation": 15}),
    ("Vietnam", 21.0, 105.8, 1, "polyester", 3, {"water_stress": 44, "ghg": 65, "deforestation": 20}),
    ("Turkey", 38.4, 27.1, 1, "cotton", 3, {"water_stress": 52, "ghg": 50, "deforestation": 8}),
]

MATERIALS = ["cotton", "polyester", "viscose", "wool", "leather", "linen", "nylon"]

# Impact intensity per tonne of material (relative, 0..1.5). Invented.
INTENSITY = {
    "water_stress": dict(cotton=1.0, viscose=0.5, polyester=0.2, leather=0.6, wool=0.3, nylon=0.15, linen=0.1),
    "ghg": dict(cotton=0.6, viscose=0.7, polyester=1.0, leather=1.5, wool=1.2, nylon=1.1, linen=0.3),
    "deforestation": dict(cotton=0.2, viscose=1.0, polyester=0.0, leather=1.5, wool=0.1, nylon=0.0, linen=0.05),
}

PRODUCT_TEMPLATES = [
    ("Classic Crew Tee", "Tops", {"cotton": 171, "nylon": 9, "polyester": 10}),
    ("Linen Shirt", "Tops", {"linen": 190, "polyester": 5}),
    ("Merino Crew Sweater", "Knitwear", {"wool": 320, "nylon": 20}),
    ("Viscose Midi Dress", "Dresses", {"viscose": 260, "polyester": 10}),
    ("Leather Biker Jacket", "Outerwear", {"leather": 1100, "polyester": 150}),
    ("Recycled Poly Jacket", "Outerwear", {"polyester": 480, "nylon": 40}),
    ("Denim Jeans", "Bottoms", {"cotton": 560, "polyester": 20}),
    ("Chino Pants", "Bottoms", {"cotton": 430, "nylon": 20}),
]


def build_suppliers(rng: random.Random) -> list[dict]:
    rows, n = [], 0
    for country, lat, lon, tier, material, count, _ in CLUSTERS:
        for i in range(count):
            n += 1
            la, lo = lat + rng.uniform(-0.6, 0.6), lon + rng.uniform(-0.6, 0.6)
            rows.append(dict(
                supplier_id=f"SUP-{n:04d}", name=f"{country} {material.title()} Supplier {n}",
                country=country, tier=tier, material=material,
                lat=round(la, 4), lon=round(lo, 4), h3=h3.latlng_to_cell(la, lo, H3_RES),
                volume_t=rng.randint(80, 2500), year=2026, demo_data=True))
    return rows


def build_hex_scores(rng: random.Random) -> list[dict]:
    """Score every hex near each cluster: base risk, decaying with distance, plus noise."""
    best: dict[tuple, float] = {}
    for _, lat, lon, _, _, _, base in CLUSTERS:
        center = h3.latlng_to_cell(lat, lon, H3_RES)
        for ring in range(0, 5):
            for cell in h3.grid_ring(center, ring) if ring else [center]:
                for ind in INDICATORS:
                    v = base[ind] * (1 - 0.12 * ring) + rng.uniform(-6, 6)
                    v = max(0.0, min(100.0, v))
                    best[(cell, ind)] = max(best.get((cell, ind), 0), v)
    return [dict(h3=c, indicator=i, score=round(v, 1)) for (c, i), v in best.items()]


def build_products(rng: random.Random):
    products, bom = [], []
    for i, (name, cat, parts) in enumerate(PRODUCT_TEMPLATES, start=1):
        pid = f"TL-{1000 + i}"
        products.append(dict(product_id=pid, name=name, category=cat, units_sold=rng.randint(3000, 60000)))
        for material, grams in parts.items():
            bom.append(dict(product_id=pid, material=material, grams=grams))
    return products, bom


def write_csv(path: Path, rows: list[dict]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)


def generate(out_dir: Path, seed: int = 42) -> None:
    rng = random.Random(seed)
    products, bom = build_products(rng)
    intensity = [dict(indicator=i, material=m, intensity=v) for i, d in INTENSITY.items() for m, v in d.items()]
    write_csv(out_dir / "suppliers.csv", build_suppliers(rng))
    write_csv(out_dir / "hex_scores.csv", build_hex_scores(rng))
    write_csv(out_dir / "products.csv", products)
    write_csv(out_dir / "bom.csv", bom)
    write_csv(out_dir / "intensity.csv", intensity)


if __name__ == "__main__":
    out = Path(__file__).resolve().parents[3] / "data" / "generated"
    generate(out)
    print(f"Wrote demo data to {out}")
