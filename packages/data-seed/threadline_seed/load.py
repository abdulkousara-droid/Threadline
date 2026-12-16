"""Load generated CSVs into Postgres.   python -m threadline_seed.load
Env: DATABASE_URL (default postgresql://threadline:threadline@localhost:5432/threadline)
"""
import csv
import os
from pathlib import Path

import psycopg

ROOT = Path(__file__).resolve().parents[3]
DATASETS = [  # registry rows (demo)
    ("water_stress", "Water stress", "index 0-100", 4, "DEMO (invented)", 2026),
    ("ghg", "GHG emissions", "index 0-100", 4, "DEMO (invented)", 2026),
    ("deforestation", "Deforestation risk", "index 0-100", 4, "DEMO (invented)", 2026),
]
# table -> columns, in load order (FK-safe)
TABLES = {
    "suppliers": ["supplier_id", "name", "country", "tier", "material", "lat", "lon", "h3", "volume_t", "year", "demo_data"],
    "hex_scores": ["h3", "indicator", "score"],
    "intensity": ["indicator", "material", "intensity"],
    "products": ["product_id", "name", "category", "units_sold"],
    "bom": ["product_id", "material", "grams"],
}


def load(dsn: str, data_dir: Path = ROOT / "data" / "generated", schema: Path = ROOT / "db" / "schema.sql") -> dict:
    counts = {}
    with psycopg.connect(dsn) as conn, conn.cursor() as cur:
        cur.execute(schema.read_text())
        cur.executemany("INSERT INTO h3_dataset VALUES (%s,%s,%s,%s,%s,%s)", DATASETS)
        for table, cols in TABLES.items():
            with (data_dir / f"{table}.csv").open() as f:
                rows = [[r[c] for c in cols] for r in csv.DictReader(f)]
            cur.executemany(
                f"INSERT INTO {table} ({','.join(cols)}) VALUES ({','.join(['%s'] * len(cols))})", rows)
            counts[table] = len(rows)
    return counts


if __name__ == "__main__":
    dsn = os.environ.get("DATABASE_URL", "postgresql://threadline:threadline@localhost:5432/threadline")
    print(load(dsn))
