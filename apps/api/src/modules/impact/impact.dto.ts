import { IsIn, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { GROUP_BY, GroupBy, INDICATORS, Indicator } from '../../common';

export class ImpactQueryDto {
  @ApiPropertyOptional({ enum: INDICATORS, default: 'water_stress' })
  @IsOptional() @IsIn(INDICATORS as unknown as string[])
  indicator: Indicator = 'water_stress';

  @ApiPropertyOptional({ enum: GROUP_BY, default: 'material' })
  @IsOptional() @IsIn(GROUP_BY as unknown as string[])
  group_by: GroupBy = 'material';
}
