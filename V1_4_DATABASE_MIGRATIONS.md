# V1.4 database migrations

`migrations/0010_v14.sql` creates:

- `model_datasets`
- `dataset_versions` with unique `(dataset_id, version)`
- `training_jobs`
- `training_job_events`
- `custom_models`
- `model_evaluations`
- `model_deployments`

Indexes lead with `user_id`. There is no progress or metrics column, so a missing worker cannot be shown as a percentage.

Ownership is `user_id` text, matching the rest of the academy (no foreign key to the auth user table). Delete of a dataset removes that user’s version rows only when no job references it. Jobs, model cards, evaluations, and deployment requests are retained.

Rollback comment in the file drops those seven tables in dependency order.

The running app also creates the same tables in `ensureModels()` so a process that already applied older files still gets the schema. Changing 0010 after it has been recorded does not re-run it.
