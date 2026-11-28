# V1.1 API

The academy uses TanStack server functions, not a separate REST router. Each function checks the session on the server. The browser does not send a user id for authorization.

| Function | Auth | Behavior |
|---|---|---|
| `getMySocial` / `saveSocialProfile` | signed in | Read and update the caller’s social row |
| `getPublicProfile` | optional | Public fields only. Private and blocked profiles are reduced |
| `getLeaderboard` | optional | Period, school, page, search |
| `getActivity` / `reactActivity` / `commentActivity` / `reportActivityEvent` | mixed | Feed is public. Writes require sign-in. Comments are capped at 12 per hour |
| `reportStudent` | signed in | Profile report |
| `getSandbox` / `saveCodeSnippet` / `openSnippet` / `removeSnippet` / `copySnippet` | signed in, owner | Snippets |
| `runSandbox` / `haltSandbox` | signed in | Records a blocked job. Stop reports that no worker is running |
| `runPlayground` | signed in | `simulated` never calls a provider. `live` calls xAI only for `grok-4.5` |
| `getBattle` / `sendBattle` | signed in | Stores a submission. Does not award XP |
| `getGamificationAdmin` / `saveXpPolicy` / `grantXp` / `hideActivityEvent` / `decideBattle` | staff | Policy, adjustments, moderation, battle approval |

Existing lesson, exam, challenge, and certificate functions now call `awardXp` instead of adding XP in the handler.
