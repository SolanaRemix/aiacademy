# V2.0 blockers

| Item | Why it is blocked |
| --- | --- |
| Production deploy | Not authorized. This branch was not published. |
| Production database migration | No `DATABASE_URL` in this workspace. `0013_v20.sql` was applied only to a fresh PGLite instance. |
| Live provider calls | Only `XAI_API_KEY` is present. It was not called in this pass. The other six provider keys are absent. |
| Stripe | No secret and no price id. No checkout was created. |
| Email, GitHub app, hosting deploy | No adapter was added, because there is no credential and the existing screens already say not connected. |
| Signed-in browser journey | Not executed. Server functions were called directly in the isolation script. |
| Streaming and provider tool-calls | Not implemented. Not claimed. |
| Captioned video library | No media files are in the repo. Lessons stay on "no video attached" until an admin saves an https URL. |
