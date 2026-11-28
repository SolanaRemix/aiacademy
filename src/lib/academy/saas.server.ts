import { getSql, type Sql } from "@/lib/db";
import { V15_CHALLENGES, V15_COURSES, V15_SCHOOLS } from "./curriculum-v15";
import { XAI_CHAT } from "./visual";
import {
  deployDecision,
  entitlementAllows,
  filesFor,
  priceNote,
  safePath,
  sourceChecked,
  sumTokens,
  templateByKey,
  unsafeIntegrationUrl,
  usageWindow,
  validHostname,
} from "./saas";
import { audit } from "./seed.server";

let ready: Promise<void> | null = null;

export function ensureSaas(): Promise<void> {
  ready ??= runEnsure().catch((error) => {
    ready = null;
    throw error;
  });
  return ready;
}

async function runEnsure() {
  const sql = await getSql();
  await sql`create table if not exists saas_projects (
    id serial primary key,
    user_id text not null,
    name text not null,
    template_key text not null,
    summary text not null default '',
    status text not null default 'draft',
    visibility text not null default 'private',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  )`;
  await sql`create table if not exists saas_project_files (
    id serial primary key,
    project_id integer not null,
    user_id text not null,
    path text not null,
    body text not null,
    updated_at timestamptz not null default now(),
    unique (project_id, path)
  )`;
  await sql`create table if not exists saas_project_versions (
    id serial primary key,
    project_id integer not null,
    user_id text not null,
    note text not null default '',
    snapshot text not null,
    created_at timestamptz not null default now()
  )`;
  await sql`create table if not exists saas_project_members (
    project_id integer not null,
    user_id text not null,
    role text not null,
    created_at timestamptz not null default now(),
    primary key (project_id, user_id)
  )`;
  await sql`create table if not exists saas_ideas (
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
  )`;
  await sql`create table if not exists saas_plans (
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
  )`;
  await sql`create table if not exists saas_test_seats (
    id serial primary key,
    project_id integer not null,
    user_id text not null,
    label text not null,
    plan_id integer,
    status text not null default 'not_charged',
    detail text not null,
    created_at timestamptz not null default now()
  )`;
  await sql`create table if not exists saas_checkout_requests (
    id serial primary key,
    project_id integer not null,
    user_id text not null,
    plan_id integer,
    status text not null,
    detail text not null,
    created_at timestamptz not null default now()
  )`;
  await sql`create table if not exists saas_messages (
    id serial primary key,
    project_id integer not null,
    user_id text not null,
    role text not null,
    body text not null,
    created_at timestamptz not null default now()
  )`;
  await sql`create table if not exists saas_usage_ledger (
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
  )`;
  await sql`create table if not exists saas_deployments (
    id serial primary key,
    project_id integer not null,
    user_id text not null,
    target text not null,
    status text not null,
    detail text not null,
    url text,
    created_at timestamptz not null default now()
  )`;
  await sql`create table if not exists saas_domains (
    id serial primary key,
    project_id integer not null,
    user_id text not null,
    hostname text not null,
    status text not null,
    detail text not null,
    created_at timestamptz not null default now(),
    unique (project_id, hostname)
  )`;
  await sql`create table if not exists saas_integrations (
    id serial primary key,
    project_id integer not null,
    user_id text not null,
    name text not null,
    url text not null,
    status text not null,
    detail text not null,
    created_at timestamptz not null default now()
  )`;
  await sql`create table if not exists saas_launch_notes (
    project_id integer primary key,
    user_id text not null,
    landing text not null default '',
    seo_note text not null default '',
    campaign text not null default '',
    checklist text not null default '',
    updated_at timestamptz not null default now()
  )`;
  await sql`create index if not exists saas_projects_owner on saas_projects (user_id, id desc)`;
  await sql`create index if not exists saas_usage_project on saas_usage_ledger (project_id, created_at desc)`;
  await sql`create index if not exists saas_messages_project on saas_messages (project_id, id)`;
  for (const school of V15_SCHOOLS) {
    await sql`insert into schools (slug, code, title, summary, sort_order) values (${school.slug}, ${school.code}, ${school.title}, ${school.summary}, ${school.sort}) on conflict (slug) do nothing`;
  }
  for (const course of V15_COURSES) {
    await sql`insert into courses (slug, school_slug, title, summary, objectives, prerequisites, difficulty, minutes, tier, cert_key, pass_percent, published, version, sort_order)
      values (${course.slug}, ${course.school}, ${course.title}, ${course.summary}, ${course.objectives}, ${course.prerequisites}, ${course.difficulty}, ${course.minutes}, ${course.tier}, ${course.certKey}, ${course.passPercent}, true, '1.5.0', ${course.sort})
      on conflict (slug) do nothing`;
    let order = 1;
    for (const item of course.lessons) {
      await sql`insert into lessons (course_slug, slug, title, minutes, objectives, body, sort_order)
        values (${course.slug}, ${item.slug}, ${item.title}, ${item.minutes}, ${item.objectives}, ${item.body}, ${order})
        on conflict (course_slug, slug) do nothing`;
      await sql`insert into lesson_questions (lesson_id, prompt, choices, answer_index, explanation)
        select id, ${item.check.prompt}, ${JSON.stringify(item.check.choices)}, ${item.check.answer}, ${item.check.explanation}
        from lessons where course_slug = ${course.slug} and slug = ${item.slug}
        on conflict (lesson_id, prompt) do nothing`;
      order += 1;
    }
    await sql`insert into exams (course_slug, title, minutes, pass_percent, version)
      values (${course.slug}, ${course.examTitle}, ${course.examMinutes}, ${course.passPercent}, '1.5.0')
      on conflict (course_slug) do nothing`;
    let qOrder = 1;
    for (const question of course.exam) {
      await sql`insert into exam_questions (exam_id, prompt, choices, answer_index, explanation, difficulty, sort_order)
        select id, ${question.prompt}, ${JSON.stringify(question.choices)}, ${question.answer}, ${question.explanation}, 'core', ${qOrder}
        from exams where course_slug = ${course.slug}
        on conflict (exam_id, prompt) do nothing`;
      qOrder += 1;
    }
  }
  for (const challenge of V15_CHALLENGES) {
    await sql`insert into challenges (slug, title, summary, instructions, deliverable, rubric, tier, auto_rules, sort_order)
      values (${challenge.slug}, ${challenge.title}, ${challenge.summary}, ${challenge.instructions}, ${challenge.deliverable}, ${challenge.rubric}, ${challenge.tier}, ${JSON.stringify(challenge.rules)}, ${challenge.sort})
      on conflict (slug) do nothing`;
  }
}

