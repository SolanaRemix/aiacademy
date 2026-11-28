# Implementation ledger

Date: 2026-11-28. Status words mean what was observed, not what the original brief hoped for.

A requirement is **VERIFIED** only when a test, a saved record, or a live page proved it. **BLOCKED** means the product refuses to fake a missing provider. **NOT IMPLEMENTED** means the behavior is absent.

## Critical path verified in this pass

One student completed AI Foundations for real:

- Enrolled in `ai-foundations`.
- All six lesson checks returned “Correct. Lesson marked complete.”
- The limits brief under 280 characters was rejected (`needs_review`, 273 characters). A longer brief returned `auto_pass`.
- The examination returned Passed.
- Certificate `GAA-2026-8A10CE87` was issued to Quinn Adeyemi.
- `/verify/GAA-2026-8A10CE87` says Authentic and states it is not an accredited degree.
- `/verify/GAA-2026-NOPEXXXX` says no certificate matches.
- A second account, Rin Okonkwo, has no enrollments and does not see that certificate number on their own certificates page. The public verify page still shows it.
- A student opening Administration sees a permission error.
- The tutor on the first Foundations lesson called xAI, showed the grounding banner, and answered from the lesson. It did not invent a substitute when it had a real reply.

School, exam, and studio detail pages were broken: the list route swallowed the detail route, so `/studio/limits-brief`, `/exams/ai-foundations`, and `/universities/foundations` rendered the list. They are layouts with an outlet now. Detail pages render the practical, the paper, and the school.

`npx tsc --noEmit` passed. Academy rule tests: 9 passed.

## Ledger

| Requirement | Status | Evidence |
|---|---|---|
| Accounts: email, Google, X | VERIFIED for email sign-up and sign-in. Google and X buttons are present | Two email accounts created in this pass |
| Email verification and password-reset mail | BLOCKED | No mail provider. Password change exists only while signed in |
| Student profile, XP, streak, level | VERIFIED | Home desk and passport read saved rows |
| Course enrollment | VERIFIED | Foundations enrollment persisted and the course page said Enrolled |
| Lesson completion | VERIFIED | Six server-graded checks |
| Examinations, attempt limit, server timer | VERIFIED for a passing submit. Late-fail and the fifth-attempt cap were not re-run in the browser | Code enforces five submits and a server clock |
| Practical submissions | VERIFIED | Short brief rejected, sufficient brief auto-passed |
| Certificate eligibility and issue | VERIFIED | Foundations issued only after lessons, practical, and exam |
| Master certificate approval | NOT RE-VERIFIED in the browser | Code keeps it `pending_review` until an administrator decides |
| Public verification and PDF | VERIFIED for the public page. PDF download control is present; the file bytes were not opened | Download is offered only for issued certificates |
| Plan entitlements | VERIFIED in rules tests. Browser showed pro and professional practicals as Plan locked for a free student | Checkout cannot raise a plan |
| Card checkout | BLOCKED | `payment_not_configured`. No card field |
| Organization / enterprise workspace | NOT IMPLEMENTED as a paid tenant | Creating an org requires the enterprise plan, which cannot be purchased |
| Roles and admin | VERIFIED that a student is refused. Founder claim and admin editing were not re-run after an administrator existed | First account can still claim founder when none exists |
| Tenant isolation | VERIFIED | Second student does not see the first student’s certificate on their account |
| Tutor | VERIFIED | Live `grok-4.5` reply with grounding. Paused during an open exam in code; not re-tested while an attempt was open |
| Prompt lab run | NOT RE-RUN this pass | Same xAI call, daily cap 12, failure returned as an error |
| Other model providers | BLOCKED | Registry is source links. The lab will not call or simulate them |
| Model prices and context windows | NOT IMPLEMENTED on purpose | Stored as “not stored” |
| Skill assessment | VERIFIED earlier this phase | Saved and read back |
| Prompt Battle Arena | VERIFIED as a structural checklist | Not a model quality score |
| Knowledge radar | VERIFIED as editorial notes | A fetched source stays unpublished until a person approves it |
| Community, report, block | NOT RE-VERIFIED this pass | Present and wired to the database |
| Redis, queues, cron workers | NOT IMPLEMENTED | Update sync is an admin action, not a background worker |
| iPhone, 390, 430, tablet, desktop layout | VERIFIED for overflow on the home and lab earlier this phase | Detail pages now render; exam rows wrap instead of one overflowing line |
| Share card | NOT IMPLEMENTED | Default card. Image generation was out of credits |

## Not production-ready

Payments, email delivery, enterprise billing, background workers, and live calls to providers other than xAI are not done. The academy is a working school for the free Foundations path, not a finished commercial university.
