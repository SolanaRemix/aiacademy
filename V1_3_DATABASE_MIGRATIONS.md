# V1.3 database migrations

File: `migrations/0008_v13.sql`.

Tables: `visual_workflows`, `visual_workflow_versions`, `visual_runs`, `visual_run_steps`, `marketplace_listings`, `marketplace_versions`, `marketplace_installs`, `marketplace_reviews`, `visual_collaborators`, `visual_comments`, `visual_security_reviews`, `deployment_requests`, `visual_tests`.

Constraints include unique slug, unique workflow version, unique listing version, unique review per user, collaborator primary key, rating 1–5, non-negative price. Indexes cover owner, run, install, and deployment lookups.

The running database was not restarted, so the migration file would not apply until a new process. The same statements run as `CREATE TABLE IF NOT EXISTS` inside the server on first use. The live save, run, install, and deploy records are the read-back.

Rollback order is commented at the top of the migration: drop children before `visual_workflows` and `marketplace_listings`.

Ownership is `user_id` on workflows, runs, tests, comments, and installs. Listings store `owner_user_id`. There is no separate tenant table; isolation is the account id from the session, not a client-sent id.