function n(value: unknown): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

type Access = "owner" | "editor" | "viewer";

async function access(sql: Sql, userId: string, projectId: number): Promise<Access | null> {
  const owned = await sql<{ id: number }>`select id from saas_projects where id = ${projectId} and user_id = ${userId}`;
  if (owned[0]) return "owner";
  const member = await sql<{ role: string }>`select role from saas_project_members where project_id = ${projectId} and user_id = ${userId}`;
  if (member[0]?.role === "editor" || member[0]?.role === "viewer") return member[0].role;
  return null;
}

export async function saasHome(userId: string | null) {
  await ensureSaas();
  const sql = await getSql();
  const school = await sql<{ slug: string; code: string; title: string; summary: string }>`select slug, code, title, summary from schools where slug = 'saas-factory'`;
  const courses = await sql<{ slug: string; title: string; summary: string; tier: string; difficulty: string; minutes: number }>`select slug, title, summary, tier, difficulty, minutes from courses where school_slug = 'saas-factory' and published = true order by sort_order`;
  let progress: { slug: string; done: number; total: number; enrolled: boolean }[] = [];
  if (userId) {
    progress = await sql<{ slug: string; done: number; total: number; enrolled: boolean }>`select c.slug,
      (select count(*)::int from lessons l join lesson_progress p on p.lesson_id = l.id and p.user_id = ${userId} and p.status = 'completed' where l.course_slug = c.slug) as done,
      (select count(*)::int from lessons l where l.course_slug = c.slug) as total,
      exists(select 1 from enrollments e where e.user_id = ${userId} and e.course_slug = c.slug) as enrolled
      from courses c where c.school_slug = 'saas-factory' and c.published = true order by c.sort_order`;
  }
  return {
    school: school[0] ?? null,
    courses,
    progress,
    templates: SAAS_TEMPLATE_PUBLIC,
    note: "One starter runs inside the academy. Nothing here deploys, charges a card, or invents revenue.",
  };
}

const SAAS_TEMPLATE_PUBLIC = [
  "blank",
  "ai-chat-saas",
  "ai-agent-saas",
  "ai-document-saas",
  "ai-knowledge-saas",
  "ai-support-saas",
  "ai-content-saas",
  "ai-automation-saas",
  "ai-compare-saas",
  "ai-dev-saas",
  "ai-enterprise-saas",
].map((key) => {
  const item = templateByKey(key);
  return { key, label: item?.label ?? key, checked: item?.checked ?? false, note: item?.note ?? "" };
});

