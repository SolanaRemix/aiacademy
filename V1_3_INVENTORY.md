# V1.3 inventory

V1.3 is additive. The V1.0 academy, V1.1 XP and sandbox, and V1.2 agent school stay in place.

| Existing system | What V1.3 did |
|---|---|
| Auth, profiles, courses, exams, certificates | Untouched. |
| XP, leaderboard, social, prompt battle | Untouched. |
| Practice sandbox | Still does not execute student code. |
| Comparison studio | Still only grok-4.5 live. Other providers stay not configured. |
| Linear multi-agent runner (`workflows`, `workflow_nodes`, `workflow_runs`) | Untouched. Visual graphs are a second store. |
| Agent builder, knowledge keyword retrieval, fine-tune notes | Reused. Visual knowledge nodes call the same owned-collection keyword ranker. |
| `callGrok` | Exported and reused. Still grok-4.5, daily cap 8, no substitute answers. |

New surfaces:

- `/academy/ai-agents/visual` — canvas on a wide screen, guided list on a phone.
- `/academy/ai-agents/marketplace` — free official templates and the review queue.
- `migrations/0008_v13.sql` plus the same tables created on the already-running database the first time a visual call runs.
