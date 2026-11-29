# V1.6.1 blockers

No production deploy was attempted. These items stayed blocked or untested because the credential, account, or environment was not available in this pass.

| Blocker | What is missing | What was not done |
| --- | --- | --- |
| Production database backup | No `DATABASE_URL` and no backup handle in this environment. | No production migration. No restore drill. V1.6.1 adds no SQL file. |
| Signed-in browser session | No browser login was completed. Email sign-up was not driven through the page. | Login, logout, reload, and session expiry were not executed in a browser. Server functions were called directly in `scripts/v161-isolation.mjs`. |
| Second isolated student | Done only inside the isolated PGLite script, not in the preview the user sees. | Cross-user factory, portfolio, and passport checks passed there. They were not repeated against production. |
| Passport and factory persistence | The isolated script did create, save, reload, and reject cross-user writes. | The same flow was not clicked in the signed-in preview UI. |
| Stripe | `STRIPE_SECRET_KEY` is unset here. | No Checkout Session, no webhook, no price mapping, no entitlement change, no refund. Revenue is not reported. |
| Other model providers | Not configured as live adapters. | OpenAI, Gemini, Anthropic, DeepSeek, and Mistral were not called. |
| Tutor ledger | The one xAI call was a direct HTTP check, not `askTutor`. | No `ai_usage_logs` row was written for that call. The in-exam tutor pause was not clicked in the UI. |
| Agent and visual templates | Execution not authorized as a batch of live model calls. | 8 `AGENT_TEMPLATES` and 12 visual graphs were read, not run. |
| Deployment of this branch | Explicit authorization required, and not given. | Branch is not merged and was not published to `aiacademy.grok.me`. DNS and SSL were not queried. |
| Full `npm test` | Scaffold tests expect an empty migration directory and auth off. | Left failing. See the test report. Fixing them by deleting academy migrations or turning auth off would break the product. |

Independent work that did proceed: repository inspection, the two code repairs, unit tests, typecheck, production build, responsive emulation, and one xAI completion.
