import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthController } from './health.controller';
import { ImpactModule } from './modules/impact/impact.module';
import { HexesModule } from './modules/hexes/hexes.module';
import { SuppliersModule } from './modules/suppliers/suppliers.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL ?? 'postgresql://threadline:threadline@localhost:5432/threadline',
      autoLoadEntities: true,
      synchronize: false, // schema lives in db/schema.sql
    }),
    ImpactModule,
    HexesModule,
    SuppliersModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
