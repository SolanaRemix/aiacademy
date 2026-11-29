# V2.0.1 test report

`src/lib/academy/learning.test.ts` covers https video rules, the review interval, and the one-time XP key.

The isolation script then:

- enrolled a synthetic student
- loaded the first Foundations lesson
- confirmed no video and no answer index in the lesson payload
- flipped the card for the enrolled student
- refused the other student
- awarded 2 XP once
- stored a miss at 1 day

Command: `node scripts/v161-isolation.mjs`. Exit 0. 31 checks.

`npm test` includes `learning.test.ts`. Exit 0. See `docs/V2_0_TEST_REPORT.md`.
