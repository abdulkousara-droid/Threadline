# Threadline

Supply chain environmental impact platform for apparel. **All data is fake demo data.**

## Stack

NestJS (TypeScript) API | PostgreSQL 16 + PostGIS | Python data pipeline (H3) | Next.js web app (next)

## Quick start (Docker)

    docker compose up --build        # db + seed + api
    open http://localhost:8000/docs

## Quick start (local dev)

    make install
    make db seed load                # Postgres in Docker, fake data loaded
    make api                         # http://localhost:8000/docs
    make test

## Endpoints

- `GET /impact?indicator=water_stress|ghg|deforestation&group_by=material|country|tier|supplier`
- `GET /hexes?indicator=...` H3 cells + scores for the map
- `GET /suppliers`
- `GET /health`

## Layout

    apps/api            NestJS API (impact strategies in src/modules/impact)
    packages/data-seed  Python: generate fake data, load into Postgres
    db/schema.sql       database schema
    docs/adr            decision records
    docs/data-dictionary.md

## Roadmap

1. apps/web: Next.js + deck.gl H3HexagonLayer, Overview page first
2. Suppliers / products endpoints, scenarios (overlay model)
3. Resolution 6 and region-weighted allocation, real datasets, auth
