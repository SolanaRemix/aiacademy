# V1.5 test results

`npx tsc --noEmit` passed after the factory types were fixed.

`saas.test.ts` passed: starter files, quota, null tokens, price notes, secret URL refusal, deploy status, six courses, unpublished `Q-` roadmap, six certificates off the master list.

`models.test.ts` and `rules.test.ts` still passed.

A signed-in create-project round trip and a live chat were not executed in this pass, so those chains are implemented, not verified. No model call was spent to test the runner.

Built school page smoke, after waiting for “Open the factory”: HTTP 200, no page errors, no horizontal overflow at desktop or phone width. Preview was stopped afterward. The development server was left running.
