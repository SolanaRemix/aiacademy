# V1.1 database changes

Applied from `migrations/0004_v11.sql` and `migrations/0005_v11b.sql`. Auth SQL is untouched. Existing profile, course, exam, and certificate tables are unchanged except that XP increments now also insert ledger rows.

| Table | Role |
|---|---|
| `student_social_settings` | Username, privacy flags, learning streak |
| `xp_transactions` | Immutable ledger. `idempotency_key` is unique. `verification` is `verified` or `admin_adjustment` |
| `xp_policy` | Administrator-editable amounts. Seeded from the defaults. Conflict does not overwrite a later edit |
| `student_activity_events` | Public milestones. `hidden` removes a row from the feed |
| `activity_reactions` | Like and congratulate. Primary key stops duplicates |
| `activity_comments` | Comments. `hidden` supported |
| `activity_reports` | One report per user per event |
| `profile_reports` | One report per user per profile |
| `code_snippets` / `code_snippet_versions` | Private source by default. No public URL |
| `code_execution_jobs` | Refusal records, including the submitted source for the owner |
| `ai_playground_results` | Provider, model, simulated flag, latency, tokens when supplied |
| `comparison_sessions` | One saved prompt, the system instruction, and the verdict sentence |
| `comparison_panels` | Per-panel provider, model, mode, status, output or error, measured latency, tokens, and the student’s manual scores |
| `prompt_battle_submissions` | Prompt, rubric version, structural points, review status |

Not created, because they would imply infrastructure that does not exist: `leaderboard_entries` cache, execution worker health, and a separate XP balance table. The profile `xp` column remains the lifetime balance. Period totals are sums of `xp_transactions`.

The embedded database applies these files when the server process starts. A hosted database applies them on build via the existing migrator.
