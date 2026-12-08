# ResolveHub Project Instructions

## Project status

ResolveHub is a modular-monolith IT service desk application. Phase 1 foundation code exists. Follow `docs/progress.md` and the commands in `README.md`. Phase 2 requires explicit user approval.

## Architecture and implementation rules

- Use the required stack documented in `docs/architecture.md`; explain any proposed technology additions before introducing them.
- Keep the backend as a modular monolith: FastAPI routers, Pydantic schemas, services, repositories, SQLAlchemy 2.0 persistence, and explicit transaction boundaries.
- Start with synchronous SQLAlchemy. Do not introduce microservices or infrastructure beyond the current phase.
- Enforce authorization in backend dependencies/services and scope each resource query to the current user's permissions.
- Use Alembic migrations for schema changes. Never rely on `create_all` in production.
- Keep API responses explicit and avoid returning ORM objects or sensitive fields directly.
- Prefer small vertical slices and explain decisions in plain language.

## Coding conventions (once implementation begins)

- Python: Python 3.12+, type hints, PEP 8, Ruff; focused functions and clear domain names.
- Frontend: JavaScript ES6+, React function components and hooks, ESLint and Prettier.
- Keep business rules out of route handlers and UI components; use services and reusable components where helpful.
- Use UTC-aware timestamps, structured logs, environment-based configuration, and no committed secrets.
- Avoid speculative abstractions and dependencies.

## Verification

- Do not claim checks passed unless they were actually run; report exact commands and results.
- Do not run destructive tests against a development or production database.
- Run only checks relevant to the approved implementation phase. Ask before destructive operations or external deployment.
- For a feature, follow the vertical-slice workflow in the project brief and update relevant documentation.

## Development instructions

- Windows laptop with 8 GB RAM is a target development environment; keep local setup light and allow PostgreSQL/Redis/Celery to be deferred until needed.
- Keep `.env` files out of version control; maintain `.env.example` with safe placeholders when implementation starts.
- Use meaningful commit message suggestions, but do not commit unless asked.
- Before modifying existing code, inspect it and preserve user changes.
