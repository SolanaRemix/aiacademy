# V1.1 test report

Date: 2026-11-28.

## Unit

`node --experimental-strip-types --test src/lib/academy/rules.test.ts`

12 passed, 0 failed. New cases cover UTC periods, tie-break by id, username shape, the single knowledge-check award, and the rule that one live model is not a multi-model comparison.

`npx tsc --noEmit` passed after the V1.1 files were added.

## Browser, one new account

Account `v11.qa@example.com` on the embedded database after the V1.1 SQL loaded.

| Check | Result |
|---|---|
| Profile form | Username `quinnv11fzvv` read back. Bio and specialization saved. Public page showed them |
| Knowledge check | First foundations lesson marked correct. Ledger showed `knowledge_check` 30 and badge 10. A second submit did not add another row |
| Learning day | Calendar showed 2026-11-28 · 30 |
| Week board | Rank 1, 40 XP, with the UTC week label and the no-movement note |
| All-time | Profile balance, labeled as including pre-ledger XP |
| Foundations school | 30 XP. The badge has no school, so it was not added to the school sum |
| Opt out | Unchecking leaderboard participation removed the student. It was turned back on |
| Activity | Community feed showed the lesson title |
| Sandbox | Python starter saved as snippet 1. Run stored a blocked job: `worker_not_configured`. Console said time was not measured |
| Simulated playground | Result began with `SIMULATED — this is not a provider response` |

## Studio addendum

Signed-in session on the prompt and code studio.

| Check | Result |
|---|---|
| Monaco Python | Editor mounted with language `python` and the starter function |
| Monaco JavaScript | Editor language `javascript` |
| Live panel | xAI `grok-4.5` status `live_ok`, latency 2601 ms, tokens 1289/8. Cost left unstored |
| Second provider | OpenAI panel status `not_configured`. No reply text was invented |
| Verdict | “Not a multi-model comparison. Fewer than two different live models returned a response.” |
| History | That session was listed with `live_ok` and `not_configured` |
| Code run | JavaScript job stored as `blocked` / `worker_not_configured` |
| Console | No application error while the editor loaded |

## Not run

- Python or JavaScript execution, timeouts, and resource limits. There is no worker to test.
- Live xAI playground call in the first pass. The studio addendum later received one real `grok-4.5` response and recorded its latency and tokens.
- Four live models at once. Only one provider is configured, so that comparison cannot succeed.
- Instructor battle approval and the 40 XP award. The review action is in `/admin/xp` and was not clicked.
- Like and comment clicks. The controls render on the feed.
- A second student’s cross-access script. Snippet queries are owner-scoped in SQL. A second browser session was not opened.
- WebSocket reconnect. No socket exists.
