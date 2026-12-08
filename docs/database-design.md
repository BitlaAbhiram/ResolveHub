# Database Design (Planning)

## ER diagram

```mermaid
erDiagram
  DEPARTMENTS ||--o{ USERS : contains
  DEPARTMENTS ||--o{ TICKETS : owns
  USERS ||--o{ TEAM_MEMBERS : joins
  SUPPORT_TEAMS ||--o{ TEAM_MEMBERS : has
  USERS ||--o{ TICKETS : requests
  USERS o|--o{ TICKETS : assigned_agent
  SUPPORT_TEAMS o|--o{ TICKETS : assigned_team
  TICKET_CATEGORIES o|--o{ TICKETS : categorizes
  TICKETS ||--o{ TICKET_COMMENTS : has
  USERS ||--o{ TICKET_COMMENTS : writes
  TICKETS ||--o{ TICKET_HISTORY : records
  USERS o|--o{ TICKET_HISTORY : actor
  SLA_POLICIES ||--o{ SLA_EVENTS : produces
  TICKETS ||--o{ SLA_EVENTS : tracks
  USERS ||--o{ NOTIFICATIONS : receives
  USERS ||--o{ REFRESH_TOKENS : owns
  USERS ||--o{ PASSWORD_RESET_TOKENS : owns
  USERS ||--o{ AUDIT_LOGS : acts
  USERS ||--o{ TICKET_FEEDBACK : submits
  TICKETS ||--o| TICKET_FEEDBACK : receives
  KNOWLEDGE_ARTICLES ||--o{ ARTICLE_FEEDBACK : receives
  USERS ||--o{ ARTICLE_FEEDBACK : submits
  KNOWLEDGE_ARTICLES }o--|| TICKET_CATEGORIES : categorized_by
```

## Entities and keys

| Table | Important fields and constraints |
|---|---|
| roles | id PK, unique name (`employee`, `agent`, `admin`) |
| departments | id PK, unique name, active flag |
| users | id PK, unique normalized email, password hash, role FK, optional department FK, active/available flags, UTC timestamps |
| support_teams | id PK, unique name, active flag |
| team_members | composite PK (team_id,user_id), membership role/active, FKs; eligible agent role enforced in service initially |
| ticket_categories | id PK, optional self-FK parent, unique scoped name, active flag |
| tickets | id PK, unique ticket_number, type, title, description, category/department/requester/assignee/team FKs, priority, status, impact/urgency, SLA deadlines, first_response_at/resolved_at/closed_at, created/updated timestamps, version |
| ticket_comments | id PK, ticket/author FKs, body, visibility enum (`public`,`internal`), created_at; internal visibility gated on every read |
| ticket_history | id PK, ticket FK, actor FK nullable for system, action, previous/updated JSONB, created_at |
| sla_policies | id PK, priority, response/resolution durations, warning threshold, active/effective timestamps |
| sla_events | id PK, ticket/policy FKs, event type, occurrence time, dedupe key unique per ticket/event/window |
| notifications | id PK, recipient FK, type, payload JSONB, read_at, dedupe_key unique, created_at |
| audit_logs | id PK, actor FK nullable, action/resource type/resource id, before/after JSONB, created_at; append-only through app interface |
| refresh_tokens | id PK, user FK, token hash, family id, expiry/revoked/replaced timestamps, created_at |
| password_reset_tokens | id PK, user FK, token hash, expiry/used_at, created_at |
| knowledge_articles | id PK, author FK, category FK, slug unique, title/body, draft/published state, published_at, timestamps |
| article_feedback | id PK, article/user FKs, helpful boolean, created_at; unique(article,user) if one current vote |
| ticket_feedback | id PK, ticket/user FKs, rating constrained 1–5, comment, created_at; unique(ticket,user) |
| ticket_attachments (later) | id PK, ticket/comment/uploader FKs, opaque storage key, safe filename, content type, size, checksum, created_at |

All timestamps are timezone-aware UTC. Secrets/tokens are stored only as hashes. The role model is deliberately simple for MVP; granular permission tables can be justified later if roles become configurable.

## Indexes and database constraints

- Unique: normalized user email, ticket number, team membership pair, article slug, notification dedupe key, token hash, and feedback uniqueness rules.
- Check constraints: priority in P1–P4, type in incident/request, status in defined lifecycle values, feedback rating 1–5, positive attachment size, valid deadline ordering where applicable.
- Index tickets on `(requester_id, created_at DESC)`, `(assignee_id,status,updated_at DESC)`, `(assigned_team_id,status,updated_at DESC)`, `(status,priority,created_at)`, and category/department filters as usage warrants.
- Index comments/history by `(ticket_id,created_at)`; notifications by `(user_id,read_at,created_at DESC)`; token expiry/revocation for cleanup/lookups.
- Add indexes via migrations and validate with real query plans once data volume exists.

## Deletion and retention

Prefer deactivation over deleting users, teams, categories, or departments referenced by tickets. Ticket and audit history should be retained; normal APIs do not hard-delete tickets or audit rows. Use restrictive FKs for core history. A documented privacy/retention policy and anonymization strategy is needed before real user data. Expired token rows can be purged by scheduled maintenance. Attachment blob deletion requires coordinated metadata/storage cleanup.

## Transactions and concurrency

Ticket creation allocates a sequence-backed ID and derives `INC-000001` or `REQ-000001` within one transaction; a PostgreSQL sequence avoids collisions under concurrency (gaps are acceptable). Ticket updates lock the row or compare a version column to avoid lost updates. State change, assignment change, and history/audit write commit atomically. Assignment selection must recheck eligibility/workload under a lock or use an atomic claim strategy when auto-assignment is introduced. Refresh rotation revokes the old token and stores the replacement atomically; replay detection revokes the token family.
