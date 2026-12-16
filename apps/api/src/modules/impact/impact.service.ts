import { Injectable } from "@nestjs/common";
import { GroupBy, Indicator, INDICATORS } from "../../common";
import { calculateImpact, calculateExposure } from "./impact.calculator";
import { ImpactRepository } from "./impact.repository";

@Injectable()
export class ImpactService {
  constructor(private readonly repo: ImpactRepository) {}

  async impact(indicator: Indicator, groupBy: GroupBy) {
    const rows = await calculateImpact(
      await this.repo.supplierInputs(indicator),
      indicator,
      groupBy,
    );
    return { indicator, group_by: groupBy, demo_data: true, rows };
  }

  async kpis() {
    const indicators: Record<string, ReturnType<typeof calculateExposure>> = {};
    let suppliers = 0;
    for (const ind of INDICATORS) {
      const rows = await this.repo.supplierInputs(ind);
      indicators[ind] = calculateExposure(rows);
      suppliers = Math.max(suppliers, rows.length);
    }
    return { demo_data: true, suppliers_mapped: suppliers, indicators };
  }
}
