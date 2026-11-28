# V1.3 test results

Unit file `src/lib/academy/visual.test.ts`: 6 passed, 0 failed.

Covered: official templates are not blocked; empty knowledge collection is medium; HTTP, secrets, cycles, and fan-out block; condition routes yes when the phrase is present and no otherwise; research-team approval pauses before the analyst; a non-xAI provider fails closed; the fifth model call is refused.

`npx tsc --noEmit` passed. `npm run build` passed. The production preview of the marketplace returned 200 on desktop and phone, with no console errors and no horizontal overflow. Desktop text matched the dev snapshot. Phone text started on the school navigation instead of the signed-out header, which is the same page with a different first paint, not a missing marketplace.

Not executed this pass: an administrator publishing the pending listing, a second-user invite, a written star rating, a second live model call for the research team.

Browser, signed in:

- Saved "Personal desk".
- Run completed. Step `agent` was `live_ok`, provider `xai`, model `grok-4.5`, 3053 ms, prompt tokens 1287, completion tokens 2. Output was `Unknown.` No cost figure was shown.
- Deploy stored `not_integrated` and the host was not contacted.
- Publish returned "Stored for review. It is not public yet." The slug was absent from the public catalog and present as `pending_review` on that account.
- Install of Personal AI Assistant created workflow 2. The public card then read Installs: 1, Not verified, No reviews yet.
- Adding HTTP request and saving returned "HTTP request is not integrated. Remove it before run or publish."
- Account Other Student opened workflow 1 and saw "not on your account" and "None saved yet." Personal desk was not in the list.

