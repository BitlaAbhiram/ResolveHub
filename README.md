# ResolveHub
IT service desk management system. Phase 1 initializes the application foundation; authentication and tickets are not implemented.

## Requirements
Verified on Windows with Python 3.14.5, Node 24.15.0 and npm 11.12.1. Code targets Python 3.12+; other Python versions have not been verified. Exact Python dependencies are in backend/requirements.txt; npm dependencies and their dependency tree are pinned in frontend/package.json and package-lock.json. SQLAlchemy uses the required 2.0 series.

## Run locally (PowerShell)
From D:\Resume_proj:

```powershell
python -m venv backend/.venv
backend/.venv/Scripts/python -m pip install -r backend/requirements.txt
Copy-Item backend/.env.example backend/.env
cd frontend
npm ci
npm run dev
```

In a second terminal at the repository root:
```powershell
backend/.venv/Scripts/python -m uvicorn app.main:app --app-dir backend --reload
```

Open http://127.0.0.1:5173. API documentation: http://127.0.0.1:8000/docs.
The status page checks the API and database. Without PostgreSQL, it reports that the API is connected and the database is unavailable.

## PostgreSQL
Option A: install PostgreSQL locally, create a dedicated resolvehub login/database, and set DATABASE_URL in backend/.env.
Option B: with Docker Desktop installed and running:
```powershell
Copy-Item .env.example .env
# Edit .env: replace CHANGE_ME with a local password.
# Put matching credentials in backend/.env.
docker compose up -d postgres
backend/.venv/Scripts/python -m alembic -c backend/alembic.ini upgrade head
backend/.venv/Scripts/python -m alembic -c backend/alembic.ini current
```
The baseline creates migration history only; domain tables arrive in Phase 2.
Do not remove database volumes to troubleshoot. Docker configuration is development-only, binds PostgreSQL to loopback, and uses a persistent volume. This container's bootstrap account is privileged; production least-privilege setup is deferred.

## Environment
backend/.env: DATABASE_URL (Psycopg 3 URL), CORS_ORIGINS (JSON origin list).
Root .env: POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB for Compose.
Frontend uses Vite's /api proxy to localhost:8000; no secret belongs in frontend environment variables.
No .env file is committed.

## Independently verify
```powershell
backend/.venv/Scripts/python -m pip check
backend/.venv/Scripts/python -m ruff check backend
backend/.venv/Scripts/python -m ruff format --check backend
backend/.venv/Scripts/python -m pytest backend/tests -q
backend/.venv/Scripts/python -m alembic -c backend/alembic.ini upgrade head --sql
Invoke-RestMethod http://127.0.0.1:8000/api/v1/health/live
Invoke-RestMethod http://127.0.0.1:5173/api/v1/health/live
Invoke-RestMethod http://127.0.0.1:8000/api/v1/health/ready
cd frontend
npm run lint
npm run format:check
npm test
npm run build
```
Live returns status ok without a database. Ready returns 200 only when PostgreSQL answers SELECT 1, otherwise sanitized 503. Unit tests substitute the session and do not touch any database.

## Design and limitations
See docs/architecture.md, docs/database-design.md (Mermaid diagrams), and docs/progress.md.
No domain functionality, authentication, background workers, cloud deployment, or production Docker images exist yet.
shadcn/ui, React Hook Form, Recharts, authentication libraries, and Celery dependencies will be introduced with their feature slices. The current page uses a native button and Tailwind.

