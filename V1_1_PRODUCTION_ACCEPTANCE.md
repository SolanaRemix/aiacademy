# V1.1 production acceptance

Date: 2026-11-28. Honest result: the social, ledger, and ranking workflows that were clicked are working. Code execution is a recorded blocker, not a pass.

| Gate | Result | Evidence |
|---|---|---|
| A. Social profile | PASS | Save, then public `/profile/quinnv11fzvv` showed the bio, specialization, 40 XP, and 1-day learning streak |
| B. XP | PASS | Server check wrote one `knowledge_check` of 30 and one badge of 10. Repeat submit did not add XP |
| C. Leaderboard | PASS with limits | Week, all-time, and Foundations filters matched the ledger. No live push. No movement |
| D. Streak | PASS | Qualifying day 2026-11-28 stored. Visit streak stayed labeled separately |
| E. Code execution | BLOCKED | Job status `blocked`. No output and no invented timing |
| F. Snippets | PASS | Save returned snippet 1 and the history list showed the blocked run |
| G. AI testing | PARTIAL | Simulated mode labeled and stored. Live grok-4.5 was not called in this pass. Other providers return not configured |
| H. Feed | PASS | The lesson appeared on the community activity list for a public profile |
| I. Prompt battle | PARTIAL | The arena explains that structural points are not a grade. Approval XP was not exercised in the browser |
| J. Security | PARTIAL | No eval path. Owner checks on snippets. Opt-out hid the student. Cross-user browser session not repeated in this pass |

## Still not production-complete

- No isolated worker, so arbitrary code cannot be run safely here.
- No Monaco editor.
- No WebSocket leaderboard.
- No payment provider.
- Certificates remain academy records, not degrees or licenses.
- Non-xAI model calls are not configured.
- Rank movement is not implemented.

Do not describe this release as a secure code sandbox or a live global ranking stream.
