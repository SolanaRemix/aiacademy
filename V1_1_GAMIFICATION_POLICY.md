# V1.1 gamification policy

Defaults live in `XP_POLICY` and are copied into `xp_policy`. An administrator can change a future amount on `/admin/xp`. Old transactions stay at the amount they were given.

| Activity | Default | When it is written |
|---|---|---|
| Lesson | 20 | Only if a lesson is completed without a knowledge check. Current lessons all have a check, so this row is not written for them |
| Knowledge check | 30 | Once per user and lesson, when the server marks the check correct. Lesson XP is not added on top |
| Course | 150 | Once, when every lesson in that course is complete |
| Practical challenge | 75 | Once per user and challenge slug, on the first auto-pass or instructor approval |
| Project | 250 | Stored in policy only. A practical is the challenge above. There is no second project record, so 250 is not added automatically |
| Examination | 200 | First passing attempt for that course |
| Certification | 300 | When the certificate status becomes issued |
| Battle | 40 | Only after an instructor approves. Structural points do not pay |
| Badge | The achievement’s own amount | Once, when the badge is inserted |
| Adjustment | Staff-entered, −500 to 500 | Does not publish to the feed. Rejected if it would make the balance negative |

Idempotency keys look like `check:{userId}:{lessonId}`. A second completion does not insert another row and does not change the balance.

Qualifying streak events: lesson, knowledge check, challenge, and project. Examinations, certificates, badges, and battles do not extend the learning streak. The visit streak on the profile is still the sign-in streak and is labeled that way.

A streak day is one UTC date. The same day does not increment twice. Skipping a UTC date resets the current streak. The longest value is kept.
