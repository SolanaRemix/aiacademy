# V1.6 integrations

| Integration | Status | Why |
|---|---|---|
| xAI | CONFIGURED if a server key exists, otherwise NOT_CONNECTED | The connections page does not call the API. Ask does. |
| OpenAI, Gemini, Anthropic, DeepSeek, Mistral | NOT_CONNECTED | Adapters fail closed. |
| OpenRouter, GitHub, Netlify, email, MCP | NOT_IMPLEMENTED | No adapter. |
| Stripe academy plans | CONFIGURED only when a secret and a price id are both set, else NOT_CONNECTED | No webhook was run for this release, so it is not VERIFIED. |
| Student-product checkout | NOT_CONNECTED | Does not call the academy Stripe switch. |
| Vercel and other deploys | NOT_IMPLEMENTED | Factory stores not_integrated. |
| Fine-tuning vendors | NOT_CONNECTED | No training call is made. |
| Local hash embeddings | AVAILABLE | Not a neural model and not an external account. |

CONNECTED and VERIFIED are not used. No test call was made while building this release.
