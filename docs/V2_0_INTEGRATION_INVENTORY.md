# V2.0 integration inventory

Repository: `SolanaRemix/aiacademy`. Branch: `release/v2.0.0-production`, created from `origin/main` at `c167a96` (merge of V1.6.1). No second app, auth system, or database.

| Module | State | Evidence |
| --- | --- | --- |
| Schools, courses, lessons, exams, certificates | Existing and still wired | Isolation script enrolled `ai-foundations`, started an exam, and kept a revoked certificate revoked. |
| Career passport and factory | Existing | Same script: 31 checks, including owner-only files and a private portfolio. |
| AI tutor | Existing, paused during an open exam | Isolated call returned the examination pause before a provider request. |
| Agent builder | Existing | Not re-executed this pass. |
| Practice lab / QuickJS | Existing | Not re-executed this pass. Python is still not a host shell. |
| Workflows and marketplace | Existing | Not re-executed. Unconnected products stay labeled that way. |
| Stripe, email, deploy, domains | Not connected | No checkout, webhook, or deployment was run. |
| OpenRouter | Adapter added, fail closed | See the provider matrix. |

No integration is marked connected unless a live authorized call succeeded. None did in this pass.