export async function saasDesk(userId: string) {
  await ensureSaas();
  const sql = await getSql();
  const projects = await sql<{ id: number; name: string; template_key: string; status: string; updated_at: string }>`select id, name, template_key, status, updated_at::text as updated_at from saas_projects where user_id = ${userId} order by id desc`;
  const shared = await sql<{ id: number; name: string; template_key: string; status: string; role: string }>`select p.id, p.name, p.template_key, p.status, m.role from saas_project_members m join saas_projects p on p.id = m.project_id where m.user_id = ${userId} order by p.id desc`;
  return { projects, shared, templates: SAAS_TEMPLATE_PUBLIC };
}

export async function createProject(userId: string, input: { name: string; template: string; summary: string }) {
  await ensureSaas();
  const template = templateByKey(input.template);
  if (!template) return { ok: false as const, error: "Unknown template." };
  const sql = await getSql();
  const count = await sql<{ n: number }>`select count(*)::int as n from saas_projects where user_id = ${userId}`;
  if (n(count[0]?.n) >= 8) return { ok: false as const, error: "Project limit is 8. Export one you own before creating another." };
  const files = filesFor(template.key, input.name);
  const status = template.checked && sourceChecked(files) ? "source_checked" : "scaffold";
  const inserted = await sql<{ id: number }>`insert into saas_projects (user_id, name, template_key, summary, status, visibility) values (${userId}, ${input.name}, ${template.key}, ${input.summary}, ${status}, 'private') returning id`;
  const id = inserted[0]?.id ?? 0;
  for (const file of files) {
    await sql`insert into saas_project_files (project_id, user_id, path, body) values (${id}, ${userId}, ${file.path}, ${file.body})`;
  }
  await audit(sql, userId, "saas.create", String(id), status);
  return { ok: true as const, id, status, checked: status === "source_checked" };
}

export async function readProject(userId: string, projectId: number) {
  await ensureSaas();
  const sql = await getSql();
  const role = await access(sql, userId, projectId);
  if (!role) return null;
  const projects = await sql<{ id: number; user_id: string; name: string; template_key: string; summary: string; status: string; visibility: string }>`select id, user_id, name, template_key, summary, status, visibility from saas_projects where id = ${projectId}`;
  const project = projects[0];
  if (!project) return null;
  const files = await sql<{ path: string; body: string; updated_at: string }>`select path, body, updated_at::text as updated_at from saas_project_files where project_id = ${projectId} order by path`;
  const versions = await sql<{ id: number; note: string; created_at: string }>`select id, note, created_at::text as created_at from saas_project_versions where project_id = ${projectId} order by id desc limit 12`;
  const idea = await sql<{ customers: string; problem: string; competitors: string; mvp: string; stories: string; acceptance: string; roadmap: string; infra_note: string; suggestion: string; suggestion_model: string }>`select customers, problem, competitors, mvp, stories, acceptance, roadmap, infra_note, suggestion, suggestion_model from saas_ideas where project_id = ${projectId}`;
  const plans = await sql<{ id: number; name: string; interval_key: string; price_cents: number | null; price_note: string; features: string; chat_quota: number; active: boolean }>`select id, name, interval_key, price_cents, price_note, features, chat_quota, active from saas_plans where project_id = ${projectId} order by id`;
  const seats = await sql<{ id: number; label: string; status: string; detail: string }>`select id, label, status, detail from saas_test_seats where project_id = ${projectId} order by id desc limit 20`;
  const checkouts = await sql<{ id: number; status: string; detail: string }>`select id, status, detail from saas_checkout_requests where project_id = ${projectId} order by id desc limit 10`;
  const messages = await sql<{ id: number; role: string; body: string }>`select id, role, body from saas_messages where project_id = ${projectId} order by id desc limit 30`;
  const deployments = await sql<{ id: number; target: string; status: string; detail: string; url: string | null }>`select id, target, status, detail, url from saas_deployments where project_id = ${projectId} order by id desc limit 8`;
  const domains = await sql<{ id: number; hostname: string; status: string; detail: string }>`select id, hostname, status, detail from saas_domains where project_id = ${projectId} order by id desc`;
  const integrations = await sql<{ id: number; name: string; url: string; status: string; detail: string }>`select id, name, url, status, detail from saas_integrations where project_id = ${projectId} order by id desc limit 8`;
  const launch = await sql<{ landing: string; seo_note: string; campaign: string; checklist: string }>`select landing, seo_note, campaign, checklist from saas_launch_notes where project_id = ${projectId}`;
  const members = await sql<{ user_id: string; role: string }>`select user_id, role from saas_project_members where project_id = ${projectId}`;
  const quota = await quotaState(sql, projectId);
  return {
    role,
    project,
    files,
    versions,
    idea: idea[0] ?? null,
    plans,
    seats,
    checkouts,
    messages: messages.reverse(),
    deployments,
    domains,
    integrations,
    launch: launch[0] ?? null,
    members,
    quota,
    revenue: null as null,
    revenueNote: "No confirmed charge. Revenue is not estimated.",
  };
}

