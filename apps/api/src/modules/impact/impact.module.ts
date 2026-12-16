import { Module } from '@nestjs/common';
import { ImpactController } from './impact.controller';
import { ImpactRepository } from './impact.repository';
import { ImpactService } from './impact.service';

@Module({ controllers: [ImpactController], providers: [ImpactService, ImpactRepository] })
export class ImpactModule {}
