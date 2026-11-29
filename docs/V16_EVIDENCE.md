# V1.6 evidence

Unit tests passed for:

- Course completion stays at Foundation.
- An issued certificate is Professional and says it is not a license.
- A passed quiz is Intermediate, not Professional.
- A finished course is not recommended again.
- An enrolled unfinished course explains why.
- A wrong skill check does not pass.
- Self-marked Verified is refused.
- Public without confirmation is refused.
- A career with no records scores 0 and states it is not a hiring decision.
- xAI with a key is CONFIGURED, not VERIFIED.
- Student checkout stays NOT_CONNECTED.

`npx tsc --noEmit` passed.

No xAI call was spent. No card was charged. No deployment id was returned.

Browser check, after the catalog rendered:

- Home returned 200 on the dev server and on the production preview.
- Counts on screen: 17 schools, 32 courses.
- No horizontal overflow and no page errors on desktop or phone.
- A signed-out visit to Profile lands on the sign-in card, not an empty passport.

The signed-in passport, a live tutor reply, and a factory create → chat round trip were not executed.
