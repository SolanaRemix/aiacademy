# V2.0 evidence

Baseline: `origin/main` `c167a96`. Working branch: `release/v2.0.0-production`.

## Commands

- `npx tsc --noEmit` exit 0.
- `npm test` exit 0. 197 script tests, 111 app tests.
- `node scripts/v161-isolation.mjs` exit 0. 31 checks. Fresh PGLite. Synthetic users `v161-student-a` and `v161-student-b`.

## Provider keys observed as present or absent

Present: `XAI_API_KEY`. Absent: OpenAI, Gemini, Google, Anthropic, DeepSeek, Mistral, OpenRouter, Stripe. Values were not printed.

OpenRouter call result: `not_configured`, message `No OPENROUTER_API_KEY is configured. No substitute response was generated.`

## Build

`npm run build` exit 0. Vite production build finished. `db:migrate` skipped because `DATABASE_URL` is not set. The build was not deployed.
