# V1.6 architecture

One account. Skill state is computed when the passport is opened. It is not a second progress table that can drift from lessons.

Stored additions:

- `skill_quiz_attempts` — the answers you submitted and the server score.
- `career_profiles` — the role and notes you typed.
- `portfolio_entries` — titles and visibility. Not source files.

Rules live in `src/lib/academy/intelligence.ts`. Reads and writes live in `intelligence.server.ts`. The profile route renders them. Settings renders the connection list. Admin reads row counts.

The tutor uses the same xAI chat path and the same daily tutor cap. It does not run on page load.

Factory, agents, models, and the lab stay on their existing routes. The passport links to them.
