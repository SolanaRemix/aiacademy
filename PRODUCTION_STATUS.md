# Production status

Honest ledger after the stable pass. Academy certificates are not degrees or licenses.

| Capability | Status |
|---|---|
| xAI chat models checked 2026-11-28 | Live: grok-4.5, grok-4.6, grok-4.7, grok-4.3, grok-4.20-0309-reasoning, grok-4.20-0309-non-reasoning |
| OpenAI, Gemini, Claude, DeepSeek, Mistral | Adapters exist. This deployment has no key, so they return not configured. Grok is not substituted. |
| Web search | Live xAI web_search, user-initiated, 4 a day |
| HTTP | Public http/https only. Private hosts and redirects are refused |
| Email | Academy inbox if the address is an account. Otherwise stored as not delivered. No SMTP |
| Records | Per-user get/put/list/delete. Raw SQL is refused |
| Schedules | Saved. They run only when you press Run due. Opening a page does not call a model |
| Webhooks | Secret URL, stored as a hash, starts the owner’s workflow under the model cap |
| Loops | At most 3 passes. Graph cycles stay blocked |
| Parallel | Two branches, shared budget of 4 model calls |
| Embeddings | local-hash-embed-v1. Not a neural embedding |
| JavaScript | QuickJS, 1.5s, no Node, network, or files |
| Python | Not bundled. Nothing runs |
| Paid plans | Order waits for an administrator. No card is collected. Stripe opens only when a key and a price id both exist |
| Marketplace prices | Not offered |
| Deployment hosts | Not connected. A request is stored as not integrated |
| Fine-tune | Notes stay not trained |
| n8n, Make, Zapier, Power Automate | Not connected |
