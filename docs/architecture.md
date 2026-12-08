# Architecture

## System shape

ResolveHub begins as a modular monolith. One FastAPI deployment owns the domain and PostgreSQL data; a separate React/Vite SPA calls its versioned API. Redis and Celery are introduced only when scheduled/background work is implemented. This keeps early development understandable while preserving clear module boundaries.

```mermaid
flowchart LR
  Browser[React SPA\nVite · Router · Axios]
  API[FastAPI\n/api/v1 routers]
  Schema[Pydantic v2\nrequest/response validation]
  Auth[Security dependencies\nJWT · RBAC · resource scope]
  Service[Domain services\nworkflow · transactions]
  Repo[Repositories\nSQLAlchemy 2.0]
  DB[(PostgreSQL)]
  Migrate[Alembic migrations]
  Redis[(Redis - later)]
  Worker[Celery worker + Beat - later]
  Mail[SMTP - later]
  Browser -->|HTTPS JSON| API --> Schema
  API --> Auth
  API --> Service --> Repo --> DB
  Migrate --> DB
  Service -. enqueue after MVP .-> Redis --> Worker --> Mail
  Worker --> DB
```

## Request and transaction flow

The router handles HTTP concerns and dependencies; Pydantic validates input; a service applies authorization-aware business rules and owns the transaction boundary; repositories express persistence queries; explicit response schemas shape output. A ticket mutation and its history/audit event should commit or roll back together. Email and other external work should happen after commit via an outbox/retry design when background processing is added.

## Proposed modules

Initially organize by technical layer as requested, but keep domain ownership clear: `auth/users`, `tickets/comments/history`, and `organization` (departments, teams, categories). Later add `sla`, `notifications`, `knowledge`, `analytics`, and `audit`. Avoid generic abstractions until repeated needs are clear.

## Authentication approach

Recommended initial strategy: access JWT held in frontend memory and short-lived; refresh token in a `Secure`, `HttpOnly`, `SameSite` cookie with rotation and server-side hashed token record. Since cookies are sent automatically, protect unsafe requests with a CSRF token/header and strict Origin checking; use HTTPS outside local development. Configure exact allowed origins. Logout revokes the refresh session. Never put refresh tokens in localStorage.

## Deployment topology (later)

Compose services: frontend static web server, API, PostgreSQL, Redis, Celery worker, Celery Beat. For the 8 GB target, run only frontend/API/database during early work; start Redis/workers only for the automation slice. Production topology, secret management, backups, and TLS provider remain deployment decisions.
