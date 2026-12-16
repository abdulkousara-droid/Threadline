.PHONY: install seed load db test api
install:  ## install deps
	pip install -r packages/data-seed/requirements.txt
	cd apps/api && npm ci
seed:     ## generate fake data (CSV)
	cd packages/data-seed && PYTHONPATH=. python -m threadline_seed.generate
load:     ## load CSVs into Postgres (needs DATABASE_URL or local default)
	cd packages/data-seed && PYTHONPATH=. python -m threadline_seed.load
db:       ## start only Postgres in Docker
	docker compose up -d db
test:     ## all tests (needs Postgres loaded: make db seed load)
	cd packages/data-seed && PYTHONPATH=. python -m pytest -q
	cd apps/api && npm test
api:      ## run API with auto-reload on :8000
	cd apps/api && npm run start:dev
