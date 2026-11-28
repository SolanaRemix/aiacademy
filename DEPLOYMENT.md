# Deployment

Last reviewed: 2026-11-28.

## What this application needs in production

- A Postgres `DATABASE_URL`. Migrations `0001_auth.sql` and `0002_academy.sql` run when that variable is set during build (`npm run db:migrate`). Without it, the migrate step skips and the process uses an embedded database that is not durable.
- Auth secrets injected by the host. Do not commit them and do not add a `.env` file.
- `XAI_API_KEY` on the server if the tutor and prompt lab should answer. The rest of the academy works without it and says so.
- No Redis, no card processor, no mail provider. Do not point those features at fake endpoints.

## Build

`npm run build` produces a Vercel-ready output. Framework is TanStack Start at 1.168.60 or newer (the CVE-2026-102989 floor). The build completed on 2026-11-28. Rolldown printed “use client” directive warnings from dependencies. Those warnings are not application errors.

## First administrator

After the first real signup, that person opens Settings and claims founder access if no administrator exists. That writes `superadmin` and an audit row. Do this before inviting students if you need to grant plans.

## Plans

There is no checkout. Grant `pro`, `professional`, or `enterprise` from Admin → Users. Enterprise users can create an organization. Card numbers must not be collected until a real payment provider, webhooks, and idempotency exist.

## Backups

Operator duty, not an automated job in this release: snapshot the Postgres database on the host’s schedule and test a restore before you call it a backup. Certificate rows and exam attempts are in that database.

## What not to claim

Publishing the app does not create mail delivery, payment, or live OpenAI / Gemini / Anthropic / DeepSeek / Microsoft calls. Those stay labeled unavailable.
