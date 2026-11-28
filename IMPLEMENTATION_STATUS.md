# Implementation status

Ledger date: 2026-11-28. Status values: NOT_STARTED, IN_PROGRESS, IMPLEMENTED, VERIFIED, BLOCKED.

This is not 100% complete. Gates that were not executed are not marked VERIFIED.

| Requirement | Status | Where | Evidence | Dependency |
|---|---|---|---|---|
| Responsive shell, dark/light, mobile nav | IMPLEMENTED | `src/components/shell.tsx`, `src/styles.css` | Dev smoke screenshots showed home content on desktop and mobile | Visual pass of every route not repeated this session |
| Accounts: email/password, Google, X | VERIFIED for email sign-up | `src/routes/login.tsx`, Better Auth | Browser sign-up on 2026-11-28 reached a signed-in home. Google/X depend on host credentials | Host OAuth credentials for Google/X |
| Email verification and reset mail | BLOCKED | Auth tables exist | No mail provider. Do not claim messages send | Email provider |
| Profiles, streaks, notification prefs | IMPLEMENTED | `user_profiles`, `saveProfile` | Rules test covers streak math | Signed-in UI not re-executed |
| 14 schools, 49 lessons, exams | VERIFIED | `curriculum.ts` | Import count 14/14/49/46 on 2026-11-28 | — |
| Enrollment and lesson checks | VERIFIED for the first Foundations lesson | `ops.server.ts` | Signed-in browser: enroll path then a correct check returned the explanation and marked the lesson complete | Exam, certificate, and tutor still not scripted end to end |
| Prompt lab, versions, ratings | IMPLEMENTED | lab page, `saved_prompts` | Templates seeded. Live model run depends on xAI | `XAI_API_KEY`, daily cap 12 |
| Practice studio | IMPLEMENTED | `CHALLENGES`, `checkSubmission` | Unit test rejects thin submissions | Not a human originality grade |
| Tutor | IMPLEMENTED | `askTutor` | Real xAI call or a clear unavailable/error. Paused during exams. Cap 20/day | Key and quota. Not round-tripped this session |
| Model registry without invented specs | IMPLEMENTED | `catalog-extra.ts` | Rows store links and “not stored” for price and context | Human review to publish numbers |
| Update engine | IMPLEMENTED | `syncSource` | Admin fetch of an allowlist, no redirect follow, no course rewrite | Not a cron worker |
| Exams, 5 attempts, late fail | IMPLEMENTED | `submitExam` | Code review. Not browser-automated | — |
| XP, levels, achievements | IMPLEMENTED | `rules.ts`, `giveAchievement` | Level function unit-tested. Awards happen only on the server | — |
| Certificates, PDF, public verify, revoke | IMPLEMENTED | `eligibilityGaps`, `pdf.ts`, `/verify/$number` | Eligibility unit-tested. PDF is basic Helvetica | Master needs staff approval |
| Plans and server entitlements | VERIFIED | `planAllows` | Unit test: unknown plan is false | — |
| Card payments | BLOCKED | `requestCheckout` | Returns `payment_not_configured` | Payment provider, webhooks |
| Organizations | IMPLEMENTED | `createOrg` | Requires enterprise plan, which cannot be purchased in-app | Admin grant |
| Community, report, block, hide | IMPLEMENTED | community ops | Not browser-automated | — |
| Admin RBAC | IMPLEMENTED | `canPerform`, admin routes | Unit test for student vs superadmin. Founder claim not browser-automated | First user must claim |
| Other AI providers | BLOCKED | registry links only | Health ping reports not configured. No fake replies | Official keys and adapters |
| Redis, queues, object storage | NOT_STARTED | `background_jobs` table only | No worker | Host services |
| Self-serve export and account deletion | NOT_STARTED | — | — | Product decision plus auth deletion |
| Encrypted third-party key vault | NOT_STARTED | — | Only injected `XAI_API_KEY` | Credential key |
| Automated auth/payment/e2e suites from the brief | NOT_STARTED | `rules.test.ts` only | See TESTING.md | — |
| Share card image | BLOCKED | favicon exists | Image generation returned a spending-limit error. Default platform card remains | Image quota |
