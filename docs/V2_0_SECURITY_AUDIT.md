# V2.0 security notes

Reviewed against the existing server functions. Not a full penetration test.

| Check | Result |
| --- | --- |
| Session user id, not a browser-supplied owner | Existing `authMiddleware` still supplies `context.userId`. |
| Factory cross-user read, write, export | PASS on a fresh PGLite database. |
| Portfolio cross-user edit | PASS, refused. |
| Flashcard reveal without enrollment | PASS, refused. |
| Lesson answer index in the first payload | PASS, not included. The answer is returned only by `revealCard` after enrollment. |
| Video URL | https only. Userinfo in the URL is rejected and nothing is saved. |
| Provider keys | Read from server env. The settings board reports presence, not the value. |
| OpenRouter | Missing key does not fall through to xAI. |
| SQL | Existing tagged queries. The new review write is parameterized. |
| Production database | NOT TESTED. No production migration was run. |

Browser login, CSRF on a live session, and rate limits under load were not retested.
