# V2.0 test report

| Command | Result |
| --- | --- |
| `npm test` | Exit 0. Script tests 197/197. Academy and app tests 111/111. |
| `npx tsc --noEmit` | Exit 0. |
| `node scripts/v161-isolation.mjs` | Exit 0. 31/31 on a fresh in-memory database. Includes factory isolation, passport privacy, revoked certificate, expired exam, enrollment, flashcard reveal, one-time 2 XP, and OpenRouter fail-closed. |
| `npm run build` | Exit 0. `db:migrate` skipped because `DATABASE_URL` is not set. Not deployed. |

The five historical scaffold failures were the template assertions that this academy ships auth off and has no SQL migrations. The product has auth on unless `VITE_AUTH_ENABLED` is `"false"`, and it has migrations `0001` through `0013`. The tests now assert that contract. The wrapper, override, auth-schema byte match, and signal-exit checks were not removed.

No browser login was executed. No production database was used.