async function quotaState(sql: Sql, projectId: number) {
  const active = await sql<{ chat_quota: number }>`select chat_quota from saas_plans where project_id = ${projectId} and active = true order by id desc limit 1`;
  const quota = n(active[0]?.chat_quota) || 5;
  const window = usageWindow();
  const usedRow = await sql<{ n: number }>`select count(*)::int as n from saas_usage_ledger where project_id = ${projectId} and ok = true and kind = 'ai_chat' and created_at >= ${window.start} and created_at < ${window.end}`;
  const used = n(usedRow[0]?.n);
  return { used, quota, label: window.label, reason: entitlementAllows(used, quota).reason };
}

async function requireRole(sql: Sql, userId: string, projectId: number, allowed: Access[]) {
  const role = await access(sql, userId, projectId);
  if (!role || !allowed.includes(role)) return null;
  return role;
}

export async function saveFile(userId: string, input: { projectId: number; path: string; body: string }) {
  await ensureSaas();
  if (!safePath(input.path)) return { ok: false as const, error: "That path is not allowed." };
  if (input.body.length > 60_000) return { ok: false as const, error: "A file is limited to 60,000 characters." };
  const sql = await getSql();
  const role = await requireRole(sql, userId, input.projectId, ["owner", "editor"]);
  if (!role) return { ok: false as const, error: "That project is not editable on your account." };
  const count = await sql<{ n: number }>`select count(*)::int as n from saas_project_files where project_id = ${input.projectId}`;
  const existing = await sql<{ id: number }>`select id from saas_project_files where project_id = ${input.projectId} and path = ${input.path}`;
  if (!existing[0] && n(count[0]?.n) >= 30) return { ok: false as const, error: "File limit is 30." };
  const owner = await sql<{ user_id: string }>`select user_id from saas_projects where id = ${input.projectId}`;
  await sql`insert into saas_project_files (project_id, user_id, path, body) values (${input.projectId}, ${owner[0]?.user_id ?? userId}, ${input.path}, ${input.body})
    on conflict (project_id, path) do update set body = ${input.body}, updated_at = now()`;
  await refreshStatus(sql, input.projectId);
  return { ok: true as const };
}

async function refreshStatus(sql: Sql, projectId: number) {
  const files = await sql<{ path: string }>`select path from saas_project_files where project_id = ${projectId}`;
  const projects = await sql<{ template_key: string }>`select template_key from saas_projects where id = ${projectId}`;
  const template = templateByKey(projects[0]?.template_key ?? "");
  const status = template?.checked && sourceChecked(files) ? "source_checked" : "scaffold";
  await sql`update saas_projects set status = ${status}, updated_at = now() where id = ${projectId}`;
}

export async function saveVersion(userId: string, projectId: number, note: string) {
  await ensureSaas();
  const sql = await getSql();
  if (!(await requireRole(sql, userId, projectId, ["owner"]))) return { ok: false as const, error: "Only the owner can snapshot." };
  const files = await sql<{ path: string; body: string }>`select path, body from saas_project_files where project_id = ${projectId} order by path`;
  const snapshot = JSON.stringify(files);
  if (snapshot.length > 400_000) return { ok: false as const, error: "The snapshot is too large. Remove a file first." };
  const count = await sql<{ n: number }>`select count(*)::int as n from saas_project_versions where project_id = ${projectId}`;
  if (n(count[0]?.n) >= 20) return { ok: false as const, error: "Version limit is 20." };
  await sql`insert into saas_project_versions (project_id, user_id, note, snapshot) values (${projectId}, ${userId}, ${note}, ${snapshot})`;
  return { ok: true as const };
}

