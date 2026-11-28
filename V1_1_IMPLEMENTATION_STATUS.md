# V1.1 implementation status

Date: 2026-11-28. This extends the existing academy. It does not replace accounts, courses, exams, or certificates.

| Requirement | Status | Source | Notes |
|---|---|---|---|
| Public profile and privacy | IMPLEMENTED | `migrations/0004_v11.sql`, `src/lib/academy/v11.server.ts`, `src/pages/v11.tsx`, `src/routes/profile.$username.tsx` | Username, bio, country, specialization, https avatar URL, visibility, and show flags. Read back on `/profile/{username}` |
| Activity feed | IMPLEMENTED | `student_activity_events`, community page | Like, congratulate, comment, report, and copy-profile are wired. Private profiles are not published |
| Leaderboard day/week/month/all and schools | IMPLEMENTED | `leaderboard()` | UTC windows. All-time global uses the profile balance. School boards sum the ledger |
| Rank movement | NOT IMPLEMENTED | — | No prior snapshot is stored. The UI says so |
| Live push | NOT IMPLEMENTED | — | Refresh loads the database. No WebSocket or SSE |
| XP ledger | IMPLEMENTED | `src/lib/academy/xp.server.ts` | Idempotency keys. Profile balance updates only when a new row is inserted |
| Learning streak | IMPLEMENTED | `student_social_settings` | Qualifying UTC days only. Visit streak stays separate |
| Snippet library | IMPLEMENTED | `code_snippets` | Owner-only read, update, duplicate, delete, version row, search |
| Code execution | BLOCKED | `code_execution_jobs` | Status `blocked`, detail `worker_not_configured`. No `eval` |
| Monaco editor | IMPLEMENTED | `src/components/code-editor.tsx` | Python, JavaScript, and prompt highlighting. If the highlighter fails, a plain editor remains. Code is still not executed |
| Side-by-side studio | IMPLEMENTED | `src/pages/studio-workspace.tsx`, `migrations/0006_studio.sql` | Up to four panels. A live answer is only xAI `grok-4.5`. Other providers return `not_configured`. Simulated panels are labeled and are not counted as a multi-model comparison |
| Manual comparison scores | IMPLEMENTED | `comparison_panels` | Student scores 1–5. Stored on the panel the student owns |
| Automated comparison comment | IMPLEMENTED | `reviewComparison` | Optional grok-4.5 comment. Labeled as not a grade. Simulated text is not sent |
| AI playground | IMPLEMENTED | `ai_playground_results` | Simulated mode is labeled and does not call a provider. Live mode is xAI `grok-4.5` only |
| Other providers | NOT CONFIGURED | playground | The server stores the refusal. It does not invent a reply |
| Prompt battle | IMPLEMENTED | `prompt_battle_submissions` | Structural checklist, status `needs_review`. XP only after staff approval |
| Blind peer review and model grading | NOT IMPLEMENTED | — | Subjective model scores are not presented as truth |
| Admin XP policy and adjustments | IMPLEMENTED | `/admin/xp` | Future awards use the new amounts. Past rows are not rewritten |
| Streak reminder notifications | NOT IMPLEMENTED | — | The calendar is visible on the profile. No push reminder |

Browser evidence from this session is in `V1_1_TEST_REPORT.md` and `V1_1_PRODUCTION_ACCEPTANCE.md`.
