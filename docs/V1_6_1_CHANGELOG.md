# V1.6.1 changelog

Release: V1.6.1 production stabilization. Branch: `release/v1.6.1-production-stabilization`. Base: `main` at `7d6eda6`.

No new application. No new repository. No schema migration. No production deploy.

## Repairs

- Student certificate requests can no longer change a `revoked` (or any non-issued, non-pending) certificate back to issued. Issued and pending rows stay as stored.
- Exam attempts still `in_progress` after the exam minutes plus 30 seconds are marked `expired`. The tutor and coach pause only while an attempt is actually inside the window. Expired rows remain on the account. Starting the exam again does not reuse the closed attempt.

- Factory source paths may include capitals, so `README.md` from the existing templates can be saved. `..` and absolute paths stay rejected.

## Verification added

- `examWindowClosed` and `certificateStudentAction` unit tests in `src/lib/academy/rules.test.ts`.
- `scripts/v161-isolation.mjs` runs the real server functions against an in-memory database with two synthetic students. 23 checks passed. It is not part of `npm test`.


## Documentation

- `docs/V1_6_1_AUDIT.md`
- `docs/V1_6_1_EVIDENCE.md`
- `docs/V1_6_1_TEST_REPORT.md`
- `docs/V1_6_1_BLOCKERS.md`
- this file

## Classification

**PARTIALLY VERIFIED**

The two repaired rules passed unit tests. The isolated database script passed 23 server-function checks, including factory ownership, private portfolio, a non-professional quiz result, a revoked certificate that stayed revoked, and an expired exam that released the next attempt. Typecheck and the production build passed on the earlier commit. A single xAI `grok-4.5` completion returned HTTP 200 without echoing the key. Responsive emulation of five routes at four widths showed no horizontal overflow.

Not verified in a browser session: login, logout, and reload. Not verified against the production database: the same isolation checks. Stripe, production backup, and deployment of this branch were not run. `npm test` still exits 1 because five scaffold checks expect auth off and an empty `migrations/` directory. Those checks were not changed.

Do not treat this classification as production-verified.
