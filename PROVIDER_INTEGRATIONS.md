# Provider integrations

Last reviewed: 2026-11-28.

## Live

| Provider | Call | When |
|---|---|---|
| xAI chat | `POST https://api.x.ai/v1/chat/completions`, model `grok-4.5` | Tutor and prompt lab, user-initiated, server key only |
| xAI health | `GET https://api.x.ai/v1/models` | Administrator “ping” |

If the key is missing, the student sees that the tutor is not configured. Lessons, exams, and certificates still work. If the HTTP call fails or times out, the error is shown and logged. No other model is substituted and labeled as xAI.

Daily caps, counted from `ai_usage_logs`: tutor 20, lab 12, rolling 24 hours.

`grok-4.5` is the integration default for this app. The registry says context window and price are not stored. Read https://docs.x.ai and date the note.

## Catalog only — not called

| Provider | What the registry stores |
|---|---|
| OpenAI / ChatGPT | Link to model docs and help. A ChatGPT plan is not an API key. |
| Google Gemini and AI Studio | Link to model docs and AI Studio. A consumer login is not an API key. |
| Anthropic Claude | Link to model docs. Artifacts are a product feature, not a deployed app. |
| DeepSeek | Link to API docs. Hosted API and open weights are different operating models. |
| Microsoft 365 Copilot | Link to Learn. A seat is not Azure OpenAI. |
| GitHub Copilot | Link to GitHub docs. Separate from Microsoft 365 Copilot. |

Filters in the model center are over these honest rows. There is no universal ranking.

## Update pipeline

Allowlisted URLs only (`SYNC_PRESETS` in `catalog-extra.ts`):

1. Administrator runs sync.
2. Server fetches the URL. Redirects are not followed.
3. Row saved with source, time, and status `needs_review`.
4. A person approves or rejects.
5. Approval publishes an editorial note. Courses are not rewritten.

This is not a scheduled worker. The last successful sync is the newest published or reviewed row, not a claim of real-time updates.

## Not implemented

- OpenAI, Gemini, Anthropic, DeepSeek, and Microsoft generation adapters.
- Encrypted credential storage for those providers.
- Streaming responses.
- Tool calling and structured-output flags exercised against a live API (the tutor call does not request them).
- Cost in currency. Usage rows store success or an error class, not a price.
- Scraping private product UIs.
