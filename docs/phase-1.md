# Phase 1 implementation record

## What was built

FastAPI application with validated environment settings, synchronous SQLAlchemy session dependency, liveness/readiness endpoints, Alembic environment and empty baseline migration. React/Vite with Tailwind, Axios, Router provider, Lucide icon, and real API/database status page. PostgreSQL-only Compose configuration avoids running unnecessary services. Existing Git repository preserved; no commit was created.

## Files

- Backend: app/main.py, app/core/config.py, app/database/base.py, app/database/session.py, app/__init__.py, tests/test_health.py, pyproject.toml, requirements.txt, .env.example, alembic.ini, alembic/env.py, alembic/script.py.mako, alembic/versions/0001_baseline.py.
- Frontend: package.json/package-lock.json, index.html, vite.config.js, eslint.config.js, .prettierignore, src/main.jsx, App.jsx, App.test.jsx, styles.css, services/api.js, test-setup.js.
- Root: README.md, .gitignore, .env.example, docker-compose.yml; updated AGENTS.md and progress documentation.

## Verification and errors

Commands are reproducible in README.md. Backend: pytest 3 passed; Ruff lint and format passed; pip check passed. Alembic offline SQL successfully generated baseline version-table migration. Frontend: ESLint passed; Vitest 2 passed; production build passed. HTTP calls to port 8000 and through Vite port 5173 returned status ok.

Initial downloads were blocked by sandbox networking; authorized network access allowed installation. Overlapping pip operations caused SQLAlchemy import failure, repaired by reinstalling 2.0.59; subsequent checks passed. Initial Prettier check included generated dist files; .prettierignore now excludes build output.

Starlette emits a deprecation warning for HTTPX TestClient integration. Retain the requested HTTPX stack for now; revisit compatibility before dependency upgrades. Tests still pass. No Docker command, PostgreSQL service or psql executable was found; live migrations, database readiness success, and Compose startup are unverified. No database integration tests or destructive database operations were run. Browser layout was not visually inspected.

## Concepts

Liveness checks the process; readiness checks a dependency. Dependency injection supplies a session per request and allows tests to replace it. Sessions close automatically; future services must explicitly own commit/rollback boundaries. Alembic tracks schema evolution; the baseline does not create business tables. Vite forwards /api requests during development so Axios uses a relative URL. A production server will need equivalent routing.

## Deviations and next step

Health endpoints remain in main.py because there are only two routes; extract domain routers when Phase 2 begins. No unnecessary services/repositories were created for SELECT 1. UI libraries for forms, charts and shadcn components are deferred until needed. The exact installed Python environment was frozen; Python 3.12 compatibility is not yet executed. Full app Docker images/CI remain Phase 8.

Phase 1 code is implemented, with live PostgreSQL verification outstanding. Follow README.md to start a database and verify readiness and Alembic current before Phase 2. Phase 2 is not authorized.

Suggested commit: `chore: initialize ResolveHub API, frontend and database foundation`

## Interview practice

1. Why should liveness and readiness be separate?
2. Why use migrations instead of create_all?
3. How does dependency injection make database tests safe?
4. What does a Vite development proxy do, and what replaces it in production?
5. How do pinned dependencies and lockfiles help reproducibility?

Exercise: stop the API and use Check connection; restart it with PostgreSQL stopped, then available. Explain each observed status without changing the UI text manually.
