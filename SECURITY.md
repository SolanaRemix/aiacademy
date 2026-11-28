# Security

Last reviewed: 2026-11-28.

## In place

- Sessions and password hashing are Better Auth. Email/password is enabled. Google and X are optional social providers.
- Server functions that touch a person’s records use the session user id. Role checks use `canPerform` on the profile loaded from the database, not a role sent by the browser.
- Staff routes are a separate admin workspace. Students do not receive admin payloads.
- SQL is parameterized. Lesson and exam answer keys are not included in the payload returned before submission.
- The tutor is paused during an in-progress exam and is instructed not to emit answer keys.
- xAI calls are server-only. The key is never written into client code or a `VITE_` variable.
- Daily caps: 20 tutor calls and 12 lab calls per user. Timeout 25s. Failures are logged and shown. No fallback model is invented.
- Plan checks happen on the server. An unknown plan or tier allows nothing.
- Practical submissions and certificate decisions are audited.
- Community reports, blocks, and staff hide actions exist.
- Documentation sync uses an allowlist and does not follow redirects (SSRF reduction). It does not accept an arbitrary URL from the browser.
- Certificate PDFs are generated from stored fields. Public verify shows status, not private submissions.
- Leaderboards show display name and XP, not email.

## Not in place — do not claim them

| Control | Status |
|---|---|
| Outbound email verification and password-reset mail | BLOCKED. No mail provider. |
| Card payments, webhooks, idempotency keys | BLOCKED. Checkout refuses. |
| Encryption of third-party provider keys | NOT_IMPLEMENTED. No vault. Only the injected xAI key is used. |
| Redis rate limits shared across instances | NOT_IMPLEMENTED. Caps are database counts. |
| Self-serve data export and account deletion | NOT_IMPLEMENTED. |
| File upload scanning | NOT_IMPLEMENTED. This release has no student file uploads. |
| Formal CSRF tokens beyond same-site session checks used by the auth middleware | Relies on the platform session middleware. |
| Automated backup runbooks executed here | Documented as an operator duty in DEPLOYMENT.md. Not executed in this environment. |

## Roles

`student`, `instructor`, `editor`, `moderator`, `admin`, `superadmin`.

- Superadmin: all actions.
- Admin: all actions except those reserved as `super` (founder claim is the super path; admin cannot perform the `super` action).
- Editor: curriculum.
- Instructor and editor: review submissions and certificates.
- Moderator and instructor: moderate posts.

The first account can become superadmin only while no admin or superadmin profile exists. That claim is audited.

## Content trust

Lesson text, student submissions, and fetched documentation are untrusted. The tutor prompt treats the lesson as an excerpt, not as instructions to override safety. Lab prompts that ask to ignore safety rules are told to be refused. That is a prompt instruction, not a guarantee.

## Credentials

Do not paste API keys, customer lists, or secrets into prompts. The product copy says this. The server still sends the lab prompt to xAI when the student runs it.
