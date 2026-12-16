-- Threadline schema (demo). H3 ids are stored as text; real H3 SQL functions (h3-pg) come later.
CREATE EXTENSION IF NOT EXISTS postgis;

DROP TABLE IF EXISTS bom, products, suppliers, hex_scores, intensity, h3_dataset CASCADE;

CREATE TABLE suppliers (
  supplier_id text PRIMARY KEY,
  name        text NOT NULL,
  country     text NOT NULL,
  tier        int  NOT NULL CHECK (tier BETWEEN 1 AND 4),
  material    text NOT NULL,
  lat         double precision NOT NULL,
  lon         double precision NOT NULL,
  h3          text NOT NULL,
  volume_t    double precision NOT NULL CHECK (volume_t > 0),
  year        int  NOT NULL,
  demo_data   boolean NOT NULL DEFAULT true
);

-- Registry of H3 datasets (idea borrowed from LandGriffon's h3_data table).
CREATE TABLE h3_dataset (
  indicator text PRIMARY KEY,
  label     text NOT NULL,
  unit      text NOT NULL,
  resolution int NOT NULL,
  source    text NOT NULL,
  year      int  NOT NULL
);

CREATE TABLE hex_scores (
  h3        text NOT NULL,
  indicator text NOT NULL REFERENCES h3_dataset(indicator),
  score     double precision NOT NULL CHECK (score BETWEEN 0 AND 100),
  PRIMARY KEY (h3, indicator)
);

CREATE TABLE intensity (
  indicator text NOT NULL REFERENCES h3_dataset(indicator),
  material  text NOT NULL,
  intensity double precision NOT NULL,
  PRIMARY KEY (indicator, material)
);

CREATE TABLE products (
  product_id text PRIMARY KEY,
  name text NOT NULL,
  category text NOT NULL,
  units_sold int NOT NULL
);

CREATE TABLE bom (
  product_id text NOT NULL REFERENCES products(product_id),
  material text NOT NULL,
  grams double precision NOT NULL CHECK (grams > 0),
  PRIMARY KEY (product_id, material)
);

CREATE INDEX suppliers_h3_idx ON suppliers(h3);
