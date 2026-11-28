-- V1.1 follow-up: policy, privacy reports, and columns the first V1.1 file did not include.
-- Safe if 0004 already ran. Nothing here executes student code.

create table if not exists xp_policy (
  activity text primary key,
  xp integer not null,
  updated_at timestamptz not null default now()
);

insert into xp_policy (activity, xp) values
  ('lesson', 20),
  ('knowledge_check', 30),
  ('course', 150),
  ('challenge', 75),
  ('project', 250),
  ('examination', 200),
  ('certification', 300),
  ('battle', 40)
on conflict (activity) do nothing;

alter table xp_transactions add column if not exists verification text not null default 'verified';

alter table student_activity_events add column if not exists description text not null default '';
alter table student_activity_events add column if not exists course_slug text;
alter table student_activity_events add column if not exists school_slug text;
alter table student_activity_events add column if not exists hidden boolean not null default false;

alter table activity_comments add column if not exists hidden boolean not null default false;

alter table code_execution_jobs add column if not exists source text not null default '';

alter table ai_playground_results add column if not exists prompt_tokens integer;
alter table ai_playground_results add column if not exists completion_tokens integer;

create table if not exists profile_reports (
  id serial primary key,
  target_user_id text not null,
  user_id text not null,
  reason text not null,
  created_at timestamptz not null default now(),
  unique (target_user_id, user_id)
);

create index if not exists snippets_owner on code_snippets (user_id, updated_at desc);
create index if not exists execution_owner on code_execution_jobs (user_id, id desc);
create index if not exists playground_owner on ai_playground_results (user_id, id desc);
