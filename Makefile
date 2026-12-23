.PHONY: db api web test logs down

db:
	docker compose up -d db

api:
	docker compose up -d --build api

web:
	cd apps/web && npm run dev

test:
	cd apps/api && npm test
	cd apps/web && npm run lint && npm run build

logs:
	docker compose logs -f api

down:
	docker compose down