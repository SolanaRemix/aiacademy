# Production acceptance report

Date: 2026-11-28. Phase 1 UI pass included. This report does not claim every gate in the original brief.

## Phase 1 verification

| Check | Result |
|---|---|
| Typecheck | Pass |
| Rules tests | 9 passed, including skill recommendation and prompt-structure scoring |
| Sign-up | Email account created and the home desk greeted that display name |
| Skill assessment | Saved, then read back on My Learning and on the Career Passport after a fresh page load. Recommendation was `prompt-engineering` for a student who uses chat and can explain limits |
| Prompt Battle Arena | Present. Score is a structural checklist, not a model winner |
| Widths 375, 390, 430, 768, 1280 | No horizontal overflow |
| Built output smoke | Desktop and mobile 200, no console errors, no horizontal overflow |

The production desktop text sample was shorter than mobile because the catalog finishes loading after first paint. The built screenshots show the home desk, not a blank page.

## Build

`npm run build` exited 0. Typecheck exited 0. `@tanstack/react-start` is 1.168.60.

`db:migrate` skipped because `DATABASE_URL` was unset in this environment. The embedded database applies the same SQL files on startup.

## Render

Built output was served and smoked on desktop (1280×800) and mobile (390×844).

| Viewport | HTTP | Console errors | Horizontal overflow | Visible text |
|---|---|---|---|---|
| Desktop | 200 | none | no | Home, schools, sign-in, tagline |
| Mobile | 390×844 | none | no | Bottom nav, hero, sign-in |

Text length differed from the earlier dev capture (more of the catalog was in the document). Screenshots show the same university home, not a blank page and not a broken layout.

The embedded database’s wasm and data files are not copied into the server bundle by the framework. Serving the build without `DATABASE_URL` needed those files placed beside the bundled module before the process would stay up. Production hosting is expected to set `DATABASE_URL` and use Postgres instead. That packaging gap is a preview-only blocker, not a second database.

## Twelve-gate chain

| Gate | Foundations catalog | Lesson check, exam, certificate, tutor, payment |
|---|---|---|
| UI | Home and course pages render | Pages exist |
| Client handler | Links navigate | Forms call server functions |
| API | Server functions | Same |
| Auth and RBAC | Public catalog needs no session | Mutations require a session. Rules unit-tested |
| Tenant isolation | No org data on the public catalog | Org create checks the enterprise plan |
| Service logic | Seeded curriculum | Implemented in `ops.server.ts` |
| Database | Queries ran (page listed 14 schools) | Not exercised by a scripted user this session |
| Provider | Not required for the catalog | Tutor/lab call xAI or return a real error. Not round-tripped here |
| Read-back | Schools visible | Not scripted |
| Audit | Not required for a public read | Writes are coded for exams, certs, role changes |
| Automated tests | Render smoke | Rules unit tests only |
| Failure handling | Empty states exist | Payment returns `payment_not_configured`. Missing AI key returns an error, not a fake answer |

## Explicit non-claims

- Not an accredited university.
- Certificates are academy records.
- Payments, email verification, email reset, Redis workers, and non-xAI providers are not live.
- No universal model ranking and no stored prices or context windows.
- The share image is the platform placeholder. Custom card generation hit a spending limit.

## V1.1

The V1.1 pass is recorded in [V1_1_PRODUCTION_ACCEPTANCE.md](V1_1_PRODUCTION_ACCEPTANCE.md). It does not replace the limits above. Code execution, push rankings, Monaco, and non-xAI providers remain blocked.