export async function restoreVersion(userId: string, projectId: number, versionId: number) {
  await ensureSaas();
  const sql = await getSql();
  if (!(await requireRole(sql, userId, projectId, ["owner"]))) return { ok: false as const, error: "Only the owner can restore." };
  const rows = await sql<{ snapshot: string }>`select snapshot from saas_project_versions where id = ${versionId} and project_id = ${projectId} and user_id = ${userId}`;
  if (!rows[0]) return { ok: false as const, error: "That version is not on this project." };
  const files = JSON.parse(rows[0].snapshot) as { path: string; body: string }[];
  if (!Array.isArray(files) || files.some((file) => !safePath(file.path))) return { ok: false as const, error: "The snapshot could not be restored." };
  await sql`delete from saas_project_files where project_id = ${projectId}`;
  const owner = await sql<{ user_id: string }>`select user_id from saas_projects where id = ${projectId}`;
  for (const file of files) {
    await sql`insert into saas_project_files (project_id, user_id, path, body) values (${projectId}, ${owner[0]?.user_id ?? userId}, ${file.path}, ${file.body})`;
  }
  await refreshStatus(sql, projectId);
  await audit(sql, userId, "saas.restore", String(projectId), String(versionId));
  return { ok: true as const };
}

export async function exportProject(userId: string, projectId: number) {
  const project = await readProject(userId, projectId);
  if (!project) return { ok: false as const, error: "That project is not on your account." };
  return {
    ok: true as const,
    filename: `${project.project.name.replace(/[^\w.-]+/g, "-") || "project"}-source.json`,
    files: project.files.map((file) => ({ path: file.path, body: file.body })),
    note: "Secrets are not included. This archive is not a deployment.",
  };
}

export async function saveIdea(userId: string, input: { projectId: number; customers: string; problem: string; competitors: string; mvp: string; stories: string; acceptance: string; roadmap: string; infraNote: string }) {
  await ensureSaas();
  const sql = await getSql();
  if (!(await requireRole(sql, userId, input.projectId, ["owner", "editor"]))) return { ok: false as const, error: "That project is not editable on your account." };
  await sql`insert into saas_ideas (project_id, user_id, customers, problem, competitors, mvp, stories, acceptance, roadmap, infra_note)
    values (${input.projectId}, ${userId}, ${input.customers}, ${input.problem}, ${input.competitors}, ${input.mvp}, ${input.stories}, ${input.acceptance}, ${input.roadmap}, ${input.infraNote})
    on conflict (project_id) do update set customers = ${input.customers}, problem = ${input.problem}, competitors = ${input.competitors}, mvp = ${input.mvp}, stories = ${input.stories}, acceptance = ${input.acceptance}, roadmap = ${input.roadmap}, infra_note = ${input.infraNote}, updated_at = now()`;
  return { ok: true as const, note: "Stored. Competitor text is your note, not a measured market." };
}

export async function suggestIdea(userId: string, projectId: number) {
  await ensureSaas();
  const sql = await getSql();
  if (!(await requireRole(sql, userId, projectId, ["owner", "editor"]))) return { ok: false as const, error: "That project is not editable on your account." };
  const idea = await sql<{ customers: string; problem: string; mvp: string }>`select customers, problem, mvp from saas_ideas where project_id = ${projectId}`;
  if (!idea[0]?.problem) return { ok: false as const, error: "Write the problem first. No model was called." };
  const { callProvider } = await import("./agents.server");
  const prompt = `Customer notes:\n${idea[0].customers}\n\nProblem:\n${idea[0].problem}\n\nMVP notes:\n${idea[0].mvp}`;
  const live = await callProvider(sql, userId, "xai", "grok-4.5", "You are a product coach inside an academy. Give a short suggestion. Do not invent market sizes, customer counts, competitor share, or revenue. If a fact is missing, say unknown. Label the reply as a suggestion, not research.", prompt, "playground");
  if (!live.ok || !live.output) return { ok: false as const, error: live.error ?? "No suggestion was returned.", suggestion: null };
  await sql`update saas_ideas set suggestion = ${live.output}, suggestion_model = ${"grok-4.5"}, updated_at = now() where project_id = ${projectId}`;
  return { ok: true as const, suggestion: live.output, model: "grok-4.5", label: "Suggestion from the model. Not market research.", latencyMs: live.latencyMs };
}

