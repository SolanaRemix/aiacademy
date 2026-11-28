-- Saved prompt/model comparisons. Code jobs stay in code_execution_jobs and are never a successful run.

create table if not exists comparison_sessions (
  id serial primary key,
  user_id text not null,
  title text not null default '',
  system_instruction text not null default '',
  prompt text not null,
  verdict text not null default '',
  review text,
  created_at timestamptz not null default now()
);

create index if not exists comparison_sessions_user on comparison_sessions (user_id, id desc);

create table if not exists comparison_panels (
  id serial primary key,
  session_id integer not null references comparison_sessions(id) on delete cascade,
  user_id text not null,
  slot integer not null,
  provider text not null,
  model text not null,
  mode text not null,
  status text not null,
  output text,
  error text,
  latency_ms integer,
  prompt_tokens integer,
  completion_tokens integer,
  cost_note text not null default '',
  manual_accuracy integer,
  manual_completeness integer,
  manual_adherence integer,
  manual_structure integer,
  manual_note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists comparison_panels_session on comparison_panels (session_id, slot);
