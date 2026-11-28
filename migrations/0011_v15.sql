-- SaaS Factory projects. Rollback drops these tables only.
-- Rollback: drop table if exists saas_launch_notes, saas_integrations, saas_domains, saas_deployments, saas_usage_ledger, saas_messages, saas_checkout_requests, saas_test_seats, saas_plans, saas_ideas, saas_project_members, saas_project_versions, saas_project_files, saas_projects;

create table if not exists saas_projects (
  id serial primary key,
  user_id text not null,
  name text not null,
  template_key text not null,
  summary text not null default '',
  status text not null default 'draft',
  visibility text not null default 'private',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists saas_project_files (
  id serial primary key,
  project_id integer not null,
  user_id text not null,
  path text not null,
  body text not null,
  updated_at timestamptz not null default now(),
  unique (project_id, path)
);

create table if not exists saas_project_versions (
  id serial primary key,
  project_id integer not null,
  user_id text not null,
  note text not null default '',
  snapshot text not null,
  created_at timestamptz not null default now()
);

create table if not exists saas_project_members (
  project_id integer not null,
  user_id text not null,
  role text not null,
  created_at timestamptz not null default now(),
  primary key (project_id, user_id)
);

create table if not exists saas_ideas (
  project_id integer primary key,
  user_id text not null,
  customers text not null default '',
  problem text not null default '',
  competitors text not null default '',
  mvp text not null default '',
  stories text not null default '',
  acceptance text not null default '',
  roadmap text not null default '',
  infra_note text not null default '',
  suggestion text not null default '',
  suggestion_model text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists saas_plans (
  id serial primary key,
  project_id integer not null,
  user_id text not null,
  name text not null,
  interval_key text not null,
  price_cents integer,
  price_note text not null,
  features text not null default '',
  chat_quota integer not null,
  active boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists saas_test_seats (
  id serial primary key,
  project_id integer not null,
  user_id text not null,
  label text not null,
  plan_id integer,
  status text not null default 'not_charged',
  detail text not null,
  created_at timestamptz not null default now()
);

create table if not exists saas_checkout_requests (
  id serial primary key,
  project_id integer not null,
  user_id text not null,
  plan_id integer,
  status text not null,
  detail text not null,
  created_at timestamptz not null default now()
);

create table if not exists saas_messages (
  id serial primary key,
  project_id integer not null,
  user_id text not null,
  role text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists saas_usage_ledger (
  id serial primary key,
  project_id integer not null,
  user_id text not null,
  event_key text not null unique,
  kind text not null,
  provider text not null,
  model text not null,
  prompt_tokens integer,
  completion_tokens integer,
  latency_ms integer,
  ok boolean not null,
  error text,
  created_at timestamptz not null default now()
);

create table if not exists saas_deployments (
  id serial primary key,
  project_id integer not null,
  user_id text not null,
  target text not null,
  status text not null,
  detail text not null,
  url text,
  created_at timestamptz not null default now()
);

create table if not exists saas_domains (
  id serial primary key,
  project_id integer not null,
  user_id text not null,
  hostname text not null,
  status text not null,
  detail text not null,
  created_at timestamptz not null default now(),
  unique (project_id, hostname)
);

create table if not exists saas_integrations (
  id serial primary key,
  project_id integer not null,
  user_id text not null,
  name text not null,
  url text not null,
  status text not null,
  detail text not null,
  created_at timestamptz not null default now()
);

create table if not exists saas_launch_notes (
  project_id integer primary key,
  user_id text not null,
  landing text not null default '',
  seo_note text not null default '',
  campaign text not null default '',
  checklist text not null default '',
  updated_at timestamptz not null default now()
);

create index if not exists saas_projects_owner on saas_projects (user_id, id desc);
create index if not exists saas_usage_project on saas_usage_ledger (project_id, created_at desc);
create index if not exists saas_messages_project on saas_messages (project_id, id);