export async function savePlan(userId: string, input: { projectId: number; name: string; interval: string; priceCents: number | null; features: string; chatQuota: number; active: boolean }) {
  await ensureSaas();
  if (!["month", "year", "none"].includes(input.interval)) return { ok: false as const, error: "Interval must be month, year, or none." };
  if (!Number.isInteger(input.chatQuota) || input.chatQuota < 1 || input.chatQuota > 40) return { ok: false as const, error: "Chat quota must be an integer from 1 to 40." };
  if (input.priceCents !== null && (!Number.isInteger(input.priceCents) || input.priceCents < 0 || input.priceCents > 1_000_000)) {
    return { ok: false as const, error: "Price cents must be empty or an integer from 0 to 1000000. No charge was created." };
  }
  const sql = await getSql();
  if (!(await requireRole(sql, userId, input.projectId, ["owner"]))) return { ok: false as const, error: "Only the owner can edit plans." };
  const count = await sql<{ n: number }>`select count(*)::int as n from saas_plans where project_id = ${input.projectId}`;
  if (n(count[0]?.n) >= 6) return { ok: false as const, error: "Plan limit is 6." };
  if (input.active) await sql`update saas_plans set active = false where project_id = ${input.projectId}`;
  const note = priceNote(input.priceCents);
  await sql`insert into saas_plans (project_id, user_id, name, interval_key, price_cents, price_note, features, chat_quota, active)
    values (${input.projectId}, ${userId}, ${input.name}, ${input.interval}, ${input.priceCents}, ${note}, ${input.features}, ${input.chatQuota}, ${input.active})`;
  return { ok: true as const, priceNote: note };
}

export async function addSeat(userId: string, projectId: number, label: string, planId: number | null) {
  await ensureSaas();
  const sql = await getSql();
  if (!(await requireRole(sql, userId, projectId, ["owner"]))) return { ok: false as const, error: "Only the owner can add a test seat." };
  const count = await sql<{ n: number }>`select count(*)::int as n from saas_test_seats where project_id = ${projectId}`;
  if (n(count[0]?.n) >= 20) return { ok: false as const, error: "Test seat limit is 20." };
  const detail = "Test label only. Not a customer payment. Status is not charged.";
  await sql`insert into saas_test_seats (project_id, user_id, label, plan_id, status, detail) values (${projectId}, ${userId}, ${label}, ${planId}, 'not_charged', ${detail})`;
  return { ok: true as const, status: "not_charged" as const, detail };
}

export async function requestProductCheckout(userId: string, projectId: number, planId: number) {
  await ensureSaas();
  const sql = await getSql();
  if (!(await requireRole(sql, userId, projectId, ["owner"]))) return { ok: false as const, error: "Only the owner can request checkout." };
  const plan = await sql<{ id: number }>`select id from saas_plans where id = ${planId} and project_id = ${projectId}`;
  if (!plan[0]) return { ok: false as const, error: "That plan is not on this project." };
  const detail = "No payment provider is connected to this student product. No card was collected and no subscription was activated. The academy plan checkout is a separate switch and was not used.";
  await sql`insert into saas_checkout_requests (project_id, user_id, plan_id, status, detail) values (${projectId}, ${userId}, ${planId}, 'not_connected', ${detail})`;
  await audit(sql, userId, "saas.checkout", String(projectId), "not_connected");
  return { ok: true as const, status: "not_connected" as const, detail };
}

export async function sendChat(userId: string, input: { projectId: number; prompt: string; model: string; eventKey: string }) {
  await ensureSaas();
  if (!XAI_CHAT.has(input.model)) return { ok: false as const, error: "Choose a live xAI chat model. No substitute was called." };
  if (!/^[a-zA-Z0-9_-]{8,80}$/.test(input.eventKey)) return { ok: false as const, error: "Event key is not valid. The model was not called." };
  const sql = await getSql();
  if (!(await requireRole(sql, userId, input.projectId, ["owner", "editor"]))) return { ok: false as const, error: "That project is not editable on your account." };
  const prior = await sql<{ id: number }>`insert into saas_usage_ledger (project_id, user_id, event_key, kind, provider, model, prompt_tokens, completion_tokens, latency_ms, ok, error)
    values (${input.projectId}, ${userId}, ${input.eventKey}, 'ai_chat', 'xai', ${input.model}, ${null}, ${null}, ${null}, ${false}, ${"in_flight"})
    on conflict (event_key) do nothing returning id`;
  if (!prior[0]) return { ok: false as const, error: "That event was already recorded. The model was not called again." };
  const quota = await quotaState(sql, input.projectId);
  const gate = entitlementAllows(quota.used, quota.quota);
  if (!gate.ok) {
    await sql`update saas_usage_ledger set error = ${gate.reason} where event_key = ${input.eventKey}`;
    return { ok: false as const, error: gate.reason };
  }
  const count = await sql<{ n: number }>`select count(*)::int as n from saas_messages where project_id = ${input.projectId}`;
  if (n(count[0]?.n) >= 100) {
    await sql`update saas_usage_ledger set error = ${"message_limit"} where event_key = ${input.eventKey}`;
    return { ok: false as const, error: "Message limit is 100. Export the project. The model was not called." };
  }
  await sql`insert into saas_messages (project_id, user_id, role, body) values (${input.projectId}, ${userId}, 'user', ${input.prompt})`;
  const { callProvider } = await import("./agents.server");
  const live = await callProvider(
    sql,
    userId,
    "xai",
    input.model,
    "You are the in-academy chat starter. Answer the user. Do not invent prices, customers, or a claim that a payment or deployment succeeded. If you do not know, say unknown.",
    input.prompt,
    "playground",
  );
  await sql`update saas_usage_ledger set prompt_tokens = ${live.promptTokens}, completion_tokens = ${live.completionTokens}, latency_ms = ${live.latencyMs}, ok = ${live.ok}, error = ${live.ok ? null : live.error} where event_key = ${input.eventKey}`;
  if (live.ok && live.output) {
    await sql`insert into saas_messages (project_id, user_id, role, body) values (${input.projectId}, ${userId}, 'assistant', ${live.output})`;
  }
  return {
    ok: live.ok,
    error: live.ok ? null : live.error,
    output: live.output,
    promptTokens: live.promptTokens,
    completionTokens: live.completionTokens,
    latencyMs: live.latencyMs,
    simulated: false as const,
  };
}

