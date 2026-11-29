# V1.6.1 changelog

Release: V1.6.1 production stabilization. Branch: `release/v1.6.1-production-stabilization`. Base: `main` at `7d6eda6`.

No new application. No new repository. No schema migration. No production deploy.

## Repairs

- Student certificate requests can no longer change a `revoked` (or any non-issued, non-pending) certificate back to issued. Issued and pending rows stay as stored.
- Exam attempts still `in_progress` after the exam minutes plus 30 seconds are marked `expired`. The tutor and coach pause only while an attempt is actually inside the window. Expired rows remain on the account. Starting the exam again does not reuse the closed attempt.

## Verification added

- `examWindowClosed` and `certificateStudentAction` unit tests in `src/lib/academy/rules.test.ts`.

## Documentation

- `docs/V1_6_1_AUDIT.md`
- `docs/V1_6_1_EVIDENCE.md`
- `docs/V1_6_1_TEST_REPORT.md`
- `docs/V1_6_1_BLOCKERS.md`
- this file

## Classification

**PARTIALLY VERIFIED**

The two repaired rules passed unit tests. Typecheck and the production build passed. The academy unit suite (108) passed. A single xAI `grok-4.5` completion returned HTTP 200 without echoing the key. Responsive emulation of five routes at four widths showed no horizontal overflow.

Not verified: signed-in persistence, cross-user isolation in a running session, Stripe, production database backup, and deployment of this branch. `npm test` still exits 1 because five scaffold checks expect auth off and an empty `migrations/` directory. Those checks were not changed.

Do not treat this classification as production-verified.
