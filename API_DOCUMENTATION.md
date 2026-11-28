# API documentation

The academy does not expose a public REST surface for student data. The browser calls TanStack server functions in `src/lib/academy/fns.ts`. Identity uses the Better Auth handler at `/api/auth/*`.

Dates below are the implementation review date: 2026-11-28.

## Public (no session)

| Function | Purpose |
|---|---|
| `getHome` | Schools, course counts, published notes |
| `getCatalog` | Schools and courses |
| `getSchool` | One school and its courses |
| `getCourse` | Course outline. Lesson bodies for locked tiers are withheld |
| `getModels` | Registry rows. Volatile specs are “not stored” |
| `getNews` | Editorial notes, published updates, provider health |
| `lookupCertificate` | Public verify by certificate number |
| `getPlans` | Plan names and the honest price label |

## Signed-in learning

| Function | Purpose |
|---|---|
| `openSession` | Creates the profile on first visit and updates the streak |
| `getLearning` | Enrollments, progress, XP, level, notifications |
| `enrollCourse` | Enrolls if the plan allows the tier |
| `getLesson` | Lesson text and the question without the answer index |
| `submitLessonCheck` | Grades on the server, awards XP once, returns the explanation |
| `getExams` / `openExam` / `finishExam` | List, start (5 attempt cap), submit. Late fails |
| `getLab` / `storePrompt` / `scoreTemplate` / `copyTemplate` / `executePrompt` | Templates, versions, ratings, xAI lab run |
| `tutorAsk` | Grounded tutor. Paused during an exam. Cap 20/day |
| `getStudio` / `getChallenge` / `sendChallenge` / `publishWork` | Practicals. Publish is explicit |
| `getProjects` | The student’s submissions |
| `getAchievements` | Badges actually awarded |
| `getCertificates` / `requestCertificate` / `downloadCertificate` | Eligibility, issue, PDF |
| `getCommunity` / `addPost` / `flagPost` / `blockAuthor` | Posts, reports, blocks |
| `saveProfile` | Name, bio, language, theme, notification flags |
| `readNotification` | Marks one notice read |
| `becomeFounder` | First account only, while no admin exists |
| `checkoutPlan` | Always `payment_not_configured` |
| `foundOrg` | Enterprise plan only |

## Staff

Permission is checked in `ops.server.ts` via `canPerform`. A student calling these functions gets an error.

| Function | Permission | Purpose |
|---|---|---|
| `getAdminHome` | review | Counts: users, activity, enrollments, passes, certificates, AI calls, failed jobs |
| `getAdminUsers` / `saveUserAccess` | admin | Role and plan changes, audited |
| `getAdminCourses` / `getAdminCourse` / `saveCourse` / `saveLesson` | curriculum | Publish flag and lesson text |
| `getReviewQueue` / `decideSubmission` | review | Practical pass or fail |
| `getCertificateAdmin` / `decideCertificate` | review | Issue pending, revoke issued |
| `getUpdates` / `syncSource` / `decideUpdate` | curriculum | Fetch allowlisted docs, approve or reject |
| `pingProvider` | admin | xAI models endpoint, or not-configured for others |
| `getAudit` | admin | Recent audit rows |
| `moderatePost` | moderate | Hide a post |

## Failure behavior

Functions return `{ ok: false, error }` for expected refusals (plan, attempt limit, missing key, payment). Unexpected permission failures throw. The UI shows the error string. No path fabricates a provider completion.

## Certificate verify

`/verify/$number` calls `lookupCertificate`. A missing number is not found. `issued` is authentic and current. `revoked` is authentic and no longer valid. `pending_review` is not a credential yet.
