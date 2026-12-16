import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IsIn, IsOptional } from 'class-validator';
import { DataSource } from 'typeorm';
import { INDICATORS, Indicator } from '../../common';

class HexQueryDto {
  @IsOptional() @IsIn(INDICATORS as unknown as string[])
  indicator: Indicator = 'water_stress';
}

@ApiTags('hexes')
@Controller('hexes')
export class HexesController {
  constructor(private readonly db: DataSource) {}

  @Get()
  async get(@Query() q: HexQueryDto) {
    const cells = await this.db.query('SELECT h3, score FROM hex_scores WHERE indicator = $1', [q.indicator]);
    return { indicator: q.indicator, demo_data: true, cells: cells.map((c: any) => ({ h3: c.h3, score: Number(c.score) })) };
  }
}
