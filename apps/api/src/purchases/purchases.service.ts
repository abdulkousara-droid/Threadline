import { BadRequestException, Injectable, OnModuleInit } from "@nestjs/common";
import pg from "pg";

const MATERIALS = [
  "cotton",
  "polyester",
  "viscose",
  "wool",
  "leather",
  "linen",
  "nylon",
];

@Injectable()
export class PurchasesService implements OnModuleInit {
  private pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

  async onModuleInit() {
    await this.pool.query(`CREATE TABLE IF NOT EXISTS purchases (
      id SERIAL PRIMARY KEY,
      supplier TEXT NOT NULL,
      material TEXT NOT NULL,
      sourcing_country TEXT NOT NULL,
      sourcing_region TEXT NOT NULL,
      tonnes NUMERIC(12,2) NOT NULL CHECK (tonnes > 0),
      year INTEGER NOT NULL
    )`);
  }

  async save(input: unknown) {
    if (!Array.isArray(input) || input.length === 0 || input.length > 10000) {
      throw new BadRequestException("Send between 1 and 10000 rows");
    }

    const rows = input.map((raw, i) => {
      const text = (key: string) => String(raw?.[key] ?? "").trim();
      const row = {
        supplier: text("supplier"),
        material: text("material"),
        sourcing_country: text("sourcing_country"),
        sourcing_region: text("sourcing_region"),
        tonnes: Number(text("tonnes")),
        year: Number(text("year")),
      };
      const valid =
        row.supplier &&
        row.sourcing_country &&
        row.sourcing_region &&
        MATERIALS.includes(row.material) &&
        row.tonnes > 0 &&
        row.tonnes < 1e9 &&
        /^\d{4}$/.test(text("year"));
      if (!valid) throw new BadRequestException(`Line ${i + 2} is invalid`);
      return row;
    });

    await this.pool.query(
      `INSERT INTO purchases (supplier, material, sourcing_country, sourcing_region, tonnes, year)
       SELECT * FROM jsonb_to_recordset($1::jsonb) AS r(
         supplier text, material text, sourcing_country text,
         sourcing_region text, tonnes numeric, year int)`,
      [JSON.stringify(rows)],
    );
    return { saved: rows.length };
  }

  async summary() {
    const result = await this.pool.query(
      `SELECT material, COUNT(*)::int AS rows, SUM(tonnes)::float AS tonnes
       FROM purchases GROUP BY material ORDER BY tonnes DESC`,
    );
    return result.rows;
  }
}
