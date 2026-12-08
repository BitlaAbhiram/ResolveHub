# Security Plan

Security is a design goal, not a claim that the eventual app is production-secure. Verify behavior with tests and a review before real deployment.

- **Authentication:** pwdlib Argon2 hashes; generic login errors; short-lived access JWT with issuer/audience/expiry validation; refresh token in Secure/HttpOnly/SameSite cookie, stored hashed, rotated and revocable. Reset tokens are one-time, hashed, expiring, and responses avoid account enumeration.
- **CSRF/CORS:** cookie strategy requires CSRF token/header for unsafe requests plus Origin validation. Exact origin allowlist; no wildcard with credentials. HTTPS required outside local development.
- **Authorization:** deny by default; role checks plus resource-scoped queries on every API operation. Registration cannot choose role. Admin role changes are audited. Deactivated accounts cannot authenticate or refresh.
- **Injection/XSS:** SQLAlchemy parameterized queries; never interpolate user input into SQL. Validate lengths/enums/order/filter fields. Render user-authored text as text; sanitize only if adding rich HTML.
- **Brute force:** rate-limit login, registration, reset requests and sensitive actions; use generic errors and consider progressive delay. Redis-backed limits are a later dependency; MVP can use a clearly documented process-local development limiter, not a multi-instance production control.
- **Uploads (later):** allowlisted formats, size limits, generated storage keys, content inspection, no executable serving, private authorization checks, and malware scanning decision before deployment.
- **Secrets/logs:** environment or deployment secret store; `.env` ignored; redact authorization/cookie/password/reset fields; avoid exception leakage and sensitive payloads in audit logs.
- **Database:** least-privileged application account; migration account separated where feasible; constraints reinforce service rules; backups and restore exercises before production.
- **Concurrency:** transaction boundaries for state + history; row version/locking for competing updates; unique dedupe constraints for jobs and notifications.
- **Operational:** structured logs, health checks that do not reveal secrets, dependency updates, security headers at serving layer, backup/retention policy, and incident response plan before launch.

Threats to explicitly test: IDOR across tickets/comments/history, internal-note leakage, role escalation, refresh replay, deactivated-user refresh, invalid transitions, mass assignment, brute force, malicious upload, and leakage through analytics/export endpoints.