export async function inviteMember(userId: string, projectId: number, memberId: string, role: string) {
  await ensureSaas();
  if (role !== "viewer" && role !== "editor") return { ok: false as const, error: "Role must be viewer or editor." };
  if (memberId === userId) return { ok: false as const, error: "You already own this project." };
  const sql = await getSql();
  if (!(await requireRole(sql, userId, projectId, ["owner"]))) return { ok: false as const, error: "Only the owner can invite." };
  const profile = await sql<{ user_id: string }>`select user_id from user_profiles where user_id = ${memberId}`;
  if (!profile[0]) return { ok: false as const, error: "That user id is not an academy profile. No invite was stored." };
  await sql`insert into saas_project_members (project_id, user_id, role) values (${projectId}, ${memberId}, ${role})
    on conflict (project_id, user_id) do update set role = ${role}`;
  await audit(sql, userId, "saas.invite", String(projectId), role);
  return { ok: true as const };
}

export async function saveLaunch(userId: string, input: { projectId: number; landing: string; seoNote: string; campaign: string; checklist: string }) {
  await ensureSaas();
  const sql = await getSql();
  if (!(await requireRole(sql, userId, input.projectId, ["owner", "editor"]))) return { ok: false as const, error: "That project is not editable on your account." };
  await sql`insert into saas_launch_notes (project_id, user_id, landing, seo_note, campaign, checklist)
    values (${input.projectId}, ${userId}, ${input.landing}, ${input.seoNote}, ${input.campaign}, ${input.checklist})
    on conflict (project_id) do update set landing = ${input.landing}, seo_note = ${input.seoNote}, campaign = ${input.campaign}, checklist = ${input.checklist}, updated_at = now()`;
  return { ok: true as const, note: "Saved on the project. Nothing was published externally." };
}

export async function requestDeploy(userId: string, projectId: number, target: string) {
  await ensureSaas();
  const decision = deployDecision(target);
  if (!decision.ok) return { ok: false as const, error: decision.detail };
  const sql = await getSql();
  if (!(await requireRole(sql, userId, projectId, ["owner"]))) return { ok: false as const, error: "Only the owner can request a deploy." };
  await sql`insert into saas_deployments (project_id, user_id, target, status, detail, url) values (${projectId}, ${userId}, ${target}, ${decision.status}, ${decision.detail}, ${null})`;
  await audit(sql, userId, "saas.deploy", String(projectId), decision.status);
  return { ok: true as const, status: decision.status, detail: decision.detail, url: null as null };
}

export async function saveDomain(userId: string, projectId: number, hostname: string) {
  await ensureSaas();
  const host = hostname.toLowerCase();
  if (!validHostname(host)) return { ok: false as const, error: "Enter a hostname such as app.example.com. Nothing was marked active." };
  const sql = await getSql();
  if (!(await requireRole(sql, userId, projectId, ["owner"]))) return { ok: false as const, error: "Only the owner can store a hostname." };
  const detail = "Unverified. No registrar was called and DNS was not checked. Ownership and HTTPS are not claimed.";
  await sql`insert into saas_domains (project_id, user_id, hostname, status, detail) values (${projectId}, ${userId}, ${host}, 'unverified', ${detail})
    on conflict (project_id, hostname) do update set detail = ${detail}, status = 'unverified'`;
  return { ok: true as const, status: "unverified" as const, detail };
}

