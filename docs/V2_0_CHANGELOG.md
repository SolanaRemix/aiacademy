# V2.0 changelog

Branch `release/v2.0.0-production` from `c167a96`.

- OpenRouter uses the existing OpenAI-style adapter and stops when `OPENROUTER_API_KEY` is missing. Grok is not substituted.
- Saving an agent with a non-xAI provider and a blank model is rejected instead of storing `grok-4.5`.
- The settings board can show CONFIGURED when a provider key is present. It still does not say VERIFIED.
- Migration `0013_v20.sql` adds `lessons.video_url` and `card_reviews`.
- Learning page shows the next unfinished enrolled lesson and the seven-step path.
- Lesson page shows a video only for a saved https URL, otherwise an explicit empty state.
- Flashcards flip through the existing lesson question. The answer is not in the first payload. "Know it" awards 2 XP once. "Need practice" stores a one-day interval and no XP.
- Administrators can save or clear a lesson video URL. A bad URL saves nothing.
- Scaffold tests now match this academy: auth is on unless explicitly false, and the real migration files are pending on a fresh database.

Not deployed.
