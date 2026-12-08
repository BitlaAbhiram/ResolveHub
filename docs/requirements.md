# ResolveHub Requirements and MVP Scope

## Product understanding

ResolveHub centralizes employee incidents and service requests, support-agent work queues, and administrative controls. Its core value is a traceable lifecycle: a request is recorded, authorized staff act on it, the requester receives updates, and the outcome can be measured. The initial product should prove secure ownership/role boundaries and reliable ticket workflows before adding automation.

## MVP (Phases 1–4)

1. App configuration, health endpoint, PostgreSQL connectivity, and versioned API.
2. Employee registration/login, profile, short-lived access JWT plus rotating/revocable refresh session, role checks, and admin-managed roles.
3. Ticket create/list/detail/update with human-readable number, type, category, priority, status, ownership, assignment, filtering, sorting, pagination, and explicit transition rules.
4. Agent and admin ticket queues; manual assignment and reassignment with history.
5. Public comments, agent-only internal notes, ticket activity/history.
6. Minimal admin controls for users, departments, teams, and categories.
7. Employee, agent, and admin web views sufficient to complete those workflows.
8. Backend tests for authentication, authorization, ticket lifecycle, ownership, and assignment; frontend tests for critical forms and route access.

Not MVP: Celery/Redis automations, SLA scheduling, email delivery, attachments, knowledge base, rich analytics, CSV reporting, and deployment. These are later slices, not mock buttons.

## Functional requirements

- Public registration always creates an active employee role only; elevated roles require an authorized admin operation.
- Users can authenticate, refresh/revoke sessions, manage their own profile, and be deactivated by an administrator.
- Employees may see and act on their own tickets; agents may act only on tickets assigned to them or teams they belong to; admins may manage organization-wide records.
- Tickets have immutable public identifiers, type, descriptive fields, priority, status, requester, optional assignee/team/category/department, and lifecycle timestamps.
- Ticket updates obey an explicit transition map. Sensitive changes create history/audit records in the same transaction.
- Comments are chronological; internal notes are visible only to authorized staff, including through list/detail APIs.
- Lists are server-paginated and support validated filters and sort fields.
- Later: SLA configuration/monitoring, idempotent notifications, articles/feedback, analytics, and reporting must be based on persisted data.

## Non-functional requirements

- Security: deny by default, least privilege, backend RBAC plus per-resource checks, input validation, safe password hashing, token expiry/revocation, rate limits, private attachment access, and secret hygiene.
- Reliability: database constraints, explicit transactions, idempotent scheduled work, health checks, recoverable migrations, and useful logs without secrets.
- Maintainability: modular monolith, documented contracts, migrations, readable domain rules, pinned compatible dependencies, and focused tests.
- Usability/accessibility: responsive layouts, keyboard-accessible controls, readable status/priority cues, loading/empty/error states, and consistent navigation.
- Performance: pagination and indexes from the start; measure before caching or query complexity.
- Portability: local Windows development on 8 GB RAM, optional infrastructure until required, and Docker Compose later.

## Acceptance criteria for the MVP

- Employee can register, sign in, create a ticket, see only their ticket, add a public comment, and track permitted status updates.
- Agent can see authorized queue tickets, assign/reassign, add internal notes, and record a resolution.
- Admin can manage role assignment and core organizational lookup data.
- Direct API requests cannot bypass UI permissions; tests cover cross-user access and internal-note visibility.
- Invalid transitions and invalid inputs return consistent client errors; valid writes persist atomically with history.
- Setup, migrations, and verification instructions are documented and reproducible.
