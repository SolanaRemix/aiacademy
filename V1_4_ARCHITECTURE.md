# V1.4 architecture

School P reuses the course, lesson, exam, challenge, and certificate tables. New behavior lives in `src/lib/academy/models.ts` (pure rules) and `src/lib/academy/models.server.ts` (owned rows). The UI is `src/pages/models-v14.tsx` on `/academy/custom-models` and `/academy/custom-models/studio`.

`ensureSeeded()` calls `ensureModels()` after the existing seed so the school, courses, and tables appear on a fresh database. Inserts use `on conflict do nothing`.

Training and hosting are adapter records:

- Environment names checked: `HF_TOKEN`, `TOGETHER_API_KEY`.
- This build does not call those APIs even if a name is set. A live request is stored as `failed`.
- An explicit non-live request is stored as `simulated` / `simulation`. Progress and metrics stay null.

Agent assignment goes through the existing `saveAgent`. A `custom:` model is kept only when `artifact_kind` is `live_artifact` and `deployment_status` is `live`. `testAgent` still does not call it, because this build has no custom inference client. Grok is not substituted.
