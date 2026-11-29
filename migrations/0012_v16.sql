-- V1.6 skill checks, career profile, portfolio. Rollback drops only these tables.
-- Rollback: drop table if exists portfolio_entries, career_profiles, skill_quiz_attempts;

create table if not exists skill_quiz_attempts (
  id serial primary key,
  user_id text not null,
  assessment_key text not null,
  score integer not null,
  passed boolean not null,
  answers text not null,
  created_at timestamptz not null default now()
);

create index if not exists skill_quiz_user on skill_quiz_attempts (user_id, assessment_key);

create table if not exists career_profiles (
  user_id text primary key,
  objective text not null default '',
  industry text not null default '',
  role_key text not null default '',
  experience text not null default '',
  interests text not null default '',
  work_type text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists portfolio_entries (
  id serial primary key,
  user_id text not null,
  title text not null,
  summary text not null default '',
  category text not null default '',
  status text not null,
  visibility text not null default 'private',
  source_kind text not null default 'independent',
  source_ref text not null default '',
  license text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists portfolio_owner on portfolio_entries (user_id);
