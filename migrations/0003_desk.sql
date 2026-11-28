-- Skill assessment answers. The recommendation is recomputed by the server from these flags.

create table if not exists skill_assessments (
  user_id text primary key,
  used_chat boolean not null,
  knows_limits boolean not null,
  called_api boolean not null,
  wants_business boolean not null,
  course_slug text not null,
  reason text not null,
  updated_at timestamptz not null default now()
);
