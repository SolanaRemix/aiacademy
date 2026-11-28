# GODS AI Academy

LEARN AI. MASTER AI. BUILD THE FUTURE.

A working learning system: fourteen schools, enrollments, knowledge checks, timed exams, practical submissions, certificates with a public verification page, and an AI tutor that only answers when the server has an xAI credential.

This is a private academy record of assessed coursework. It is not an accredited degree and not a government license.

## What you can do

- Browse the catalog without an account.
- Create an account with email and password, or with Google or X when those providers are configured for the deployment.
- Enroll, complete lesson checks, and see progress on My Learning.
- Save prompts, rate public templates, and run a lab prompt against xAI when a server key exists.
- Submit practical challenges. Structural checks pass or fail on the server. They are not a human grade of originality.
- Sit a course exam. Answer keys stay on the server until you submit. Late attempts fail. Five submitted attempts is the limit.
- Request a certificate only after the eligibility rules are met. The Master credential stays pending until an administrator approves it.
- Anyone can open `/verify/<number>` and see whether that certificate is issued or revoked.
- The first signed-in person, if no administrator exists yet, can claim the founder role and open the admin workspace.

## What this release does not do

- Card checkout. Plans exist and entitlements are enforced on the server. Checkout returns `payment_not_configured`. An administrator grants a plan. Do not enter a card number.
- Email verification and password-reset mail. There is no mail provider. Password change for a signed-in session uses the auth client.
- Redis, queues, cron, or object storage. The update engine is an administrator action that fetches an allowlisted documentation URL, stores the retrieval, and waits for a person to publish a note. It does not rewrite courses.
- Invented model prices, context windows, or rankings. The registry stores official links and a verification status.
- Other providers as live chat. OpenAI, Gemini, Anthropic, DeepSeek, and Microsoft are taught and linked. They are not called. A missing key is an error, never a fake reply.

## Plans

| Plan | What it unlocks |
|---|---|
| Free | AI Foundations, beginner templates, basic quizzes, profile |
| Pro | Standard curriculum, full prompt lab, more challenges |
| Professional | Advanced courses, project assessments, professional certificates |
| Enterprise | Organization workspace and member list |

Unknown plan names do not grant access.

## Stack

TypeScript, React 19, TanStack Start, Tailwind CSS v4, Postgres (Neon when `DATABASE_URL` is set; otherwise the preview database). Identity is Better Auth. The tutor calls `https://api.x.ai/v1/chat/completions` with model `grok-4.5` only on the server.

See [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) before treating any requirement as finished.
