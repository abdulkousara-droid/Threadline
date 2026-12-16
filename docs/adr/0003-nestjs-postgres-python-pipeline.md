# ADR-0003: NestJS API + PostgreSQL/PostGIS + Python data pipeline
Status: accepted

## Context
We follow the proven split of LandGriffon: a NestJS API, a Next.js client, a Python data pipeline, and Postgres with PostGIS. We reviewed its code and chose what to copy.

## Decision
- API: NestJS + TypeORM (raw SQL for reads), TypeScript.
- Database: Postgres 16 + PostGIS. Schema in `db/schema.sql`. H3 ids stored as text for now; h3-pg is added when we need H3 functions in SQL (e.g. `h3_to_parent`).
- Pipeline: Python generates demo data (and later processes real datasets) and loads it into Postgres.
- One source of truth for formulas: TypeScript indicator strategies (`apps/api/src/modules/impact/strategies`). The database holds raw data only, no stored procedures. LandGriffon kept both and pays for it in migrations.
- `h3_dataset` registry table records each dataset's indicator, unit, resolution, source and year.

## Consequences
Adding an indicator = one strategy file + one registry line + data rows.
Calculation runs in Node over supplier rows (fine for thousands of rows). Revisit with materialized views if data grows.

## Known gaps vs LandGriffon (to fix before real data)
- We assign a supplier's volume to a single hexagon; LandGriffon spreads it over all hexagons of a region, weighted by production.
- We use H3 resolution 4; LandGriffon uses 6.
