# Database schema

Migrations:

- `migrations/0001_auth.sql` — Better Auth identity. Do not edit.
- `migrations/0002_academy.sql` — academy tables.

`user_id` columns are text and match the auth user id. Application queries use parameterized SQL. There is no cross-statement transaction on the pooled production database, so related writes are ordered and audited rather than wrapped in a multi-query transaction.

## Identity (0001)

`user`, `session`, `account`, `verification`.

## Academy (0002)

| Table | Role |
|---|---|
| `user_profiles` | Display name, role, plan, XP, streak, notification flags, org |
| `organizations`, `organization_members` | Enterprise workspace |
| `plans` | Free, Pro, Professional, Enterprise labels |
| `schools`, `courses`, `lessons`, `lesson_questions` | Curriculum. Answer index stays server-side |
| `exams`, `exam_questions`, `exam_attempts` | Timed exams, five submitted attempts |
| `enrollments`, `lesson_progress` | Progress. A lesson completes once, with XP once |
| `prompt_templates`, `template_ratings`, `saved_prompts`, `prompt_versions` | Lab library and private versions |
| `challenges`, `challenge_submissions` | Practicals and auto/review status |
| `achievements`, `user_achievements` | Server-awarded badges |
| `certificates`, `certificate_events` | Issue, pending review, revoke |
| `provider_models`, `provider_health` | Registry and health, without copied volatile specs |
| `content_updates`, `editorial_notes` | Discover / review / publish |
| `community_posts`, `post_reports`, `user_blocks` | Community moderation |
| `notifications` | In-app notices, gated by profile preferences |
| `audit_logs` | Staff and learning events |
| `ai_usage_logs`, `tutor_sessions`, `lab_runs` | AI usage, no prompts stored in the browser |
| `background_jobs` | Placeholder for failed-job counts. No worker in this release |

Unique indexes `lesson_q_unique` and `exam_q_unique` make curriculum seeding idempotent.

## Deletion

Course deletion cascades to lessons and exam rows. Organization deletion cascades to members. Profile rows are keyed by the auth user id. Account deletion through the auth provider is the identity boundary; the academy does not yet ship a self-serve export/delete workflow (see IMPLEMENTATION_STATUS).

## Seeding

`ensureSeeded()` inserts schools, courses, lessons, questions, exams, plans, templates, challenges, achievements, model rows, and editorial notes when the school table is empty. Seed text is original.
