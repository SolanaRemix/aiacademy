# V1.2 architecture

School O uses the existing course, lesson, exam, challenge, and certificate tables. New behavior lives in `src/lib/academy/agents.server.ts` and is reached only through `createServerFn` handlers in `src/lib/academy/fns.ts` with `authMiddleware` for private records.

Live model calls use the server-only `XAI_API_KEY`, model `grok-4.5`, purpose `agent`, at most 8 calls per user per day, `max_tokens` 350. A missing key, HTTP error, or timeout is stored as that status. No local paragraph is labeled as a provider response.

Tools: `none` or `knowledge_search` over the caller’s chunks. There is no HTTP tool, so a student agent cannot aim a fetch at an internal address.

Workflows are sequential. An unapproved approval node pauses the run. Stop sets `cancelled`. At most four model steps are called. Creating the five-role starter does not call a model.

Knowledge search splits text with `chunkText` (about 700 characters, cap 40) and ranks with `rankChunks` (word overlap, short stopwords removed). `embedding_status` stays `not_configured`.

Fine-tune rows are forced to `not_trained`.

Routes under `/academy/ai-agents` are a parent outlet plus child pages so the school landing and the builder do not replace each other. `/academy/ai-agents/model-playground` links to the existing sandbox.
