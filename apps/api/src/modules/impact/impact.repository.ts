import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Indicator } from '../../common';
import { SupplierImpactRow } from './impact.calculator';

@Injectable()
export class ImpactRepository {
  constructor(private readonly db: DataSource) {}

  /** Raw inputs only. All formulas live in the strategies (single source of truth). */
  async supplierInputs(indicator: Indicator): Promise<SupplierImpactRow[]> {
    const rows = await this.db.query(
      `SELECT s.supplier_id, s.material, s.country, s.tier, s.volume_t, h.score AS hex_score, i.intensity
         FROM suppliers s
         JOIN hex_scores h ON h.h3 = s.h3 AND h.indicator = $1
         JOIN intensity  i ON i.material = s.material AND i.indicator = $1`,
      [indicator],
    );
    return rows.map((r: any) => ({
      supplierId: r.supplier_id, material: r.material, country: r.country, tier: Number(r.tier),
      volumeT: Number(r.volume_t), hexScore: Number(r.hex_score), intensity: Number(r.intensity),
    }));
  }
}
