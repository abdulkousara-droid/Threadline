import { Module } from '@nestjs/common';
import { HexesController } from './hexes.controller';

@Module({ controllers: [HexesController] })
export class HexesModule {}
