-- V1.1 social, XP ledger, snippets, and playground. Execution jobs record refusals only.

create table if not exists student_social_settings (
  user_id text primary key,
  username text not null unique,
  country text not null default '',
  specialization text not null default '',
  avatar_url text not null default '',
  profile_visibility text not null default 'public',
  show_badges boolean not null default true,
  show_certificates boolean not null default true,
  show_projects boolean not null default true,
  show_activity boolean not null default true,
  show_leaderboard boolean not null default true,
  learning_streak integer not null default 0,
  longest_streak integer not null default 0,
  learning_last_day date,
  updated_at timestamptz not null default now()
);

create table if not exists xp_transactions (
  id serial primary key,
  user_id text not null,
  idempotency_key text not null unique,
  activity text not null,
  xp integer not null,
  school_slug text,
  course_slug text,
  ref text not null default '',
  title text not null,
  created_at timestamptz not null default now()
);

create index if not exists xp_tx_user_time on xp_transactions (user_id, created_at);
create index if not exists xp_tx_school_time on xp_transactions (school_slug, created_at);

create table if not exists student_activity_events (
  id serial primary key,
  user_id text not null,
  activity text not null,
  title text not null,
  ref text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists activity_events_time on student_activity_events (created_at desc);

create table if not exists activity_reactions (
  event_id integer not null references student_activity_events(id) on delete cascade,
  user_id text not null,
  kind text not null,
  primary key (event_id, user_id, kind)
);

create table if not exists activity_comments (
  id serial primary key,
  event_id integer not null references student_activity_events(id) on delete cascade,
  user_id text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists activity_reports (
  id serial primary key,
  event_id integer not null references student_activity_events(id) on delete cascade,
  user_id text not null,
  reason text not null,
  created_at timestamptz not null default now(),
  unique (event_id, user_id)
);

create table if not exists code_snippets (
  id serial primary key,
  user_id text not null,
  title text not null,
  description text not null default '',
  language text not null,
  source text not null,
  course_slug text not null default '',
  tags text not null default '',
  visibility text not null default 'private',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists code_snippet_versions (
  id serial primary key,
  snippet_id integer not null references code_snippets(id) on delete cascade,
  source text not null,
  created_at timestamptz not null default now()
);

create table if not exists code_execution_jobs (
  id serial primary key,
  user_id text not null,
  language text not null,
  status text not null,
  detail text not null,
  created_at timestamptz not null default now()
);

create table if not exists ai_playground_results (
  id serial primary key,
  user_id text not null,
  provider text not null,
  model text not null,
  simulated boolean not null default false,
  ok boolean not null,
  latency_ms integer,
  output text,
  error text,
  created_at timestamptz not null default now()
);

create table if not exists prompt_battle_submissions (
  id serial primary key,
  user_id text not null,
  challenge_key text not null,
  prompt text not null,
  rubric_version text not null,
  points integer not null,
  max_points integer not null,
  status text not null,
  feedback text not null,
  created_at timestamptz not null default now()
);
