# Testing Strategy

Phase 1 executed checks and limitations: see `phase-1.md`. Runnable commands are in `../README.md`. Current health tests use injected sessions and never access a database.

Use a dedicated test database and deterministic fixtures. Tests must never target a developer or production database. Do not start broad suites until implementation exists; report only checks actually executed.

## By layer

- Unit: transition rules, ticket-number formatting/sequence use, SLA arithmetic, assignment selection, authorization policy helpers.
- API/integration: HTTPX/FastAPI TestClient against isolated PostgreSQL; registration/login/refresh/logout; role and ownership boundaries; comments visibility; create/update transaction and history; pagination/filter validation.
- Concurrency: competing ticket number allocation, assignment claims, version conflict, and refresh replay; use PostgreSQL-backed tests for semantics that SQLite cannot represent.
- Frontend: Vitest + React Testing Library for forms, protected routes, ticket list states, and permission-sensitive controls.
- End-to-end: later, one small smoke journey covering employee creates request and agent resolves it; choose tooling only when justified.

## Quality gates

Run Ruff and backend tests, ESLint/Prettier checks and frontend tests/build in CI. Keep test fixtures isolated and clean. Prioritize authorization and lifecycle correctness over coverage targets. A green unit suite does not establish production security.
