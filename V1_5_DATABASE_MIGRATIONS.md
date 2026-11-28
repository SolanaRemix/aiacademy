# V1.5 migrations

`migrations/0011_v15.sql` creates the factory tables. Rollback is the drop list in the file header.

The live process also creates them with `create table if not exists` inside `ensureSaas`, because an already-applied migration set does not re-run when a new file appears until a new database process loads it.

Tables: `saas_projects`, `saas_project_files`, `saas_project_versions`, `saas_project_members`, `saas_ideas`, `saas_plans`, `saas_test_seats`, `saas_checkout_requests`, `saas_messages`, `saas_usage_ledger`, `saas_deployments`, `saas_domains`, `saas_integrations`, `saas_launch_notes`.

Unique: file path per project, event key, domain per project, membership pair. There is no foreign key to the auth user table, matching the rest of the academy.
