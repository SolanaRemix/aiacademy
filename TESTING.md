# Testing

Last verification date: 2026-11-28.

## Executed

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass, no errors |
| `node --experimental-strip-types --test src/lib/academy/rules.test.ts` | 7 passed, 0 failed |
| Curriculum import | 14 schools, 14 courses, 49 lessons, 46 exam questions |
| `npm run build` | Exit 0. Dependency “use client” warnings only |
| Dev browser smoke of `/` (earlier in this build) | Desktop and mobile rendered. Console clean. No horizontal overflow. Foundations lesson text was present in the live page |
| Production browser smoke | Desktop and mobile 200, no console errors, no horizontal overflow. See PRODUCTION_ACCEPTANCE_REPORT.md |
| Email sign-up and first lesson | Sign-up created a session. The home page showed the display name. The Foundations lesson “What artificial intelligence is” returned “Correct. Lesson marked complete.” |

Rules covered by the unit file:

- Grading and pass thresholds
- Unknown plans do not grant access
- XP levels
- UTC streak reset
- Certificate gaps
- Thin practical submissions rejected
- Students have no staff powers; superadmin does

## Not executed — do not mark them passed

- Email verification and password-reset delivery
- Full exam submit, certificate issue, tutor call, and founder claim in a browser
- Payment webhooks (there is no provider)
- Cross-tenant tests beyond the org membership table
- Provider calls other than the xAI adapter’s failure and success branches in code review
- Load tests
- A live xAI tutor round-trip in this session (the image/credit endpoint returned a spending-limit error; chat was not re-proven here)

## How to re-run the rules

`node --experimental-strip-types --test src/lib/academy/rules.test.ts`

Answer keys are not fixtures in the client. A UI test that “passes” by reading the answer index from the page would be a product bug.
