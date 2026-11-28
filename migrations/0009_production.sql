-- Production tools added after the visual marketplace.
-- Rollback: alter table code_execution_jobs drop column if exists output;
-- alter table knowledge_chunks drop column if exists embedding;
-- drop table if exists checkout_orders, webhook_endpoints, visual_schedules, academy_messages, user_records;

create table if not exists user_records (
  user_id text not null,
  collection text not null,
  item_key text not null,
  value text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, collection, item_key)
);

create table if not exists academy_messages (
  id serial primary key,
  from_user_id text not null,
  to_user_id text,
  to_email text not null,
  subject text not null,
  body text not null,
  status text not null,
  detail text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists visual_schedules (
  id serial primary key,
  workflow_id integer not null,
  user_id text not null,
  interval_minutes integer not null,
  prompt text not null default '',
  next_run_at timestamptz not null,
  enabled boolean not null default true,
  last_status text not null default 'scheduled',
  unique (workflow_id, user_id)
);

create table if not exists webhook_endpoints (
  id serial primary key,
  user_id text not null,
  workflow_id integer not null,
  token_hash text not null unique,
  created_at timestamptz not null default now(),
  unique (user_id, workflow_id)
);

create table if not exists checkout_orders (
  id serial primary key,
  user_id text not null,
  plan_key text not null,
  status text not null,
  detail text not null,
  created_at timestamptz not null default now()
);

alter table knowledge_chunks add column if not exists embedding text;
alter table code_execution_jobs add column if not exists output text;
