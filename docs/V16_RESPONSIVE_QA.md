# V1.6 responsive QA

Dev home, after the catalog finished loading:

- Desktop and phone. No horizontal overflow. No page errors.
- Catalog read 17 schools, 32 courses, 85 lessons.
- Signed-out Profile goes to the sign-in card. Name, email, password, and the account button are on screen at phone width.

Built preview of the home page:

- Status 200.
- Same 17 and 32 counts.
- No horizontal overflow on desktop or phone.
- No page errors.

The passport tabs themselves were not opened while signed in. The sign-in gate is what a signed-out visitor gets, and that is the correct page.

The bottom tab bar is the existing shell. It can cover the next card until you scroll. That was already true before this release.