export async function testIntegration(userId: string, projectId: number, name: string, url: string) {
  await ensureSaas();
  const blocked = unsafeIntegrationUrl(url);
  if (blocked) return { ok: false as const, error: blocked, detail: blocked, status: "refused" as const, output: null };
  const sql = await getSql();
  if (!(await requireRole(sql, userId, projectId, ["owner", "editor"]))) return { ok: false as const, error: "That project is not editable on your account.", detail: "Not sent.", status: "refused" as const, output: null };
  const { safeHttp } = await import("./tools.server");
  const result = await safeHttp("GET", url, "");
  const status = result.ok ? "http_ok" : "http_failed";
  const detail = result.ok ? `HTTP succeeded in ${result.ms ?? "?"} ms. The body was not stored.` : (result.error ?? "The request failed.");
  await sql`insert into saas_integrations (project_id, user_id, name, url, status, detail) values (${projectId}, ${userId}, ${name}, ${url}, ${status}, ${detail})`;
  return { ok: result.ok, status, detail, error: result.ok ? null : detail, output: result.ok ? result.output?.slice(0, 500) ?? "" : null };
}

export async function projectAnalytics(userId: string, projectId: number) {
  await ensureSaas();
  const sql = await getSql();
  if (!(await access(sql, userId, projectId))) return { ok: false as const, error: "That project is not on your account." };
  const window = usageWindow();
  const chats = await sql<{ n: number }>`select count(*)::int as n from saas_usage_ledger where project_id = ${projectId} and ok = true and kind = 'ai_chat' and created_at >= ${window.start}`;
  const failed = await sql<{ n: number }>`select count(*)::int as n from saas_usage_ledger where project_id = ${projectId} and ok = false and created_at >= ${window.start}`;
  const tokens = await sql<{ prompt_tokens: number | null; completion_tokens: number | null }>`select prompt_tokens, completion_tokens from saas_usage_ledger where project_id = ${projectId} and ok = true`;
  const members = await sql<{ n: number }>`select count(*)::int as n from saas_project_members where project_id = ${projectId}`;
  const seats = await sql<{ n: number }>`select count(*)::int as n from saas_test_seats where project_id = ${projectId} and status = 'not_charged'`;
  const summed = sumTokens(tokens.map((row) => ({ prompt: row.prompt_tokens, completion: row.completion_tokens })));
  return {
    ok: true as const,
    window: window.label,
    owner: 1,
    members: n(members[0]?.n),
    successfulChats: n(chats[0]?.n),
    failedChats: n(failed[0]?.n),
    tokens: summed,
    testSeatsNotCharged: n(seats[0]?.n),
    confirmedCharges: null as null,
    recurringRevenue: null as null,
    formula: "Revenue counts confirmed provider charges in the window. There are none. Typed plan prices are excluded.",
  };
}

export async function isolationProbe(userId: string, projectId: number) {
  await ensureSaas();
  const sql = await getSql();
  const role = await access(sql, userId, projectId);
  if (!role) return { ok: true as const, visible: false as const, detail: "This session cannot read that project. The id alone was not trusted." };
  return { ok: true as const, visible: true as const, role, detail: "This session can read the project because it owns it or was invited." };
}

export async function saasOps(userId: string) {
  const { canPerform } = await import("./rules");
  await ensureSaas();
  const sql = await getSql();
  const profile = await sql<{ role: string }>`select role from user_profiles where user_id = ${userId}`;
  if (!profile[0] || (!canPerform(profile[0].role, "admin") && !canPerform(profile[0].role, "review"))) {
    return { ok: false as const, error: "You do not have permission for that action." };
  }
  const projects = await sql<{ n: number }>`select count(*)::int as n from saas_projects`;
  const checked = await sql<{ n: number }>`select count(*)::int as n from saas_projects where status = 'source_checked'`;
  const chats = await sql<{ n: number }>`select count(*)::int as n from saas_usage_ledger where ok = true`;
  const deploys = await sql<{ n: number }>`select count(*)::int as n from saas_deployments where status = 'not_integrated'`;
  return {
    ok: true as const,
    projects: n(projects[0]?.n),
    sourceChecked: n(checked[0]?.n),
    successfulChats: n(chats[0]?.n),
    notIntegratedDeploys: n(deploys[0]?.n),
    confirmedCharges: null as null,
    secrets: "Credential values are not included.",
  };
}
