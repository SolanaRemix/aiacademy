import { f as XAI_CHAT } from "./rules-BOl-910C.mjs";
import { r as getSql } from "./db-L6oPOxyg.mjs";
import { f as V15_SCHOOLS, l as V15_CHALLENGES, p as audit, u as V15_COURSES } from "./seed.server-CF8hwWTW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/saas.server-BZvQi5SR.js
/** Pure SaaS Factory rules. No database, no network, no payment provider. */
var SAAS_TEMPLATES = [
	{
		key: "blank",
		label: "Blank application",
		checked: false,
		note: "A private project with a README. No app is generated."
	},
	{
		key: "ai-chat-saas",
		label: "AI Chat SaaS",
		checked: true,
		note: "Source files plus the in-academy runner. Not a separate deployment."
	},
	{
		key: "ai-agent-saas",
		label: "AI Agent SaaS",
		checked: false,
		note: "Scaffold only. Not build-verified."
	},
	{
		key: "ai-document-saas",
		label: "AI Document Analysis SaaS",
		checked: false,
		note: "Scaffold only. Not build-verified."
	},
	{
		key: "ai-knowledge-saas",
		label: "AI Knowledge Base SaaS",
		checked: false,
		note: "Scaffold only. Not build-verified."
	},
	{
		key: "ai-support-saas",
		label: "AI Customer Support SaaS",
		checked: false,
		note: "Scaffold only. Not build-verified."
	},
	{
		key: "ai-content-saas",
		label: "AI Content Creation SaaS",
		checked: false,
		note: "Scaffold only. Not build-verified."
	},
	{
		key: "ai-automation-saas",
		label: "AI Business Automation SaaS",
		checked: false,
		note: "Scaffold only. Not build-verified."
	},
	{
		key: "ai-compare-saas",
		label: "AI Model Comparison SaaS",
		checked: false,
		note: "Scaffold only. Not build-verified."
	},
	{
		key: "ai-dev-saas",
		label: "AI Developer Assistant SaaS",
		checked: false,
		note: "Scaffold only. Not build-verified."
	},
	{
		key: "ai-enterprise-saas",
		label: "AI Multi-Tenant Enterprise SaaS",
		checked: false,
		note: "Scaffold only. Not build-verified."
	}
];
var DEPLOY_TARGETS = [
	"vercel",
	"netlify",
	"github",
	"container"
];
var PATH_OK = /^[A-Za-z0-9][A-Za-z0-9._/-]{0,80}$/;
function templateByKey(key) {
	return SAAS_TEMPLATES.find((item) => item.key === key) ?? null;
}
function safePath(path) {
	if (!PATH_OK.test(path) || path.includes("..") || path.startsWith("/") || path.endsWith("/")) return false;
	return true;
}
function entitlementAllows(used, quota) {
	if (!Number.isInteger(used) || used < 0) return {
		ok: false,
		reason: "Usage count is not valid."
	};
	if (!Number.isInteger(quota) || quota < 1) return {
		ok: false,
		reason: "Quota is not configured."
	};
	if (used >= quota) return {
		ok: false,
		reason: "Quota reached. No extra request was sent."
	};
	return {
		ok: true,
		reason: "Within the stored quota. This is not a payment."
	};
}
function sourceChecked(files) {
	const paths = new Set(files.map((file) => file.path));
	return [
		"README.md",
		"src/entitlements.ts",
		"src/schema.sql",
		"src/chat-contract.md"
	].every((path) => paths.has(path));
}
function filesFor(template, name) {
	const title = name.replace(/[^\w .'-]+/g, "").slice(0, 80) || "Untitled";
	if (template === "ai-chat-saas") return [
		{
			path: "README.md",
			body: `# ${title}\n\nThis folder is source for an AI chat SaaS starter. It is not a deployment, not a live URL, and not a payment integration.\n\nThe academy runner stores messages for the signed-in owner and calls xAI only when that person presses Send. Quota is an academy counter, not a charge.\n\nTo run this outside the academy you need your own host, your own database, and your own provider key. None of those are included in this export.\n`
		},
		{
			path: "src/entitlements.ts",
			body: `export function entitlementAllows(used: number, quota: number): { ok: boolean; reason: string } {\n  if (!Number.isInteger(used) || used < 0) return { ok: false, reason: "Usage count is not valid." };\n  if (!Number.isInteger(quota) || quota < 1) return { ok: false, reason: "Quota is not configured." };\n  if (used >= quota) return { ok: false, reason: "Quota reached. No extra request was sent." };\n  return { ok: true, reason: "Within the stored quota. This is not a payment." };\n}\n`
		},
		{
			path: "src/schema.sql",
			body: `-- Educational schema for ${title}. The academy does not execute this file.\n-- Apply it yourself on a database you control.\ncreate table if not exists app_messages (\n  id serial primary key,\n  tenant_id text not null,\n  user_id text not null,\n  role text not null,\n  body text not null,\n  created_at timestamptz not null default now()\n);\ncreate index if not exists app_messages_tenant on app_messages (tenant_id, id desc);\n`
		},
		{
			path: "src/chat-contract.md",
			body: `# Chat contract\n\nPOST /api/chat with the session cookie, not a tenant id from the browser alone.\nThe server checks the owner, counts today's successful calls, then calls the provider.\nToken counts are stored only when the provider returns them.\nA browser success message is not a subscription.\n`
		}
	];
	return [{
		path: "README.md",
		body: `# ${title}\n\nTemplate: ${templateByKey(template)?.label ?? "Application"}.\n\nThis is a planning scaffold. It was not compiled, not tested as a running app, and not deployed. Do not describe it as a verified product.\n`
	}];
}
function validHostname(host) {
	return /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(host) && host.length <= 253;
}
function unsafeIntegrationUrl(raw) {
	let url;
	try {
		url = new URL(raw);
	} catch {
		return "That URL could not be read.";
	}
	if (url.protocol !== "https:" && url.protocol !== "http:") return "Only http and https URLs are allowed.";
	if (url.username || url.password) return "Credentials in the URL are refused. The request was not sent.";
	if (/key|token|secret|password/i.test(url.search)) return "The query looks like a secret. The request was not sent.";
	return null;
}
function priceNote(cents) {
	if (cents === null) return "No amount was entered. No provider price was queried.";
	return "You entered this amount. No payment provider returned it, and no card was charged.";
}
function usageWindow(now = /* @__PURE__ */ new Date()) {
	const y = now.getUTCFullYear();
	const m = now.getUTCMonth();
	const d = now.getUTCDate();
	return {
		start: new Date(Date.UTC(y, m, d)).toISOString(),
		end: new Date(Date.UTC(y, m, d + 1)).toISOString(),
		label: "Today · UTC"
	};
}
function sumTokens(rows) {
	let prompt = 0;
	let completion = 0;
	let seen = false;
	for (const row of rows) {
		if (row.prompt === null && row.completion === null) continue;
		seen = true;
		prompt += row.prompt ?? 0;
		completion += row.completion ?? 0;
	}
	if (!seen) return {
		prompt: null,
		completion: null,
		note: "The provider did not return token counts. None were invented."
	};
	return {
		prompt,
		completion,
		note: "Sum of counts the provider returned. This is not a bill."
	};
}
function deployDecision(target) {
	if (!DEPLOY_TARGETS.includes(target)) return {
		ok: false,
		status: "not_integrated",
		detail: "Unknown target. Nothing was deployed."
	};
	return {
		ok: true,
		status: "not_integrated",
		detail: "No hosting credential is connected for student projects. No build was sent, no URL was issued, and no health check ran."
	};
}
var ready = null;
function ensureSaas() {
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
	for (const school of V15_SCHOOLS) await sql`insert into schools (slug, code, title, summary, sort_order) values (${school.slug}, ${school.code}, ${school.title}, ${school.summary}, ${school.sort}) on conflict (slug) do nothing`;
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
	for (const challenge of V15_CHALLENGES) await sql`insert into challenges (slug, title, summary, instructions, deliverable, rubric, tier, auto_rules, sort_order)
      values (${challenge.slug}, ${challenge.title}, ${challenge.summary}, ${challenge.instructions}, ${challenge.deliverable}, ${challenge.rubric}, ${challenge.tier}, ${JSON.stringify(challenge.rules)}, ${challenge.sort})
      on conflict (slug) do nothing`;
}
function n(value) {
	return typeof value === "number" ? value : Number(value ?? 0);
}
async function access(sql, userId, projectId) {
	if ((await sql`select id from saas_projects where id = ${projectId} and user_id = ${userId}`)[0]) return "owner";
	const member = await sql`select role from saas_project_members where project_id = ${projectId} and user_id = ${userId}`;
	if (member[0]?.role === "editor" || member[0]?.role === "viewer") return member[0].role;
	return null;
}
async function saasHome(userId) {
	await ensureSaas();
	const sql = await getSql();
	const school = await sql`select slug, code, title, summary from schools where slug = 'saas-factory'`;
	const courses = await sql`select slug, title, summary, tier, difficulty, minutes from courses where school_slug = 'saas-factory' and published = true order by sort_order`;
	let progress = [];
	if (userId) progress = await sql`select c.slug,
      (select count(*)::int from lessons l join lesson_progress p on p.lesson_id = l.id and p.user_id = ${userId} and p.status = 'completed' where l.course_slug = c.slug) as done,
      (select count(*)::int from lessons l where l.course_slug = c.slug) as total,
      exists(select 1 from enrollments e where e.user_id = ${userId} and e.course_slug = c.slug) as enrolled
      from courses c where c.school_slug = 'saas-factory' and c.published = true order by c.sort_order`;
	return {
		school: school[0] ?? null,
		courses,
		progress,
		templates: SAAS_TEMPLATE_PUBLIC,
		note: "One starter runs inside the academy. Nothing here deploys, charges a card, or invents revenue."
	};
}
var SAAS_TEMPLATE_PUBLIC = [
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
	"ai-enterprise-saas"
].map((key) => {
	const item = templateByKey(key);
	return {
		key,
		label: item?.label ?? key,
		checked: item?.checked ?? false,
		note: item?.note ?? ""
	};
});
async function saasDesk(userId) {
	await ensureSaas();
	const sql = await getSql();
	return {
		projects: await sql`select id, name, template_key, status, updated_at::text as updated_at from saas_projects where user_id = ${userId} order by id desc`,
		shared: await sql`select p.id, p.name, p.template_key, p.status, m.role from saas_project_members m join saas_projects p on p.id = m.project_id where m.user_id = ${userId} order by p.id desc`,
		templates: SAAS_TEMPLATE_PUBLIC
	};
}
async function createProject(userId, input) {
	await ensureSaas();
	const template = templateByKey(input.template);
	if (!template) return {
		ok: false,
		error: "Unknown template."
	};
	const sql = await getSql();
	if (n((await sql`select count(*)::int as n from saas_projects where user_id = ${userId}`)[0]?.n) >= 8) return {
		ok: false,
		error: "Project limit is 8. Export one you own before creating another."
	};
	const files = filesFor(template.key, input.name);
	const status = template.checked && sourceChecked(files) ? "source_checked" : "scaffold";
	const id = (await sql`insert into saas_projects (user_id, name, template_key, summary, status, visibility) values (${userId}, ${input.name}, ${template.key}, ${input.summary}, ${status}, 'private') returning id`)[0]?.id ?? 0;
	for (const file of files) await sql`insert into saas_project_files (project_id, user_id, path, body) values (${id}, ${userId}, ${file.path}, ${file.body})`;
	await audit(sql, userId, "saas.create", String(id), status);
	return {
		ok: true,
		id,
		status,
		checked: status === "source_checked"
	};
}
async function readProject(userId, projectId) {
	await ensureSaas();
	const sql = await getSql();
	const role = await access(sql, userId, projectId);
	if (!role) return null;
	const project = (await sql`select id, user_id, name, template_key, summary, status, visibility from saas_projects where id = ${projectId}`)[0];
	if (!project) return null;
	const files = await sql`select path, body, updated_at::text as updated_at from saas_project_files where project_id = ${projectId} order by path`;
	const versions = await sql`select id, note, created_at::text as created_at from saas_project_versions where project_id = ${projectId} order by id desc limit 12`;
	const idea = await sql`select customers, problem, competitors, mvp, stories, acceptance, roadmap, infra_note, suggestion, suggestion_model from saas_ideas where project_id = ${projectId}`;
	const plans = await sql`select id, name, interval_key, price_cents, price_note, features, chat_quota, active from saas_plans where project_id = ${projectId} order by id`;
	const seats = await sql`select id, label, status, detail from saas_test_seats where project_id = ${projectId} order by id desc limit 20`;
	const checkouts = await sql`select id, status, detail from saas_checkout_requests where project_id = ${projectId} order by id desc limit 10`;
	const messages = await sql`select id, role, body from saas_messages where project_id = ${projectId} order by id desc limit 30`;
	const deployments = await sql`select id, target, status, detail, url from saas_deployments where project_id = ${projectId} order by id desc limit 8`;
	const domains = await sql`select id, hostname, status, detail from saas_domains where project_id = ${projectId} order by id desc`;
	const integrations = await sql`select id, name, url, status, detail from saas_integrations where project_id = ${projectId} order by id desc limit 8`;
	const launch = await sql`select landing, seo_note, campaign, checklist from saas_launch_notes where project_id = ${projectId}`;
	const members = await sql`select user_id, role from saas_project_members where project_id = ${projectId}`;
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
		revenue: null,
		revenueNote: "No confirmed charge. Revenue is not estimated."
	};
}
async function quotaState(sql, projectId) {
	const quota = n((await sql`select chat_quota from saas_plans where project_id = ${projectId} and active = true order by id desc limit 1`)[0]?.chat_quota) || 5;
	const window = usageWindow();
	const used = n((await sql`select count(*)::int as n from saas_usage_ledger where project_id = ${projectId} and ok = true and kind = 'ai_chat' and created_at >= ${window.start} and created_at < ${window.end}`)[0]?.n);
	return {
		used,
		quota,
		label: window.label,
		reason: entitlementAllows(used, quota).reason
	};
}
async function requireRole(sql, userId, projectId, allowed) {
	const role = await access(sql, userId, projectId);
	if (!role || !allowed.includes(role)) return null;
	return role;
}
async function saveFile(userId, input) {
	await ensureSaas();
	if (!safePath(input.path)) return {
		ok: false,
		error: "That path is not allowed."
	};
	if (input.body.length > 6e4) return {
		ok: false,
		error: "A file is limited to 60,000 characters."
	};
	const sql = await getSql();
	if (!await requireRole(sql, userId, input.projectId, ["owner", "editor"])) return {
		ok: false,
		error: "That project is not editable on your account."
	};
	const count = await sql`select count(*)::int as n from saas_project_files where project_id = ${input.projectId}`;
	if (!(await sql`select id from saas_project_files where project_id = ${input.projectId} and path = ${input.path}`)[0] && n(count[0]?.n) >= 30) return {
		ok: false,
		error: "File limit is 30."
	};
	const owner = await sql`select user_id from saas_projects where id = ${input.projectId}`;
	await sql`insert into saas_project_files (project_id, user_id, path, body) values (${input.projectId}, ${owner[0]?.user_id ?? userId}, ${input.path}, ${input.body})
    on conflict (project_id, path) do update set body = ${input.body}, updated_at = now()`;
	await refreshStatus(sql, input.projectId);
	return { ok: true };
}
async function refreshStatus(sql, projectId) {
	const files = await sql`select path from saas_project_files where project_id = ${projectId}`;
	await sql`update saas_projects set status = ${templateByKey((await sql`select template_key from saas_projects where id = ${projectId}`)[0]?.template_key ?? "")?.checked && sourceChecked(files) ? "source_checked" : "scaffold"}, updated_at = now() where id = ${projectId}`;
}
async function saveVersion(userId, projectId, note) {
	await ensureSaas();
	const sql = await getSql();
	if (!await requireRole(sql, userId, projectId, ["owner"])) return {
		ok: false,
		error: "Only the owner can snapshot."
	};
	const files = await sql`select path, body from saas_project_files where project_id = ${projectId} order by path`;
	const snapshot = JSON.stringify(files);
	if (snapshot.length > 4e5) return {
		ok: false,
		error: "The snapshot is too large. Remove a file first."
	};
	if (n((await sql`select count(*)::int as n from saas_project_versions where project_id = ${projectId}`)[0]?.n) >= 20) return {
		ok: false,
		error: "Version limit is 20."
	};
	await sql`insert into saas_project_versions (project_id, user_id, note, snapshot) values (${projectId}, ${userId}, ${note}, ${snapshot})`;
	return { ok: true };
}
async function restoreVersion(userId, projectId, versionId) {
	await ensureSaas();
	const sql = await getSql();
	if (!await requireRole(sql, userId, projectId, ["owner"])) return {
		ok: false,
		error: "Only the owner can restore."
	};
	const rows = await sql`select snapshot from saas_project_versions where id = ${versionId} and project_id = ${projectId} and user_id = ${userId}`;
	if (!rows[0]) return {
		ok: false,
		error: "That version is not on this project."
	};
	const files = JSON.parse(rows[0].snapshot);
	if (!Array.isArray(files) || files.some((file) => !safePath(file.path))) return {
		ok: false,
		error: "The snapshot could not be restored."
	};
	await sql`delete from saas_project_files where project_id = ${projectId}`;
	const owner = await sql`select user_id from saas_projects where id = ${projectId}`;
	for (const file of files) await sql`insert into saas_project_files (project_id, user_id, path, body) values (${projectId}, ${owner[0]?.user_id ?? userId}, ${file.path}, ${file.body})`;
	await refreshStatus(sql, projectId);
	await audit(sql, userId, "saas.restore", String(projectId), String(versionId));
	return { ok: true };
}
async function exportProject(userId, projectId) {
	const project = await readProject(userId, projectId);
	if (!project) return {
		ok: false,
		error: "That project is not on your account."
	};
	return {
		ok: true,
		filename: `${project.project.name.replace(/[^\w.-]+/g, "-") || "project"}-source.json`,
		files: project.files.map((file) => ({
			path: file.path,
			body: file.body
		})),
		note: "Secrets are not included. This archive is not a deployment."
	};
}
async function saveIdea(userId, input) {
	await ensureSaas();
	const sql = await getSql();
	if (!await requireRole(sql, userId, input.projectId, ["owner", "editor"])) return {
		ok: false,
		error: "That project is not editable on your account."
	};
	await sql`insert into saas_ideas (project_id, user_id, customers, problem, competitors, mvp, stories, acceptance, roadmap, infra_note)
    values (${input.projectId}, ${userId}, ${input.customers}, ${input.problem}, ${input.competitors}, ${input.mvp}, ${input.stories}, ${input.acceptance}, ${input.roadmap}, ${input.infraNote})
    on conflict (project_id) do update set customers = ${input.customers}, problem = ${input.problem}, competitors = ${input.competitors}, mvp = ${input.mvp}, stories = ${input.stories}, acceptance = ${input.acceptance}, roadmap = ${input.roadmap}, infra_note = ${input.infraNote}, updated_at = now()`;
	return {
		ok: true,
		note: "Stored. Competitor text is your note, not a measured market."
	};
}
async function suggestIdea(userId, projectId) {
	await ensureSaas();
	const sql = await getSql();
	if (!await requireRole(sql, userId, projectId, ["owner", "editor"])) return {
		ok: false,
		error: "That project is not editable on your account."
	};
	const idea = await sql`select customers, problem, mvp from saas_ideas where project_id = ${projectId}`;
	if (!idea[0]?.problem) return {
		ok: false,
		error: "Write the problem first. No model was called."
	};
	const { callProvider } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	const live = await callProvider(sql, userId, "xai", "grok-4.5", "You are a product coach inside an academy. Give a short suggestion. Do not invent market sizes, customer counts, competitor share, or revenue. If a fact is missing, say unknown. Label the reply as a suggestion, not research.", `Customer notes:\n${idea[0].customers}\n\nProblem:\n${idea[0].problem}\n\nMVP notes:\n${idea[0].mvp}`, "playground");
	if (!live.ok || !live.output) return {
		ok: false,
		error: live.error ?? "No suggestion was returned.",
		suggestion: null
	};
	await sql`update saas_ideas set suggestion = ${live.output}, suggestion_model = ${"grok-4.5"}, updated_at = now() where project_id = ${projectId}`;
	return {
		ok: true,
		suggestion: live.output,
		model: "grok-4.5",
		label: "Suggestion from the model. Not market research.",
		latencyMs: live.latencyMs
	};
}
async function savePlan(userId, input) {
	await ensureSaas();
	if (![
		"month",
		"year",
		"none"
	].includes(input.interval)) return {
		ok: false,
		error: "Interval must be month, year, or none."
	};
	if (!Number.isInteger(input.chatQuota) || input.chatQuota < 1 || input.chatQuota > 40) return {
		ok: false,
		error: "Chat quota must be an integer from 1 to 40."
	};
	if (input.priceCents !== null && (!Number.isInteger(input.priceCents) || input.priceCents < 0 || input.priceCents > 1e6)) return {
		ok: false,
		error: "Price cents must be empty or an integer from 0 to 1000000. No charge was created."
	};
	const sql = await getSql();
	if (!await requireRole(sql, userId, input.projectId, ["owner"])) return {
		ok: false,
		error: "Only the owner can edit plans."
	};
	if (n((await sql`select count(*)::int as n from saas_plans where project_id = ${input.projectId}`)[0]?.n) >= 6) return {
		ok: false,
		error: "Plan limit is 6."
	};
	if (input.active) await sql`update saas_plans set active = false where project_id = ${input.projectId}`;
	const note = priceNote(input.priceCents);
	await sql`insert into saas_plans (project_id, user_id, name, interval_key, price_cents, price_note, features, chat_quota, active)
    values (${input.projectId}, ${userId}, ${input.name}, ${input.interval}, ${input.priceCents}, ${note}, ${input.features}, ${input.chatQuota}, ${input.active})`;
	return {
		ok: true,
		priceNote: note
	};
}
async function addSeat(userId, projectId, label, planId) {
	await ensureSaas();
	const sql = await getSql();
	if (!await requireRole(sql, userId, projectId, ["owner"])) return {
		ok: false,
		error: "Only the owner can add a test seat."
	};
	if (n((await sql`select count(*)::int as n from saas_test_seats where project_id = ${projectId}`)[0]?.n) >= 20) return {
		ok: false,
		error: "Test seat limit is 20."
	};
	const detail = "Test label only. Not a customer payment. Status is not charged.";
	await sql`insert into saas_test_seats (project_id, user_id, label, plan_id, status, detail) values (${projectId}, ${userId}, ${label}, ${planId}, 'not_charged', ${detail})`;
	return {
		ok: true,
		status: "not_charged",
		detail
	};
}
async function requestProductCheckout(userId, projectId, planId) {
	await ensureSaas();
	const sql = await getSql();
	if (!await requireRole(sql, userId, projectId, ["owner"])) return {
		ok: false,
		error: "Only the owner can request checkout."
	};
	if (!(await sql`select id from saas_plans where id = ${planId} and project_id = ${projectId}`)[0]) return {
		ok: false,
		error: "That plan is not on this project."
	};
	const detail = "No payment provider is connected to this student product. No card was collected and no subscription was activated. The academy plan checkout is a separate switch and was not used.";
	await sql`insert into saas_checkout_requests (project_id, user_id, plan_id, status, detail) values (${projectId}, ${userId}, ${planId}, 'not_connected', ${detail})`;
	await audit(sql, userId, "saas.checkout", String(projectId), "not_connected");
	return {
		ok: true,
		status: "not_connected",
		detail
	};
}
async function sendChat(userId, input) {
	await ensureSaas();
	if (!XAI_CHAT.has(input.model)) return {
		ok: false,
		error: "Choose a live xAI chat model. No substitute was called."
	};
	if (!/^[a-zA-Z0-9_-]{8,80}$/.test(input.eventKey)) return {
		ok: false,
		error: "Event key is not valid. The model was not called."
	};
	const sql = await getSql();
	if (!await requireRole(sql, userId, input.projectId, ["owner", "editor"])) return {
		ok: false,
		error: "That project is not editable on your account."
	};
	if (!(await sql`insert into saas_usage_ledger (project_id, user_id, event_key, kind, provider, model, prompt_tokens, completion_tokens, latency_ms, ok, error)
    values (${input.projectId}, ${userId}, ${input.eventKey}, 'ai_chat', 'xai', ${input.model}, ${null}, ${null}, ${null}, ${false}, ${"in_flight"})
    on conflict (event_key) do nothing returning id`)[0]) return {
		ok: false,
		error: "That event was already recorded. The model was not called again."
	};
	const quota = await quotaState(sql, input.projectId);
	const gate = entitlementAllows(quota.used, quota.quota);
	if (!gate.ok) {
		await sql`update saas_usage_ledger set error = ${gate.reason} where event_key = ${input.eventKey}`;
		return {
			ok: false,
			error: gate.reason
		};
	}
	if (n((await sql`select count(*)::int as n from saas_messages where project_id = ${input.projectId}`)[0]?.n) >= 100) {
		await sql`update saas_usage_ledger set error = ${"message_limit"} where event_key = ${input.eventKey}`;
		return {
			ok: false,
			error: "Message limit is 100. Export the project. The model was not called."
		};
	}
	await sql`insert into saas_messages (project_id, user_id, role, body) values (${input.projectId}, ${userId}, 'user', ${input.prompt})`;
	const { callProvider } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	const live = await callProvider(sql, userId, "xai", input.model, "You are the in-academy chat starter. Answer the user. Do not invent prices, customers, or a claim that a payment or deployment succeeded. If you do not know, say unknown.", input.prompt, "playground");
	await sql`update saas_usage_ledger set prompt_tokens = ${live.promptTokens}, completion_tokens = ${live.completionTokens}, latency_ms = ${live.latencyMs}, ok = ${live.ok}, error = ${live.ok ? null : live.error} where event_key = ${input.eventKey}`;
	if (live.ok && live.output) await sql`insert into saas_messages (project_id, user_id, role, body) values (${input.projectId}, ${userId}, 'assistant', ${live.output})`;
	return {
		ok: live.ok,
		error: live.ok ? null : live.error,
		output: live.output,
		promptTokens: live.promptTokens,
		completionTokens: live.completionTokens,
		latencyMs: live.latencyMs,
		simulated: false
	};
}
async function inviteMember(userId, projectId, memberId, role) {
	await ensureSaas();
	if (role !== "viewer" && role !== "editor") return {
		ok: false,
		error: "Role must be viewer or editor."
	};
	if (memberId === userId) return {
		ok: false,
		error: "You already own this project."
	};
	const sql = await getSql();
	if (!await requireRole(sql, userId, projectId, ["owner"])) return {
		ok: false,
		error: "Only the owner can invite."
	};
	if (!(await sql`select user_id from user_profiles where user_id = ${memberId}`)[0]) return {
		ok: false,
		error: "That user id is not an academy profile. No invite was stored."
	};
	await sql`insert into saas_project_members (project_id, user_id, role) values (${projectId}, ${memberId}, ${role})
    on conflict (project_id, user_id) do update set role = ${role}`;
	await audit(sql, userId, "saas.invite", String(projectId), role);
	return { ok: true };
}
async function saveLaunch(userId, input) {
	await ensureSaas();
	const sql = await getSql();
	if (!await requireRole(sql, userId, input.projectId, ["owner", "editor"])) return {
		ok: false,
		error: "That project is not editable on your account."
	};
	await sql`insert into saas_launch_notes (project_id, user_id, landing, seo_note, campaign, checklist)
    values (${input.projectId}, ${userId}, ${input.landing}, ${input.seoNote}, ${input.campaign}, ${input.checklist})
    on conflict (project_id) do update set landing = ${input.landing}, seo_note = ${input.seoNote}, campaign = ${input.campaign}, checklist = ${input.checklist}, updated_at = now()`;
	return {
		ok: true,
		note: "Saved on the project. Nothing was published externally."
	};
}
async function requestDeploy(userId, projectId, target) {
	await ensureSaas();
	const decision = deployDecision(target);
	if (!decision.ok) return {
		ok: false,
		error: decision.detail
	};
	const sql = await getSql();
	if (!await requireRole(sql, userId, projectId, ["owner"])) return {
		ok: false,
		error: "Only the owner can request a deploy."
	};
	await sql`insert into saas_deployments (project_id, user_id, target, status, detail, url) values (${projectId}, ${userId}, ${target}, ${decision.status}, ${decision.detail}, ${null})`;
	await audit(sql, userId, "saas.deploy", String(projectId), decision.status);
	return {
		ok: true,
		status: decision.status,
		detail: decision.detail,
		url: null
	};
}
async function saveDomain(userId, projectId, hostname) {
	await ensureSaas();
	const host = hostname.toLowerCase();
	if (!validHostname(host)) return {
		ok: false,
		error: "Enter a hostname such as app.example.com. Nothing was marked active."
	};
	const sql = await getSql();
	if (!await requireRole(sql, userId, projectId, ["owner"])) return {
		ok: false,
		error: "Only the owner can store a hostname."
	};
	const detail = "Unverified. No registrar was called and DNS was not checked. Ownership and HTTPS are not claimed.";
	await sql`insert into saas_domains (project_id, user_id, hostname, status, detail) values (${projectId}, ${userId}, ${host}, 'unverified', ${detail})
    on conflict (project_id, hostname) do update set detail = ${detail}, status = 'unverified'`;
	return {
		ok: true,
		status: "unverified",
		detail
	};
}
async function testIntegration(userId, projectId, name, url) {
	await ensureSaas();
	const blocked = unsafeIntegrationUrl(url);
	if (blocked) return {
		ok: false,
		error: blocked,
		detail: blocked,
		status: "refused",
		output: null
	};
	const sql = await getSql();
	if (!await requireRole(sql, userId, projectId, ["owner", "editor"])) return {
		ok: false,
		error: "That project is not editable on your account.",
		detail: "Not sent.",
		status: "refused",
		output: null
	};
	const { safeHttp } = await import("./tools.server-pau-aPiC.mjs").then((n) => n.i).then((n) => n.i);
	const result = await safeHttp("GET", url, "");
	const status = result.ok ? "http_ok" : "http_failed";
	const detail = result.ok ? `HTTP succeeded in ${result.ms ?? "?"} ms. The body was not stored.` : result.error ?? "The request failed.";
	await sql`insert into saas_integrations (project_id, user_id, name, url, status, detail) values (${projectId}, ${userId}, ${name}, ${url}, ${status}, ${detail})`;
	return {
		ok: result.ok,
		status,
		detail,
		error: result.ok ? null : detail,
		output: result.ok ? result.output?.slice(0, 500) ?? "" : null
	};
}
async function projectAnalytics(userId, projectId) {
	await ensureSaas();
	const sql = await getSql();
	if (!await access(sql, userId, projectId)) return {
		ok: false,
		error: "That project is not on your account."
	};
	const window = usageWindow();
	const chats = await sql`select count(*)::int as n from saas_usage_ledger where project_id = ${projectId} and ok = true and kind = 'ai_chat' and created_at >= ${window.start}`;
	const failed = await sql`select count(*)::int as n from saas_usage_ledger where project_id = ${projectId} and ok = false and created_at >= ${window.start}`;
	const tokens = await sql`select prompt_tokens, completion_tokens from saas_usage_ledger where project_id = ${projectId} and ok = true`;
	const members = await sql`select count(*)::int as n from saas_project_members where project_id = ${projectId}`;
	const seats = await sql`select count(*)::int as n from saas_test_seats where project_id = ${projectId} and status = 'not_charged'`;
	const summed = sumTokens(tokens.map((row) => ({
		prompt: row.prompt_tokens,
		completion: row.completion_tokens
	})));
	return {
		ok: true,
		window: window.label,
		owner: 1,
		members: n(members[0]?.n),
		successfulChats: n(chats[0]?.n),
		failedChats: n(failed[0]?.n),
		tokens: summed,
		testSeatsNotCharged: n(seats[0]?.n),
		confirmedCharges: null,
		recurringRevenue: null,
		formula: "Revenue counts confirmed provider charges in the window. There are none. Typed plan prices are excluded."
	};
}
async function isolationProbe(userId, projectId) {
	await ensureSaas();
	const role = await access(await getSql(), userId, projectId);
	if (!role) return {
		ok: true,
		visible: false,
		detail: "This session cannot read that project. The id alone was not trusted."
	};
	return {
		ok: true,
		visible: true,
		role,
		detail: "This session can read the project because it owns it or was invited."
	};
}
async function saasOps(userId) {
	const { canPerform } = await import("./rules-BOl-910C.mjs").then((n) => n.z).then((n) => n.k);
	await ensureSaas();
	const sql = await getSql();
	const profile = await sql`select role from user_profiles where user_id = ${userId}`;
	if (!profile[0] || !canPerform(profile[0].role, "admin") && !canPerform(profile[0].role, "review")) return {
		ok: false,
		error: "You do not have permission for that action."
	};
	const projects = await sql`select count(*)::int as n from saas_projects`;
	const checked = await sql`select count(*)::int as n from saas_projects where status = 'source_checked'`;
	const chats = await sql`select count(*)::int as n from saas_usage_ledger where ok = true`;
	const deploys = await sql`select count(*)::int as n from saas_deployments where status = 'not_integrated'`;
	return {
		ok: true,
		projects: n(projects[0]?.n),
		sourceChecked: n(checked[0]?.n),
		successfulChats: n(chats[0]?.n),
		notIntegratedDeploys: n(deploys[0]?.n),
		confirmedCharges: null,
		secrets: "Credential values are not included."
	};
}
//#endregion
export { addSeat, createProject, ensureSaas, exportProject, inviteMember, isolationProbe, projectAnalytics, readProject, requestDeploy, requestProductCheckout, restoreVersion, saasDesk, saasHome, saasOps, saveDomain, saveFile, saveIdea, saveLaunch, savePlan, saveVersion, sendChat, suggestIdea, testIntegration };
