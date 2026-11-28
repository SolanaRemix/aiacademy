# Architecture

Last reviewed: 2026-11-28.

## Shape

The app is a TanStack Start application. Pages live in `src/routes` and `src/pages`. Student and staff actions go through `createServerFn` wrappers in `src/lib/academy/fns.ts`. Those wrappers validate input, require a session when the data is personal, and call `src/lib/academy/ops.server.ts`. Pure rules (plans, grading, streaks, certificates, roles) live in `src/lib/academy/rules.ts` and do not touch the database.

```
browser → route → server function → auth + entitlement → SQL → optional xAI
```

Public catalog, news, and certificate lookup do not require a session. Everything that writes a user’s progress uses the session user id. The client never sends a user id that the server trusts.

## Modules

| Area | Files |
|---|---|
| Curriculum seed | `src/lib/academy/curriculum.ts`, `catalog-extra.ts`, `seed.server.ts` |
| Rules | `src/lib/academy/rules.ts` |
| Operations | `src/lib/academy/ops.server.ts` |
| Server functions | `src/lib/academy/fns.ts` |
| Certificate PDF | `src/lib/academy/pdf.ts` |
| UI shell and pages | `src/components`, `src/pages` |
| Schema | `migrations/0001_auth.sql`, `migrations/0002_academy.sql` |
| Identity | `src/lib/auth` (platform-owned server wiring is not customized) |

## Entitlements

`planAllows` compares rank: free < pro < professional < enterprise. A course `tier` is checked on the server before lesson content, tutor calls, and exams. Hiding a link is not the security control.

## AI boundary

`grok()` is the only generation call. It reads `XAI_API_KEY` on the server, caps tutor use at 20 calls per user per day and lab use at 12, times out at 25 seconds, and logs success or the error class. The tutor refuses to run while an exam attempt is `in_progress`. The prompt includes the lesson excerpt and tells the model not to invent prices or answer keys. The client shows a grounding line with every successful reply.

Health checks call `GET https://api.x.ai/v1/models` when the key exists. Other providers are recorded as not configured.

## Update engine

Administrators pick an allowlisted documentation URL (`SYNC_PRESETS`). The server fetches that URL, does not follow redirects, stores the status and a short excerpt, and marks the row `needs_review`. Publishing writes an editorial note. It does not replace lesson text.

## Certificates

Eligibility is `eligibilityGaps`. Issuance writes `certificates` and `certificate_events`. Numbers look like `GAA-YYYY-XXXXXXXX`. The PDF is a small Helvetica document. Characters outside WinAnsi become `?`. Revocation is an audited status change. Master stays `pending_review` until a staff decision.

## What is intentionally absent

No Redis worker, no payment webhook, no encrypted third-party provider vault (only the injected xAI key), no object storage for uploads, no email sender. `background_jobs` exists so failed work can be counted; this release does not enqueue jobs onto it.
