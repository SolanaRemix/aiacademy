-- V1.2 agent, workflow, knowledge, and fine-tune plan tables.
-- Rollback: drop workflow_run_steps, workflow_runs, workflow_nodes, workflows,
-- agent_executions, student_agent_versions, student_agents,
-- knowledge_chunks, knowledge_documents, knowledge_collections, tuning_notes.

create table if not exists student_agents (
  id serial primary key,
  user_id text not null,
  name text not null,
  description text not null default '',
  template_key text not null default '',
  provider text not null default 'xai',
  model text not null default 'grok-4.5',
  instructions text not null default '',
  tools text not null default 'none',
  memory_note text not null default '',
  require_approval boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists student_agents_user on student_agents (user_id, id desc);

create table if not exists student_agent_versions (
  id serial primary key,
  agent_id integer not null references student_agents(id) on delete cascade,
  user_id text not null,
  instructions text not null,
  tools text not null,
  created_at timestamptz not null default now()
);

create index if not exists student_agent_versions_agent on student_agent_versions (agent_id, id desc);

create table if not exists agent_executions (
  id serial primary key,
  agent_id integer not null references student_agents(id) on delete cascade,
  user_id text not null,
  input text not null,
  status text not null,
  output text,
  error text,
  latency_ms integer,
  prompt_tokens integer,
  completion_tokens integer,
  tool_trace text not null default '',
  provider text not null,
  model text not null,
  created_at timestamptz not null default now()
);

create index if not exists agent_executions_user on agent_executions (user_id, id desc);

create table if not exists workflows (
  id serial primary key,
  user_id text not null,
  name text not null,
  description text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists workflows_user on workflows (user_id, id desc);

create table if not exists workflow_nodes (
  id serial primary key,
  workflow_id integer not null references workflows(id) on delete cascade,
  user_id text not null,
  sort_order integer not null,
  kind text not null,
  agent_id integer references student_agents(id) on delete set null,
  title text not null default '',
  approved boolean not null default false
);

create index if not exists workflow_nodes_flow on workflow_nodes (workflow_id, sort_order);

create table if not exists workflow_runs (
  id serial primary key,
  workflow_id integer not null references workflows(id) on delete cascade,
  user_id text not null,
  status text not null,
  input text not null,
  output text,
  created_at timestamptz not null default now()
);

create index if not exists workflow_runs_user on workflow_runs (user_id, id desc);

create table if not exists workflow_run_steps (
  id serial primary key,
  run_id integer not null references workflow_runs(id) on delete cascade,
  user_id text not null,
  node_id integer,
  sort_order integer not null,
  status text not null,
  output text,
  error text,
  created_at timestamptz not null default now()
);

create index if not exists workflow_run_steps_run on workflow_run_steps (run_id, sort_order);

create table if not exists knowledge_collections (
  id serial primary key,
  user_id text not null,
  name text not null,
  embedding_status text not null default 'not_configured',
  created_at timestamptz not null default now()
);

create index if not exists knowledge_collections_user on knowledge_collections (user_id, id desc);

create table if not exists knowledge_documents (
  id serial primary key,
  collection_id integer not null references knowledge_collections(id) on delete cascade,
  user_id text not null,
  title text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists knowledge_documents_collection on knowledge_documents (collection_id);

create table if not exists knowledge_chunks (
  id serial primary key,
  document_id integer not null references knowledge_documents(id) on delete cascade,
  collection_id integer not null references knowledge_collections(id) on delete cascade,
  user_id text not null,
  ordinal integer not null,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists knowledge_chunks_collection on knowledge_chunks (collection_id, user_id);

create table if not exists tuning_notes (
  id serial primary key,
  user_id text not null,
  title text not null,
  dataset_note text not null,
  method_note text not null,
  status text not null default 'not_trained',
  created_at timestamptz not null default now()
);

create index if not exists tuning_notes_user on tuning_notes (user_id, id desc);
