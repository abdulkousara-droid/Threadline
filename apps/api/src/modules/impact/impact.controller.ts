import { Controller, Get, Query } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { ImpactQueryDto } from "./impact.dto";
import { ImpactService } from "./impact.service";

@ApiTags("impact")
@Controller("impact")
export class ImpactController {
  constructor(private readonly service: ImpactService) {}

  @Get()
  get(@Query() q: ImpactQueryDto) {
    return this.service.impact(q.indicator, q.group_by);
  }

  @Get("kpis")
  kpis() {
    return this.service.kpis();
  }
}
