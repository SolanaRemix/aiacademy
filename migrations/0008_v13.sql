-- V1.3 visual workflows, marketplace, collaboration, and deployment requests.
-- Rollback: drop deployment_requests, visual_security_reviews, visual_comments,
-- visual_collaborators, visual_tests, marketplace_reviews, marketplace_installs,
-- marketplace_versions, marketplace_listings, visual_run_steps, visual_runs,
-- visual_workflow_versions, visual_workflows.

create table if not exists visual_workflows (
  id serial primary key,
  user_id text not null,
  name text not null,
  description text not null default '',
  version integer not null default 1,
  graph text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists visual_workflows_user on visual_workflows (user_id, updated_at desc);

create table if not exists visual_workflow_versions (
  id serial primary key,
  workflow_id integer not null references visual_workflows (id) on delete cascade,
  user_id text not null,
  version integer not null,
  graph text not null,
  note text not null default '',
  created_at timestamptz not null default now(),
  unique (workflow_id, version)
);

create table if not exists visual_runs (
  id serial primary key,
  workflow_id integer not null references visual_workflows (id) on delete cascade,
  user_id text not null,
  version integer not null,
  status text not null,
  input text not null,
  output text,
  approved text not null default '[]',
  created_at timestamptz not null default now()
);
create index if not exists visual_runs_flow on visual_runs (workflow_id, id desc);

create table if not exists visual_run_steps (
  id serial primary key,
  run_id integer not null references visual_runs (id) on delete cascade,
  user_id text not null,
  node_id text not null,
  status text not null,
  output text,
  error text,
  latency_ms integer,
  prompt_tokens integer,
  completion_tokens integer,
  provider text,
  model text,
  created_at timestamptz not null default now()
);
create index if not exists visual_run_steps_run on visual_run_steps (run_id, id);

create table if not exists marketplace_listings (
  id serial primary key,
  slug text not null unique,
  owner_user_id text not null,
  name text not null,
  description text not null,
  category text not null,
  graph text not null,
  status text not null,
  version integer not null default 1,
  verified boolean not null default false,
  limitations text not null,
  permissions text not null,
  price_cents integer not null default 0 check (price_cents >= 0),
  level text not null default 'beginner',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists marketplace_listings_status on marketplace_listings (status, updated_at desc);

create table if not exists marketplace_versions (
  id serial primary key,
  listing_id integer not null references marketplace_listings (id) on delete cascade,
  version integer not null,
  graph text not null,
  notes text not null,
  created_at timestamptz not null default now(),
  unique (listing_id, version)
);

create table if not exists marketplace_installs (
  id serial primary key,
  listing_id integer not null references marketplace_listings (id),
  listing_version integer not null,
  user_id text not null,
  workflow_id integer not null references visual_workflows (id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists marketplace_installs_user on marketplace_installs (user_id, listing_id);

create table if not exists marketplace_reviews (
  id serial primary key,
  listing_id integer not null references marketplace_listings (id) on delete cascade,
  user_id text not null,
  rating integer not null check (rating between 1 and 5),
  body text not null,
  created_at timestamptz not null default now(),
  unique (listing_id, user_id)
);

create table if not exists visual_collaborators (
  workflow_id integer not null references visual_workflows (id) on delete cascade,
  user_id text not null,
  role text not null,
  primary key (workflow_id, user_id)
);

create table if not exists visual_comments (
  id serial primary key,
  workflow_id integer not null references visual_workflows (id) on delete cascade,
  user_id text not null,
  node_id text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists visual_security_reviews (
  id serial primary key,
  workflow_id integer references visual_workflows (id) on delete cascade,
  user_id text not null,
  findings text not null,
  blocked boolean not null,
  created_at timestamptz not null default now()
);

create table if not exists deployment_requests (
  id serial primary key,
  workflow_id integer not null references visual_workflows (id) on delete cascade,
  user_id text not null,
  target text not null,
  status text not null,
  detail text not null,
  created_at timestamptz not null default now()
);
create index if not exists deployment_requests_user on deployment_requests (user_id, id desc);

create table if not exists visual_tests (
  id serial primary key,
  workflow_id integer not null references visual_workflows (id) on delete cascade,
  user_id text not null,
  name text not null,
  prompt text not null,
  created_at timestamptz not null default now()
);
create index if not exists visual_tests_flow on visual_tests (workflow_id, id desc);
