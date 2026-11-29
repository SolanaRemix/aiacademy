# V1.6.1 test report

Commands were run in the workspace on branch `release/v1.6.1-production-stabilization` after the two repairs. Counts below are the runner summaries, not estimates.

## Academy and platform unit tests (the script's second half)

Command:

`node --experimental-strip-types --test src/lib/app-data/app-data.test.ts src/lib/app-data/readiness-schedule.test.ts src/lib/auth/gate-identity.test.ts src/lib/auth/sign-in-gate.test.ts src/lib/preview-path-prefix.test.ts src/lib/academy/rules.test.ts src/lib/academy/engineering.test.ts src/lib/academy/visual.test.ts src/lib/academy/production.test.ts src/lib/academy/models.test.ts src/lib/academy/saas.test.ts src/lib/academy/intelligence.test.ts`

- Exit code: 0
- Tests: 108
- Pass: 108
- Fail: 0
- Skipped: 0
- Suites: 33

Included: skill levels (completion is not Professional), portfolio self-verify refusal, SaaS quota and fake-deploy refusal, certificate eligibility, gate token rejection, QuickJS sandbox, agent workflow budget.

New cases in `rules.test.ts`: exam window grace; revoked certificate student action.

## Full `npm test`

Command: `npm test`

The script is `node --test 'scripts/**/*.test.mjs' &&` the command above. It stopped in the first half.

- Exit code: 1
- Tests run in that half: 197
- Pass: 192
- Fail: 5
- Skipped: 0

Failures, all pre-existing scaffold expectations, not edited by this release:

| Test | File | Result |
| --- | --- | --- |
| the auth schema ships outside the globbed directory | `scripts/migration-plan.test.mjs` | Expected `pendingMigrations` of `migrations/` to be `[]`. Actual list is `0001_auth.sql` through `0012_v16.sql`. The academy migrations live in that folder on purpose. |
| the template ships auth off | `scripts/with-app-env.test.mjs` | Expected `readAppEnv` to be `{ VITE_AUTH_ENABLED: "false" }`. Actual `{}`. This app uses accounts. |
| the wrapped command runs with the app env applied | same | Expected stdout `false`. Actual `undefined`. |
| the CLI still runs when invoked through a symlinked path | same | Expected stdout `false`. Actual `undefined`. |

Those tests were not weakened or deleted. The academy half was run on its own and passed, because `npm test` never reached it.

## Other commands

| Command | Exit | Notes |
| --- | --- | --- |
| `npm run typecheck` | 0 | `tsc --noEmit` |
| `npx eslint` on the four edited files | 0 | Not a full-repo lint. |
| `npm run build` | 0 | Vite production build succeeded. `db:migrate` skipped: no `DATABASE_URL`. |
| `node scripts/browser-smoke.mjs` | 0 | Dev home, two viewports, no console errors, no horizontal overflow. Brand note only. |
| Playwright viewport pass | 0 | 20 page loads, all overflow false. See evidence doc. |
| xAI POST `grok-4.5` | HTTP 200 | Direct call. Not the tutor ledger. Usage as returned: 1250 / 1 / 1273. |

## Isolated persistence and isolation

Command: `node scripts/v161-isolation.mjs`

- Exit code: 0
- Checks: 23
- Pass: 23
- Fail: 0

Real `createProject`, `saveFile`, `readProject`, `exportProject`, `isolationProbe`, `savePortfolio`, `passportDesk`, `publicPortfolio`, `saveCareer`, `submitSkillCheck`, `issueCertificate`, `startExam`, and `askTutor` ran on a fresh PGLite instance. Not a browser session and not the production database. The tutor pause returned before a provider call.

Command: `node --experimental-strip-types --test src/lib/academy/saas.test.ts`

- Exit code: 0
- Tests: 5
- Pass: 5
- Fail: 0

Includes `README.md` allowed and `/etc/passwd` refused.

## Not run

- Signed-in login, logout, reload, and session expiry in the browser.
- The same cross-user checks against the production database.
- Stripe checkout, webhook signature, entitlement, refund.
- Database migration applied to Neon or to a production backup.
- Each of the 8 agent configs and 12 visual graphs executed.
- `npm run lint` on the whole repository.
- Physical devices. The viewport pass was headless Chromium.
