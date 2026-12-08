# Architecture Decisions and Open Questions

## Accepted planning decisions

1. **Modular monolith:** one FastAPI domain application and one React SPA. Reason: simpler student project and deployment, while preserving testable boundaries.
2. **Synchronous SQLAlchemy first:** simpler transaction model; revisit only with demonstrated I/O/concurrency need.
3. **PostgreSQL-backed human ticket number:** sequence-backed IDs with type prefix; gaps are acceptable, uniqueness is mandatory.
4. **Cookie refresh session:** short-lived access JWT plus rotated hashed refresh token in HttpOnly cookie. CSRF controls are mandatory for cookie-authenticated writes.
5. **RBAC plus resource scoping:** fixed initial roles are enough for MVP; every ticket/comment/history query still checks ownership/team scope.
6. **Build core MVP before automation:** defer Redis/Celery, SLA jobs, email, files, analytics, knowledge base, and deployment.
7. **Deactivate referenced records:** preserve historical integrity instead of cascading deletion through ticket/audit data.

## Open decisions before relevant phase

- Which Node LTS and exact compatible package versions should be pinned at Phase 1? Check current supported releases then.
- Is public self-registration open, invite-only, or restricted to an organization email domain? MVP assumes public employee registration but this is a product/security choice.
- Should agents see team-wide queues by default, or only assigned tickets unless explicitly claiming from queue?
- Ticket category hierarchy and whether impact/urgency are user-entered or derived into priority.
- Cookie domain/origin and CSRF token mechanism for chosen local/prod deployment.
- Email provider and development mailbox strategy; no external account is assumed.
- Attachment storage backend, retention, and malware scanning before attachments are implemented.
- Data retention/anonymization policy before real organizational data is stored.
- Hosting provider, domain, and production secret/backup strategy; no paid resources authorized or selected.
