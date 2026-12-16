import { Controller, Get, Query } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { DataSource } from "typeorm";
import { compositeRisk } from "../impact/impact.calculator";

@ApiTags("suppliers")
@Controller("suppliers")
export class SuppliersController {
  constructor(private readonly db: DataSource) {}

  @Get("top-risk")
  async topRisk(@Query("limit") limit = "5") {
    const n = Math.min(Math.max(parseInt(limit, 10) || 5, 1), 50);
    const rows = await this.db.query(`
      SELECT s.supplier_id, s.name, s.country, s.tier, s.material, s.volume_t,
             MAX(h.score) FILTER (WHERE h.indicator = 'water_stress') AS water_stress,
             MAX(h.score) FILTER (WHERE h.indicator = 'ghg') AS ghg,
             MAX(h.score) FILTER (WHERE h.indicator = 'deforestation') AS deforestation
        FROM suppliers s
        JOIN hex_scores h ON h.h3 = s.h3
       GROUP BY s.supplier_id`);
    const scored = rows.map((r: any) => {
      const scores = {
        water_stress: Number(r.water_stress),
        ghg: Number(r.ghg),
        deforestation: Number(r.deforestation),
      };
      return {
        supplier_id: r.supplier_id,
        name: r.name,
        country: r.country,
        tier: Number(r.tier),
        material: r.material,
        volume_t: Number(r.volume_t),
        scores,
        risk: compositeRisk(scores),
      };
    });
    scored.sort((a: any, b: any) => b.risk - a.risk);
    return { demo_data: true, rows: scored.slice(0, n) };
  }

  @Get()
  async list() {
    const rows = await this.db.query(
      "SELECT supplier_id, name, country, tier, material, lat, lon, h3, volume_t FROM suppliers ORDER BY supplier_id",
    );
    return { demo_data: true, rows };
  }
}
