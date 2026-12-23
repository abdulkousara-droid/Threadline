# Threadline

See where your clothing materials come from and where their estimated impact is highest.

> **Status:** planning. Nothing below is built yet. All data and impact factors will be **demo data** until replaced with sourced, licensed datasets.

## Problem

Clothing brands can't easily see where their materials come from or which places carry the most environmental risk.

## User

A sustainability manager who needs to find the biggest hotspots in the company's sourcing.

## Version 1

- Upload a CSV of purchases and see clear errors for invalid rows.
- See totals by material and country on an overview page.
- See hotspots on a hexagon map.
- Browse suppliers.
- Read how the estimates are calculated.

**Not in version 1:** scenarios, supply chain diagram, products and bill of materials, reports, roles, year trends.

## CSV format

```csv
supplier,material,sourcing_country,sourcing_region,tonnes,year
Supplier A,cotton,India,Gujarat,12.5,2025
```

`sourcing_region` is where the material is produced, which may differ from the supplier's address.

## Calculation

`estimated impact = tonnes × impact factor (per tonne, for that material and place)`

Risk scores are shown separately and are not added to or multiplied into impact totals.

## Planned stack

- **Web:** Next.js, TypeScript, Tailwind CSS
- **API:** NestJS
- **Database:** PostgreSQL
- **Map:** deck.gl, MapLibre, H3

## Architecture

```mermaid
flowchart LR
  User --> Web[Next.js web app] --> API[NestJS API] --> DB[(PostgreSQL)]
```

## Database (first draft)

```mermaid
erDiagram
  SUPPLIER ||--o{ PURCHASE : has
  SUPPLIER {
    int id PK
    string name
  }
  PURCHASE {
    int id PK
    int supplier_id FK
    string material
    string sourcing_country
    string sourcing_region
    decimal tonnes
    int year
  }
```

## Milestones

1. Next.js app runs.
2. CSV is read and shown as a table.
3. API validates and saves it to PostgreSQL.
4. Overview totals.
5. Hexagon map.
6. Tests, automatic checks and deployment.

## Run locally

The app lives in `web/`.

```bash
cd web
npm install
npm run dev
```
