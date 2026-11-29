# V2.0 provider matrix

Checked on 2026-11-29 in this workspace. A key being present is not a live call. No key value is recorded.

| Provider | Adapter | Credential | Authentication | Model discovery | Chat | Streaming | Tools | Usage | Errors | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| xAI | `callGrok` in `src/lib/academy/agents.server.ts` | Present (`XAI_API_KEY`) | NOT TESTED this pass | NOT TESTED | NOT TESTED this pass | NOT IMPLEMENTED | NOT TESTED | Stored only when the provider returns counts | Existing timeout path | CONFIGURED |
| OpenAI | `EXTERNAL.openai` | Not set | NOT TESTED | NOT TESTED | NOT TESTED | NOT IMPLEMENTED | NOT TESTED | Same parser as OpenAI-style responses | Fails closed without a key | NOT_CONNECTED |
| Gemini | `EXTERNAL.google` | Not set | NOT TESTED | NOT TESTED | NOT TESTED | NOT IMPLEMENTED | NOT TESTED | Parsed only if the body includes `usage` | Fails closed | NOT_CONNECTED |
| Anthropic | `EXTERNAL.anthropic` | Not set | NOT TESTED | NOT TESTED | NOT TESTED | NOT IMPLEMENTED | NOT TESTED | Same | Fails closed | NOT_CONNECTED |
| DeepSeek | `EXTERNAL.deepseek` | Not set | NOT TESTED | NOT TESTED | NOT TESTED | NOT IMPLEMENTED | NOT TESTED | OpenAI-style parser | Fails closed | NOT_CONNECTED |
| Mistral | `EXTERNAL.mistral` | Not set | NOT TESTED | NOT TESTED | NOT TESTED | NOT IMPLEMENTED | NOT TESTED | OpenAI-style parser | Fails closed | NOT_CONNECTED |
| OpenRouter | `EXTERNAL.openrouter` | Not set | Isolated check: `callProvider` returned `not_configured` and did not call another provider | NOT TESTED | NOT TESTED | NOT IMPLEMENTED | NOT TESTED | Would use the OpenAI-style parser | Missing key returns an error and writes no success | NOT_CONNECTED |

Streaming is not implemented on these adapters. Tool calling is the existing agent allowlist, not a provider tool-call protocol test.

A model id is required for every non-xAI provider. An empty model no longer falls back to `grok-4.5`.
