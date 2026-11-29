# V2.0.1 learning features

| Feature | Implementation | Persistence |
| --- | --- | --- |
| Next lesson | `myLearning` query, same rule as the home desk | Existing `lesson_progress` |
| Video | `lessons.video_url`, https only | Empty by default |
| Flashcard | Existing `lesson_questions` row | `card_reviews` |
| Spaced review | 1 day after a miss, up to 21 days after a known card | `interval_days`, `next_review_at` |
| XP | 2 points the first time a card is marked known | Existing `xp_transactions` idempotency key |
| Exam and certificate | Unchanged | Existing tables |
| Admin media | Course editor video field | `updateLesson` |

Cards are not a second curriculum. A lesson with no practice question has no flashcard.

AI exam generation was not added. The tutor still refuses to run during an open exam and is not given the answer key by the new card API.
