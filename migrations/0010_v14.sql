-- Custom model studio. Ownership is user_id. No cross-tenant reads are defined.
-- Rollback: drop table if exists model_deployments, model_evaluations, custom_models, training_job_events, training_jobs, dataset_versions, model_datasets;

create table if not exists model_datasets (
  id serial primary key,
  user_id text not null,
  name text not null,
  description text not null default '',
  format text not null,
  version integer not null default 1,
  record_count integer not null default 0,
  byte_size integer not null default 0,
  validation_status text not null default 'invalid',
  license_note text not null default '',
  provenance text not null default '',
  body text not null default '[]',
  report text not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists dataset_versions (
  id serial primary key,
  dataset_id integer not null,
  user_id text not null,
  version integer not null,
  body text not null,
  report text not null,
  created_at timestamptz not null default now()
);

create table if not exists training_jobs (
  id serial primary key,
  user_id text not null,
  dataset_id integer not null,
  base_model text not null,
  method text not null,
  mode text not null,
  status text not null,
  config text not null,
  backend text not null default 'none',
  error text,
  artifact_note text not null default '',
  cost_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists training_job_events (
  id serial primary key,
  job_id integer not null,
  user_id text not null,
  status text not null,
  note text not null,
  created_at timestamptz not null default now()
);

create table if not exists custom_models (
  id serial primary key,
  user_id text not null,
  name text not null,
  base_model text not null,
  method text not null,
  dataset_id integer,
  job_id integer,
  version integer not null default 1,
  artifact_kind text not null,
  evaluation_status text not null default 'not_evaluated',
  deployment_status text not null default 'not_deployable',
  license_note text not null default '',
  card text not null default '{}',
  security_status text not null default 'unreviewed',
  created_at timestamptz not null default now()
);

create table if not exists model_evaluations (
  id serial primary key,
  user_id text not null,
  model_id integer,
  base_model text not null,
  kind text not null,
  prompt text not null,
  base_output text,
  custom_output text,
  scores text not null default '{}',
  evaluator_note text not null default '',
  latency_ms integer,
  created_at timestamptz not null default now()
);

create table if not exists model_deployments (
  id serial primary key,
  user_id text not null,
  model_id integer not null,
  target text not null,
  status text not null,
  detail text not null,
  created_at timestamptz not null default now()
);

create index if not exists model_datasets_owner on model_datasets (user_id, id desc);
create index if not exists training_jobs_owner on training_jobs (user_id, id desc);
create index if not exists custom_models_owner on custom_models (user_id, id desc);
create unique index if not exists dataset_versions_rev on dataset_versions (dataset_id, version);
create index if not exists model_evaluations_owner on model_evaluations (user_id, id desc);
create index if not exists model_deployments_owner on model_deployments (user_id, id desc);
