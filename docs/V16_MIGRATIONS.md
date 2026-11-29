# V1.6 migrations

File: `migrations/0012_v16.sql`.

The running process also creates the same tables with `create table if not exists` the first time a passport function runs. An already-applied migration file is not re-run by editing it.

Tables: `skill_quiz_attempts`, `career_profiles`, `portfolio_entries`.

Index: quiz attempts by user and check. Portfolio by owner.

No foreign key to the auth user table. That matches the factory tables: user ids are text from the existing auth system.

No existing student row is deleted.
