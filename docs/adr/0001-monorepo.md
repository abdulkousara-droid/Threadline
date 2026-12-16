# ADR-0001: Single monorepo
Status: accepted
## Context
Solo developer; web, API and data generator change together.
## Decision
One repo: apps/ (api, later web), packages/ (data-seed), docs/, data/.
## Consequences
One PR can change data, API and UI together. Split later only if needed.
