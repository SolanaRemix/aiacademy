# UI/UX implementation report

Date: 2026-11-28. Phase 1, on the existing academy. No second app was created.

## Visual system

Tokens in `src/styles.css` were deepened to a midnight background, with the existing electric blue and violet, plus green, amber, and red status colors. Cards use a frosted surface, a soft blue shadow, and one animated border on the primary home and passport cards. Motion is disabled when the user prefers reduced motion. Light theme tokens remain.

## Navigation

Phone bottom bar: Home, Learn, Practice, Achievements, Profile. The header menu holds AI Schools, Model Center, Prompt Library, projects, the practice studio, exams, certificates, community, the knowledge radar, settings, and administration when the role allows it. Desktop keeps the full sidebar.

## Signature screens

- **Home.** Signed-in students see level, XP, UTC streak, badge count, the next unfinished lesson, plan-allowed recommendations, the daily practical, radar notes, and certificate gap counts. Counts come from saved rows. Signed-out visitors see the three colleges and the catalog counts.
- **Classroom.** A course page lists learning modules and, after enrollment, completed lessons over the real lesson total.
- **Practice lab.** The prompt builder remains. A model control offers only `grok-4.5`. The battle arena scores two drafts on structure. Coding practicals link to existing studio challenges.

## Five features

| Feature | What it does | What it does not do |
|---|---|---|
| Skill assessment | Stores four answers and returns one real course | Invent a numeric aptitude score |
| Prompt Battle Arena | Compares structure on one shared task | Claim a model preferred either draft |
| First AI business | Links School M and the approval practical | Create a company or take payment |
| Career Passport | Shows XP, streak, badges, issued certificate numbers, and the saved recommendation. Copy text omits email | Public leaderboard of private data |
| Knowledge Radar | Shows editorial notes and updates an administrator has published | Treat an unread source page as a curriculum change |

## Three colleges

College 1 is Schools A–B, college 2 is C–I, college 3 is J–N. Lessons were not duplicated. Foundations stays free. Higher schools stay plan-gated.

## Not in this phase

Card checkout, email delivery, invented model prices, and a custom share image. The default share card remains because image generation was out of credits.
