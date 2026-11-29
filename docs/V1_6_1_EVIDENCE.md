# V1.6.1 evidence

## Fix 1 — students cannot restore a revoked certificate

- Issue: `issueCertificate` updated any existing non-issued row, including `revoked`, back to `issued` or `pending_review` when eligibility still passed.
- Root cause: the early return only handled `issued`. The later `UPDATE` had no status guard.
- Files: `src/lib/academy/rules.ts` (`certificateStudentAction`), `src/lib/academy/ops.server.ts` (`issueCertificate`), `src/lib/academy/rules.test.ts`.
- Database: no schema change. Revoked rows are left as they are. No student records were deleted.
- Behavior: `issued` and `pending_review` stay as stored. `revoked` and any other status return: "An administrator closed this certificate. A student request cannot restore or replace it."
- Test: `node --experimental-strip-types --test src/lib/academy/rules.test.ts` — the new case passed (`revoked` and `rejected` are `blocked`; null is `create`; `issued` and `pending_review` are `keep`).
- Gate: service logic and unit test PASS. Authenticated read-back against a database NOT TESTED.
- Limit: an administrator can still set status through `setCertificateStatus`. That path was not executed here.

## Fix 2 — expired exams release the tutor

- Issue: an `in_progress` attempt with no submit kept the tutor and coach paused, and the next start reused the late attempt.
- Root cause: the pause query did not compare `started_at` with `exams.minutes`. Submit already treated `now - started_at > minutes * 60s + 30s` as late, but nothing closed the row if the student left.
- Files: `examWindowClosed` in `src/lib/academy/rules.ts`; `closeExpiredExamAttempts` in `src/lib/academy/ops.server.ts`, called from `examBoard`, `startExam`, and `askTutor`. `askCoach` in `src/lib/academy/intelligence.server.ts` calls the same closer.
- Database: no migration. Status becomes `expired`, `passed` false, `submitted_at` set, and an `exam.expire` audit row is written. The attempt is not dropped.
- Test: `examWindowClosed` unit case passed (still open at exactly 30 minutes and at 30 minutes + 30 seconds; closed one millisecond later; invalid dates and non-positive minutes do not close).
- Gate: unit test PASS. A live exam row was not inserted, so database read-back is NOT TESTED.
- Limit: a student who is still inside the window, including the 30-second grace, still has the tutor paused. That is the existing exam policy.

## xAI call

One direct POST to `https://api.x.ai/v1/chat/completions` with model `grok-4.5`, `max_tokens` 16, and the user text "Reply with the single word pong." The key was not printed.

| Field | Value |
| --- | --- |
| HTTP | 200 |
| Latency | 917 ms |
| Response contained the key | false |
| Reply character length | 4 |
| Model field | `grok-4.5` |
| Usage returned | prompt_tokens 1250, completion_tokens 1, total_tokens 1273 |
| Cost | not in the response, not calculated |

This call did not go through the signed-in tutor button and did not insert `ai_usage_logs`. The UI → session → adapter → ledger chain is NOT TESTED. OpenAI, Gemini, Anthropic, DeepSeek, and Mistral were not called.

## Catalog and build

- Curriculum import: 17 schools, 32 courses, 85 lessons, 32 exams.
- `npm run typecheck` (`tsc --noEmit`): exit 0.
- `npx eslint` on the four edited academy files: exit 0.
- `npm run build`: exit 0. Client and server bundles completed. Migrate skipped because `DATABASE_URL` is unset.
- Dev server `http://127.0.0.1:8080/` returned 200 during smoke. It was already running; it was not restarted.

## Browser emulation (not a physical device)

`node scripts/browser-smoke.mjs` on the dev server:

- Desktop 1280×800: status 200, title "GODS AI Academy", body text length 627, horizontal overflow false, console errors none. Screenshot `screenshots/app-builder-preview.png`.
- Mobile 390×844: status 200, body text length 401, overflow false, console errors none. Screenshot `screenshots/app-builder-preview-mobile.png`.
- Both frames show the signed-out home: "Learn AI. Master AI. Build the future." and the sign-in control. No overlapping header was visible on those two shots.

A second Playwright pass (headless Chromium) loaded `/`, `/learn`, `/academy/saas-factory`, `/profile`, and `/certificates` at 390×844, 412×915, 768×1024, and 1440×900. Every combination returned HTTP 200, `scrollWidth` equaled the viewport width, and `overflow` was false. Page errors were empty. `/learn`, `/profile`, and `/certificates` rendered the sign-in gate because no student session was present. `/academy/saas-factory` rendered "School Factory" / "AI SaaS & Digital Entrepreneurs" while signed out.

Brand note from the smoke script: no custom `public/og.jpg`. Not changed in this release.

## Production homepage

A fetch of `https://aiacademy.grok.me` showed the academy title and the line "Enterprise AI university · V1". No deployment id, build log, DNS record, or SSL certificate was inspected. This branch was not published.

## Isolated database execution

Command: `node scripts/v161-isolation.mjs`

Vite loaded the real server modules in middleware mode. The database was a fresh in-memory PGLite. `DATABASE_URL` was not set. No production rows were read or written. Accounts were synthetic ids `v161-student-a` and `v161-student-b`. Exit code 0. 23 checks passed.

| Check | Result |
| --- | --- |
| Factory create, save `README.md`, owner read-back | PASS. Body read back as stored. |
| Other student read, export, write, isolation probe | PASS. Read returned null. Export and write refused. Probe `visible: false`. Owner file unchanged. |
| Portfolio create, reload, privacy | PASS. Private entry reloaded. Public page returned 0 entries. Public without confirmation refused. The other student could not edit the id. Their passport listed 0 entries. Self-verified status refused. |
| Career save and reload | PASS. Role `ai-engineer`. Readiness 0 percent with no course evidence. |
| Skill check | PASS. Score 75, passed, not a duplicate. AI literacy level 3 Intermediate, assessed true, verified false. |
| Revoked certificate | PASS. `issueCertificate` returned the administrator-closed error. Row stayed `revoked` with the same number. |
| Exam tutor | PASS. Open attempt paused the tutor before any provider call. After `started_at` was moved back 3 hours, the old row became `expired` and a new attempt id was issued. |

## Fix 3 — factory files with capitals could not be saved

- Issue: `safePath` allowed only lowercase. Every template, including the checked chat starter, writes `README.md`. Create stored it. Save refused it with "That path is not allowed."
- Root cause: `PATH_OK` was `^[a-z0-9]...`.
- Files: `src/lib/academy/saas.ts`, `src/lib/academy/saas.test.ts`.
- Database: none. `..` and absolute paths stay rejected.
- Test: `safePath("README.md")` is true and `safePath("/etc/passwd")` is false. The isolation script then saved and read back `README.md`.

