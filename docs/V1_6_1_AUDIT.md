# V1.6.1 audit

Date: 2026-11-28. Source of truth: private repository `SolanaRemix/aiacademy`. This pass did not create a second app, auth system, or database.

## Baseline

| Item | Evidence |
| --- | --- |
| GitHub identity | Authenticated as `SolanaRemix` (user id 240965752). Remote `origin` is `https://github.com/SolanaRemix/aiacademy.git`. |
| Default branch | `main` at `7d6eda6b31a013e27319117cdac36ba6687c07e2` ("Merge pull request #1", zod bump). Local checkout was one commit behind and was moved onto that commit before edits. |
| Working branch | `release/v1.6.1-production-stabilization`, created from that commit. |
| Uncommitted user work | None on the branch before this pass. Untracked `artifacts/` was left untracked. |
| Catalog in source | 17 schools, 32 courses, 85 lessons, 32 exams. Counted by importing `SCHOOLS` and `COURSES` from `src/lib/academy/curriculum.ts`. |
| Migrations on disk | `0001_auth.sql` through `0012_v16.sql`, plus `migrations/auth/0001_auth.sql`. No new migration in V1.6.1. |
| Framework | `@tanstack/react-start` `1.168.60`. |
| Live site | `https://aiacademy.grok.me` returned the academy home ("GODS AI Academy", "Enterprise AI university · V1"). This commit was not deployed there. |
| Database URL in this environment | `DATABASE_URL` unset. `npm run build` then `db:migrate` printed: `DATABASE_URL not set — skipping (the PGLite fallback migrates itself).` Production backup was not available from here. |

## What exists

| Area | Status | Evidence |
| --- | --- | --- |
| Auth and sessions | Existing | Better Auth plus gate identity. Server functions use `authMiddleware` and `context.userId`. Not re-tested with a live student login in this pass. |
| Schools, courses, lessons, exams | Existing | Catalog counts above. Exam start and submit live in `src/lib/academy/ops.server.ts`. |
| Career passport | Existing | `src/lib/academy/intelligence.ts`, `intelligence.server.ts`, `src/pages/passport-v16.tsx`, migration `0012_v16.sql`. |
| Skill levels | Existing and working in unit tests | Course completion alone stays below Professional. Professional requires an issued certificate key on that skill. |
| SaaS Factory | Existing | `src/lib/academy/saas.server.ts`. `access()` returns owner, editor, or viewer, otherwise null. One chat starter is source-checked; other templates stay scaffolds (`saas.test.ts`). |
| Certificates | Existing, one defect repaired | Public verify returns title, number, display name, status, versions, and the non-degree notice. It does not select email. Student re-issue of a revoked row was possible and is now blocked. |
| xAI tutor | Existing adapter | `askTutor` and `askCoach` call `https://api.x.ai/v1/chat/completions` with `grok-4.5` only when `XAI_API_KEY` is set. Other providers stay fail-closed on the integration board. |
| Agent templates | Source only this pass | 8 configs in `AGENT_TEMPLATES` (`engineering.ts`). 12 visual graphs in `visual.ts`. Not executed one by one. |
| Stripe | Not connected here | `STRIPE_SECRET_KEY` unset in this environment. No checkout was created. |
| Admin XP grant | Existing | `grantXp` passes the session user as the actor. `adjustXp` calls `staff(userId, "admin")` before writing the target id from the client. |

## Defects confirmed and repaired

1. **Revoked certificate self-restore.** `issueCertificate` treated every non-`issued` row as eligible to update. A student who still met the course rules could set a `revoked` row back to `issued`. `certificateStudentAction` now returns `blocked` unless the row is absent, `issued`, or `pending_review`.
2. **Abandoned exam locked the tutor.** `askTutor` and `askCoach` refused while any `in_progress` attempt existed, and `startExam` reused that row after the clock had already run out. `closeExpiredExamAttempts` marks those rows `expired` after the same window submit already uses (minutes plus 30 seconds). Rows are not deleted.
3. **Factory `README.md` could not be saved.** `safePath` rejected capital letters. Templates insert `README.md` on create. Save now accepts capitals and still rejects `..` and absolute paths.

## Not claimed

Browser login, logout, and reload were not executed. The isolation script used synthetic ids on a fresh in-memory database, not the production database. Production DNS, SSL, and deployment ids were not inspected beyond the public homepage loading. No payment, refund, or revenue figure was produced.
