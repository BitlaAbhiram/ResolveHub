# Development and Deployment Plan

Phase 1 local commands and PostgreSQL-only Compose instructions are available in `../README.md`. Full application containers remain deferred. Docker and live PostgreSQL verification were unavailable in the implementation environment.

## Local development

Use pinned Python 3.12+ and Node LTS versions documented when Phase 1 starts. Local setup should allow frontend/backend work without Redis or Celery initially. PostgreSQL is required for database-backed vertical slices; Docker Compose can provide it or users may use a local install. Keep `.env` local and create `.env.example` with non-secret placeholders.

## Docker Compose (later phase)

Plan services for frontend, API, PostgreSQL, Redis, Celery worker, and Celery Beat; persistent PostgreSQL volume, health checks, startup dependencies based on health, and migration command documented separately. For an 8 GB Windows laptop, keep optional services stopped until their phase. Never bake secrets into images.

## CI (later phase)

GitHub Actions should pin runtime versions, install locked dependencies, run Ruff/backend tests with a dedicated test DB service, run frontend lint/test/build, and avoid deployment. Deployment requires a separate explicit decision. Production needs TLS, secret storage, backups/restore tests, migration rollout plan, monitoring, and a chosen hosting environment; none is selected yet.
