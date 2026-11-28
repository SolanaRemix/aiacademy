# V1.2 inventory

Inspected the existing GODS AI Academy (TanStack Start, Better Auth, Neon/PGLite, schools A–N, XP ledger, certificates, tutor, model registry, comparison studio). V1.2 adds school O on that system. It does not add a second account system, XP engine, or playground.

| Area | Status | Evidence |
|---|---|---|
| School O and six published courses | VERIFIED | School page lists six courses with lessons. Roadmap codes are labeled unpublished. |
| Agent Builder | VERIFIED | Personal Assistant saved and tested. grok-4.5 returned live_ok in 3745 ms, 1341/69 tokens. |
| Unconfigured provider | VERIFIED | OpenAI selection stored `not_configured` and no substitute text. |
| Multi-agent workflow | VERIFIED | Five-agent team created with no model call. Run paused after one live step for approval. |
| Knowledge studio | VERIFIED | 1 chunk indexed. Embeddings `not_configured`. Grounded answer cited `#1`. Unrelated question was `no_match` with no model call. |
| Fine-tune plan | VERIFIED | Saved status `not_trained`. |
| Model comparison | REUSED | Existing `/sandbox`. Not a second playground. Multi-model still requires two live models. Only grok-4.5 is configured. |
| Code execution | BLOCKED | Existing sandbox records a blocked job. No isolated worker. |
| Embeddings / vector database | BLOCKED | No embedding provider. Keyword overlap only. |
| Other model providers | BLOCKED | OpenAI, Google, Anthropic, DeepSeek are not configured. |
| n8n, Make, Zapier, Power Automate | NOT IMPLEMENTED | Named in a lesson as products to study. No connector. |
| Native file malware scan | NOT IMPLEMENTED | Plain text paste and `.txt`/`.md` only, 20 KB. |
| Training jobs / LoRA / local weights | BLOCKED | Plan notes only. |
| Parallel agent fan-out | NOT IMPLEMENTED | Runner is sequential, budget 4. |
| Admin engineering counts and curriculum proposal | IMPLEMENTED | `/admin/engineering`. Not clicked in this browser pass. Proposals use existing `content_updates` and do not edit lessons. |
| Cross-student collection list | VERIFIED | Second account did not see the first account’s collection. |
