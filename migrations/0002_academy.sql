-- GODS AI Academy application schema. Identity lives in 0001_auth.sql.

create table if not exists user_profiles (
  user_id text primary key,
  display_name text not null default '',
  headline text not null default '',
  bio text not null default '',
  language text not null default 'en',
  theme text not null default 'dark',
  role text not null default 'student',
  plan_key text not null default 'free',
  xp integer not null default 0,
  streak_days integer not null default 0,
  last_active_on date,
  notify_lessons boolean not null default true,
  notify_exams boolean not null default true,
  notify_certs boolean not null default true,
  notify_achievements boolean not null default true,
  notify_updates boolean not null default true,
  org_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists organizations (
  id text primary key,
  name text not null,
  owner_user_id text not null,
  created_at timestamptz not null default now()
);

create table if not exists organization_members (
  org_id text not null references organizations(id) on delete cascade,
  user_id text not null,
  member_role text not null default 'learner',
  primary key (org_id, user_id)
);

create table if not exists plans (
  key text primary key,
  name text not null,
  summary text not null,
  price_label text not null,
  sort_order integer not null default 0,
  active boolean not null default true
);

create table if not exists schools (
  slug text primary key,
  code text not null unique,
  title text not null,
  summary text not null,
  sort_order integer not null
);

create table if not exists courses (
  slug text primary key,
  school_slug text not null references schools(slug),
  title text not null,
  summary text not null,
  objectives text not null,
  prerequisites text not null,
  difficulty text not null,
  minutes integer not null,
  tier text not null,
  cert_key text,
  pass_percent integer not null default 70,
  published boolean not null default true,
  version text not null default '1.0.0',
  sort_order integer not null
);

create table if not exists lessons (
  id serial primary key,
  course_slug text not null references courses(slug) on delete cascade,
  slug text not null,
  title text not null,
  minutes integer not null,
  objectives text not null,
  body text not null,
  sort_order integer not null,
  unique (course_slug, slug)
);

create table if not exists lesson_questions (
  id serial primary key,
  lesson_id integer not null references lessons(id) on delete cascade,
  prompt text not null,
  choices text not null,
  answer_index integer not null,
  explanation text not null
);

create table if not exists exams (
  id serial primary key,
  course_slug text not null unique references courses(slug) on delete cascade,
  title text not null,
  minutes integer not null,
  pass_percent integer not null,
  version text not null default '1.0.0'
);

create table if not exists exam_questions (
  id serial primary key,
  exam_id integer not null references exams(id) on delete cascade,
  prompt text not null,
  choices text not null,
  answer_index integer not null,
  explanation text not null,
  difficulty text not null default 'core',
  sort_order integer not null
);

create table if not exists enrollments (
  user_id text not null,
  course_slug text not null references courses(slug),
  enrolled_at timestamptz not null default now(),
  primary key (user_id, course_slug)
);

create table if not exists lesson_progress (
  user_id text not null,
  lesson_id integer not null references lessons(id) on delete cascade,
  status text not null default 'started',
  check_correct boolean,
  completed_at timestamptz,
  primary key (user_id, lesson_id)
);

create table if not exists exam_attempts (
  id serial primary key,
  user_id text not null,
  exam_id integer not null references exams(id),
  score_percent integer,
  passed boolean,
  answers text,
  status text not null default 'in_progress',
  started_at timestamptz not null default now(),
  submitted_at timestamptz
);

create table if not exists prompt_templates (
  id serial primary key,
  owner_user_id text,
  visibility text not null default 'public',
  category text not null,
  name text not null,
  purpose text not null,
  skill_level text not null,
  instructions text not null,
  required_inputs text not null,
  expected_output text not null,
  example text not null,
  compatible text not null,
  version integer not null default 1,
  author_name text not null,
  reviewed_on date,
  rating_sum integer not null default 0,
  rating_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists saved_prompts (
  id serial primary key,
  user_id text not null,
  template_id integer references prompt_templates(id) on delete set null,
  title text not null,
  body text not null,
  mode text not null,
  version integer not null default 1,
  updated_at timestamptz not null default now()
);

create table if not exists prompt_versions (
  id serial primary key,
  saved_prompt_id integer not null references saved_prompts(id) on delete cascade,
  version integer not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists challenges (
  slug text primary key,
  title text not null,
  summary text not null,
  instructions text not null,
  deliverable text not null,
  rubric text not null,
  tier text not null default 'free',
  auto_rules text not null,
  sort_order integer not null
);

create table if not exists challenge_submissions (
  id serial primary key,
  user_id text not null,
  challenge_slug text not null references challenges(slug),
  body text not null,
  status text not null,
  feedback text not null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists achievements (
  key text primary key,
  title text not null,
  summary text not null,
  xp integer not null
);

create table if not exists user_achievements (
  user_id text not null,
  achievement_key text not null references achievements(key),
  awarded_at timestamptz not null default now(),
  primary key (user_id, achievement_key)
);

create table if not exists certificates (
  id serial primary key,
  user_id text not null,
  cert_key text not null,
  title text not null,
  number text not null unique,
  display_name text not null,
  status text not null default 'issued',
  curriculum_version text not null,
  assessment_version text not null,
  level_label text not null,
  issued_at timestamptz not null default now(),
  unique (user_id, cert_key)
);

create table if not exists certificate_events (
  id serial primary key,
  certificate_id integer not null references certificates(id) on delete cascade,
  event text not null,
  actor_user_id text,
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists provider_models (
  id serial primary key,
  provider text not null,
  name text not null,
  identifier text not null,
  family text not null,
  status text not null,
  input_modalities text not null,
  output_modalities text not null,
  tool_calling text not null,
  structured_output text not null,
  api_available text not null,
  context_note text not null,
  pricing_note text not null,
  doc_url text not null,
  verification_status text not null,
  last_verified date not null,
  notes text not null,
  unique (provider, identifier)
);

create table if not exists provider_health (
  provider text primary key,
  status text not null,
  detail text not null,
  checked_at timestamptz
);

create table if not exists content_updates (
  id serial primary key,
  pipeline text not null,
  source_url text not null,
  summary text not null,
  proposed text not null,
  status text not null,
  retrieved_at timestamptz not null default now(),
  reviewer_user_id text,
  reviewed_at timestamptz
);

create table if not exists editorial_notes (
  id serial primary key,
  title text not null,
  body text not null,
  published_on date not null
);

create table if not exists community_posts (
  id serial primary key,
  user_id text not null,
  author_name text not null,
  course_slug text,
  title text not null,
  body text not null,
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists post_reports (
  id serial primary key,
  post_id integer not null references community_posts(id) on delete cascade,
  user_id text not null,
  reason text not null,
  created_at timestamptz not null default now(),
  unique (post_id, user_id)
);

create table if not exists user_blocks (
  user_id text not null,
  blocked_user_id text not null,
  primary key (user_id, blocked_user_id)
);

create table if not exists notifications (
  id serial primary key,
  user_id text not null,
  kind text not null,
  title text not null,
  body text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists audit_logs (
  id serial primary key,
  actor_user_id text,
  action text not null,
  target text not null,
  detail text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists ai_usage_logs (
  id serial primary key,
  user_id text not null,
  provider text not null,
  model text not null,
  purpose text not null,
  ok boolean not null,
  error text,
  created_at timestamptz not null default now()
);

create table if not exists tutor_sessions (
  id serial primary key,
  user_id text not null,
  course_slug text,
  lesson_slug text,
  question text not null,
  answer text not null,
  grounding text not null,
  created_at timestamptz not null default now()
);

create table if not exists lab_runs (
  id serial primary key,
  user_id text not null,
  prompt text not null,
  provider text not null,
  model text not null,
  output text,
  error text,
  created_at timestamptz not null default now()
);

create table if not exists background_jobs (
  id serial primary key,
  kind text not null,
  status text not null,
  detail text not null default '',
  created_at timestamptz not null default now(),
  finished_at timestamptz
);

create table if not exists template_ratings (
  template_id integer not null references prompt_templates(id) on delete cascade,
  user_id text not null,
  stars integer not null,
  primary key (template_id, user_id)
);

create unique index if not exists lesson_q_unique on lesson_questions (lesson_id, prompt);
create unique index if not exists exam_q_unique on exam_questions (exam_id, prompt);
create index if not exists enrollments_user_idx on enrollments (user_id);
create index if not exists progress_user_idx on lesson_progress (user_id);
create index if not exists attempts_user_idx on exam_attempts (user_id, exam_id);
create index if not exists notif_user_idx on notifications (user_id, read);
create index if not exists posts_created_idx on community_posts (created_at desc);
create index if not exists usage_user_idx on ai_usage_logs (user_id, created_at desc);
create index if not exists audit_created_idx on audit_logs (created_at desc);
