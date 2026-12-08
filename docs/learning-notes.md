# Learning Notes and Prerequisites

Phase 1 concepts, exercise, and five interview questions: see `phase-1.md`.

## Phase 0 — Planning (current)

Learn how requirements become bounded MVP scope, how ER diagrams show ownership, and why security rules belong in API contracts. Exercise: explain why ticket number allocation uses a database sequence and why employees must be scoped in the query.

## Phase 1 — Initialization

Prerequisites: Git basics, virtual environments, npm scripts, HTTP/JSON, environment variables, Docker fundamentals. Concepts: app configuration, health checks, dependency injection, migrations, and local service boundaries.

## Phase 2 — Authentication/users

Prerequisites: password hashing vs encryption, HTTP cookies, JWT claims, SQL joins and constraints. Concepts: token rotation/revocation, CSRF, RBAC vs resource authorization. Exercise: implement a policy test showing one employee cannot fetch another employee's ticket.

## Phase 3 — Tickets

Prerequisites: REST methods/status codes, relational modeling, React state/forms. Concepts: explicit state machines, pagination, transaction scope, optimistic concurrency. Exercise: write the allowed transition table before writing its service function.

## Phase 4 — Comments/admin

Prerequisites: joins, foreign keys, component composition. Concepts: private vs public data projections, auditability, soft deactivation, append-only history.

## Phase 5 — SLA/automation

Prerequisites: queues, retries, idempotency, UTC arithmetic. Concepts: at-least-once job delivery, dedupe keys, scheduler race conditions, atomic assignment.

## Phases 6–8 — Analytics, quality, deployment

Prerequisites: aggregate SQL, chart interpretation, test isolation, container networking, CI workflows. Concepts: query plans, accessibility, secrets/backups, deployment rollback. Exercise: compare an indexed query plan before claiming an optimization.
