# V1.4 test results

Pure rules in `src/lib/academy/models.test.ts` passed: JSONL and CSV parse, secret rejection, duplicates, ready flag, split, training bounds, unknown base refused, fp16 7B estimate 13.04 GiB with price null, deploy gate refuses a simulation, backends read only the environment, model card length, six courses, unpublished roadmap, six certificates, master list excludes `cm-*`, and the three advanced credentials require approval.

`npx tsc --noEmit` completed with no errors after the studio routes were generated.

Also re-ran `rules.test.ts`, `engineering.test.ts`, `visual.test.ts`, and `production.test.ts`. Those passed. The full `npm test` script was not used: older scaffold tests expect authentication to be off, and this academy keeps it on.

No automated test calls xAI, Hugging Face, or Together. No test invents a loss or a health check.

Browser check of the school page, after the catalog load, showed the six courses, the “not executed” job badge, and no horizontal overflow at 1280 and 390. The production build of that page did the same, with no console errors. The studio route asks signed-out visitors to sign in. Home still lists the catalog (16 schools after School P was added).
