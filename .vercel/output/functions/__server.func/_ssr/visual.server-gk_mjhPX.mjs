import { c as __exportAll } from "./ssr.mjs";
import { C as firstNode, I as reviewGraph, R as stepNode, d as TEMPLATES, g as canPerform, h as advance } from "./rules-GUzs3zQO.mjs";
import { r as getSql } from "./db-CBYGcmj9.mjs";
import { m as ensureSeeded, p as audit } from "./seed.server-BptjUrh-.mjs";
import { a as rankEmbedded, i as EMBED_MODEL, n as callProvider } from "./agents.server-BhCxkvHp.mjs";
import { n as execTool, r as tokenHash, t as ensureProduction } from "./tools.server-yBjr8VXo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/visual.server-gk_mjhPX.js
var visual_server_exports = /* @__PURE__ */ __exportAll({
	addReview: () => addReview,
	commentVisual: () => commentVisual,
	compareVisual: () => compareVisual,
	installListing: () => installListing,
	inviteCollaborator: () => inviteCollaborator,
	marketplace: () => marketplace,
	previewPublished: () => previewPublished,
	previewTemplate: () => previewTemplate,
	publishVisual: () => publishVisual,
	readVisual: () => readVisual,
	receiveWebhook: () => receiveWebhook,
	requestDeploy: () => requestDeploy,
	restoreVersion: () => restoreVersion,
	reviewListing: () => reviewListing,
	runDueSchedules: () => runDueSchedules,
	runVisual: () => runVisual,
	saveVisual: () => saveVisual,
	saveVisualTest: () => saveVisualTest,
	stopVisual: () => stopVisual,
	uninstallVisual: () => uninstallVisual,
	visualDesk: () => visualDesk
});
function n(value) {
	return typeof value === "number" ? value : Number(value ?? 0);
}
var marketSeed = null;
async function ensureVisualSchema(sql) {
	await sql`create table if not exists visual_workflows (
    id serial primary key,
    user_id text not null,
    name text not null,
    description text not null default '',
    version integer not null default 1,
    graph text not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  )`;
	await sql`create table if not exists visual_workflow_versions (
    id serial primary key,
    workflow_id integer not null references visual_workflows (id) on delete cascade,
    user_id text not null,
    version integer not null,
    graph text not null,
    note text not null default '',
    created_at timestamptz not null default now(),
    unique (workflow_id, version)
  )`;
	await sql`create table if not exists visual_runs (
    id serial primary key,
    workflow_id integer not null references visual_workflows (id) on delete cascade,
    user_id text not null,
    version integer not null,
    status text not null,
    input text not null,
    output text,
    approved text not null default '[]',
    created_at timestamptz not null default now()
  )`;
	await sql`create table if not exists visual_run_steps (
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
  )`;
	await sql`create table if not exists marketplace_listings (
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
    price_cents integer not null default 0,
    level text not null default 'beginner',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  )`;
	await sql`create table if not exists marketplace_versions (
    id serial primary key,
    listing_id integer not null references marketplace_listings (id) on delete cascade,
    version integer not null,
    graph text not null,
    notes text not null,
    created_at timestamptz not null default now(),
    unique (listing_id, version)
  )`;
	await sql`create table if not exists marketplace_installs (
    id serial primary key,
    listing_id integer not null references marketplace_listings (id),
    listing_version integer not null,
    user_id text not null,
    workflow_id integer not null references visual_workflows (id) on delete cascade,
    created_at timestamptz not null default now()
  )`;
	await sql`create table if not exists marketplace_reviews (
    id serial primary key,
    listing_id integer not null references marketplace_listings (id) on delete cascade,
    user_id text not null,
    rating integer not null,
    body text not null,
    created_at timestamptz not null default now(),
    unique (listing_id, user_id)
  )`;
	await sql`create table if not exists visual_collaborators (
    workflow_id integer not null references visual_workflows (id) on delete cascade,
    user_id text not null,
    role text not null,
    primary key (workflow_id, user_id)
  )`;
	await sql`create table if not exists visual_comments (
    id serial primary key,
    workflow_id integer not null references visual_workflows (id) on delete cascade,
    user_id text not null,
    node_id text not null,
    body text not null,
    created_at timestamptz not null default now()
  )`;
	await sql`create table if not exists visual_security_reviews (
    id serial primary key,
    workflow_id integer references visual_workflows (id) on delete cascade,
    user_id text not null,
    findings text not null,
    blocked boolean not null,
    created_at timestamptz not null default now()
  )`;
	await sql`create table if not exists deployment_requests (
    id serial primary key,
    workflow_id integer not null references visual_workflows (id) on delete cascade,
    user_id text not null,
    target text not null,
    status text not null,
    detail text not null,
    created_at timestamptz not null default now()
  )`;
	await sql`create table if not exists visual_tests (
    id serial primary key,
    workflow_id integer not null references visual_workflows (id) on delete cascade,
    user_id text not null,
    name text not null,
    prompt text not null,
    created_at timestamptz not null default now()
  )`;
}
async function ensureMarket(sql) {
	await ensureVisualSchema(sql);
	marketSeed ??= (async () => {
		for (const item of TEMPLATES) {
			const graph = JSON.stringify(item.graph);
			await sql`insert into marketplace_listings (slug, owner_user_id, name, description, category, graph, status, version, verified, limitations, permissions, level)
        values (${item.slug}, 'academy', ${item.name}, ${item.description}, ${item.category}, ${graph}, 'published', 1, false, ${item.limitations}, ${item.permissions}, ${item.slug === "research-team" || item.slug === "software-team" || item.slug === "automation-team" ? "advanced" : "beginner"})
        on conflict (slug) do nothing`;
		}
	})().catch((error) => {
		marketSeed = null;
		throw error;
	});
	await marketSeed;
}
async function db() {
	const sql = await getSql();
	await ensureMarket(sql);
	await ensureProduction(sql);
	return sql;
}
function parseGraph(raw) {
	try {
		const value = JSON.parse(raw);
		if (!value || !Array.isArray(value.nodes) || !Array.isArray(value.edges)) return null;
		return value;
	} catch {
		return null;
	}
}
async function roleFor(sql, userId, workflowId, need) {
	const rows = await sql`select user_id from visual_workflows where id = ${workflowId}`;
	if (!rows[0]) return null;
	if (rows[0].user_id === userId) return "owner";
	const role = (await sql`select role from visual_collaborators where workflow_id = ${workflowId} and user_id = ${userId}`)[0]?.role;
	if (!role) return null;
	if (need === "view" && [
		"editor",
		"reviewer",
		"viewer"
	].includes(role)) return role;
	if (need === "comment" && ["editor", "reviewer"].includes(role)) return role;
	if (need === "edit" && role === "editor") return "editor";
	return null;
}
async function visualDesk(userId) {
	const sql = await db();
	await ensureSeeded();
	return {
		workflows: await sql`select id, name, version, updated_at::text as updated_at from visual_workflows where user_id = ${userId} or id in (select workflow_id from visual_collaborators where user_id = ${userId}) order by updated_at desc`,
		collections: await sql`select id, name from knowledge_collections where user_id = ${userId} order by id desc`,
		templates: TEMPLATES.map((item) => ({
			slug: item.slug,
			name: item.name,
			category: item.category
		}))
	};
}
async function readVisual(userId, workflowId) {
	const sql = await db();
	await ensureSeeded();
	const access = await roleFor(sql, userId, workflowId, "view");
	if (!access) return null;
	const rows = await sql`select id, user_id, name, description, version, graph from visual_workflows where id = ${workflowId}`;
	const graph = rows[0] ? parseGraph(rows[0].graph) : null;
	if (!rows[0] || !graph) return null;
	const runs = await sql`select id, status, input, output, created_at::text as created_at from visual_runs where workflow_id = ${workflowId} and user_id = ${rows[0].user_id} order by id desc limit 8`;
	const steps = runs[0] ? await sql`select node_id, status, output, error, latency_ms, prompt_tokens, completion_tokens, provider, model from visual_run_steps where run_id = ${runs[0].id} order by id` : [];
	const comments = await sql`select id, node_id, body, user_id from visual_comments where workflow_id = ${workflowId} order by id desc limit 20`;
	const versions = await sql`select version, note from visual_workflow_versions where workflow_id = ${workflowId} order by version desc`;
	const collaborators = await sql`select user_id, role from visual_collaborators where workflow_id = ${workflowId}`;
	const tests = await sql`select id, name, prompt from visual_tests where workflow_id = ${workflowId} and user_id = ${userId} order by id desc limit 12`;
	const deploys = await sql`select id, status, detail, created_at::text as created_at from deployment_requests where workflow_id = ${workflowId} order by id desc limit 6`;
	const installed = await sql`select 1 from marketplace_installs where workflow_id = ${workflowId} and user_id = ${userId}`;
	return {
		workflow: {
			...rows[0],
			graph
		},
		access,
		review: reviewGraph(graph),
		runs,
		steps,
		comments,
		versions,
		collaborators,
		tests,
		deploys,
		installed: Boolean(installed[0])
	};
}
async function saveVisual(userId, input) {
	const review = reviewGraph(input.graph);
	const critical = review.findings.filter((item) => item.severity === "critical");
	if (critical.length) return {
		ok: false,
		error: critical[0]?.message ?? "The graph is not safe to store.",
		review
	};
	const sql = await db();
	await ensureSeeded();
	const encoded = JSON.stringify(input.graph);
	if (encoded.length > 2e4) return {
		ok: false,
		error: "The graph is too large."
	};
	let id = input.id;
	if (id) {
		if (!await roleFor(sql, userId, id, "edit")) return {
			ok: false,
			error: "You cannot edit that workflow."
		};
		const version = n((await sql`select version, graph from visual_workflows where id = ${id}`)[0]?.version) + 1;
		await sql`update visual_workflows set name = ${input.name}, description = ${input.description}, graph = ${encoded}, version = ${version}, updated_at = now() where id = ${id}`;
		await sql`insert into visual_workflow_versions (workflow_id, user_id, version, graph, note) values (${id}, ${userId}, ${version}, ${encoded}, 'Saved from the visual editor.')`;
	} else {
		id = (await sql`insert into visual_workflows (user_id, name, description, version, graph) values (${userId}, ${input.name}, ${input.description}, 1, ${encoded}) returning id`)[0]?.id ?? null;
		if (id) await sql`insert into visual_workflow_versions (workflow_id, user_id, version, graph, note) values (${id}, ${userId}, 1, ${encoded}, 'Created.')`;
	}
	if (!id) return {
		ok: false,
		error: "The workflow could not be saved."
	};
	await sql`insert into visual_security_reviews (workflow_id, user_id, findings, blocked) values (${id}, ${userId}, ${JSON.stringify(review.findings)}, ${review.blocked})`;
	await audit(sql, userId, "visual.save", String(id), review.blocked ? "blocked" : "ready");
	return {
		ok: true,
		id,
		review
	};
}
async function runVisual(userId, input) {
	const sql = await db();
	await ensureSeeded();
	if (!await roleFor(sql, userId, input.workflowId, "edit")) return {
		ok: false,
		error: "You cannot run that workflow."
	};
	const row = await sql`select version, graph, user_id from visual_workflows where id = ${input.workflowId}`;
	const graph = row[0] ? parseGraph(row[0].graph) : null;
	if (!row[0] || !graph) return {
		ok: false,
		error: "That workflow has no readable graph."
	};
	const review = reviewGraph(graph);
	if (review.blocked) return {
		ok: false,
		error: "Security checks failed. The run was not started.",
		review
	};
	let run = (await sql`select id, input, approved from visual_runs where workflow_id = ${input.workflowId} and status = 'paused' order by id desc limit 1`)[0];
	const approved = new Set(run ? JSON.parse(run.approved || "[]") : []);
	if (input.approveNodeId) approved.add(input.approveNodeId);
	if (!run) run = (await sql`insert into visual_runs (workflow_id, user_id, version, status, input, approved) values (${input.workflowId}, ${userId}, ${row[0].version}, 'running', ${input.prompt}, ${JSON.stringify([...approved])}) returning id, input, approved`)[0];
	else await sql`update visual_runs set status = 'running', approved = ${JSON.stringify([...approved])} where id = ${run.id}`;
	if (!run) return {
		ok: false,
		error: "The run could not start."
	};
	const done = await sql`select node_id, status, output from visual_run_steps where run_id = ${run.id} order by id`;
	const finished = new Map(done.filter((step) => step.status !== "paused").map((step) => [step.node_id, step.output]));
	let current = firstNode(graph);
	let text = run.input;
	let calls = done.filter((step) => step.status === "live_ok").length;
	let guard = 0;
	while (current && guard < 24) {
		guard += 1;
		if (finished.has(current.id) && current.kind !== "approval") {
			const prior = finished.get(current.id);
			if (prior) text = prior;
			const port = done.find((step) => step.node_id === current?.id)?.status;
			current = advance(graph, current.id, port === "yes" || port === "no" ? port : "out");
			continue;
		}
		const decision = stepNode(graph, current, text, [...approved], calls);
		if (decision.action === "pause") {
			await sql`insert into visual_run_steps (run_id, user_id, node_id, status, error) values (${run.id}, ${userId}, ${decision.nodeId}, 'paused', 'Human approval is required. Later steps were not called.')`;
			await sql`update visual_runs set status = 'paused', output = ${text} where id = ${run.id}`;
			await audit(sql, userId, "visual.pause", String(run.id), decision.nodeId);
			return {
				ok: true,
				runId: run.id,
				status: "paused",
				note: "Paused for approval. Later model steps were not called."
			};
		}
		if (decision.action === "fail") {
			await sql`insert into visual_run_steps (run_id, user_id, node_id, status, error) values (${run.id}, ${userId}, ${decision.nodeId}, 'failed', ${decision.error})`;
			await sql`update visual_runs set status = 'failed', output = ${text} where id = ${run.id}`;
			return {
				ok: true,
				runId: run.id,
				status: "failed",
				note: decision.error
			};
		}
		if (decision.action === "finish") {
			await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output) values (${run.id}, ${userId}, ${decision.nodeId}, 'finished', ${decision.output})`;
			await sql`update visual_runs set status = 'completed', output = ${decision.output} where id = ${run.id}`;
			await audit(sql, userId, "visual.run", String(run.id), "completed");
			return {
				ok: true,
				runId: run.id,
				status: "completed",
				note: "Run finished.",
				output: decision.output
			};
		}
		if (decision.action === "pass" && decision.status === "retrieve") {
			const collectionId = Number(current.config.collectionId);
			if (!(await sql`select 1 from knowledge_collections where id = ${collectionId} and user_id = ${userId}`)[0]) {
				await sql`insert into visual_run_steps (run_id, user_id, node_id, status, error) values (${run.id}, ${userId}, ${current.id}, 'failed', 'Collection is missing or not owned. The model was not called.')`;
				await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
				return {
					ok: true,
					runId: run.id,
					status: "failed",
					note: "That collection is not on your account. The model was not called."
				};
			}
			const chunks = await sql`select id, body, embedding from knowledge_chunks where collection_id = ${collectionId} and user_id = ${userId}`;
			const ranked = rankEmbedded(text, chunks);
			text = ranked.length ? ranked.map((chunk) => `[#${chunk.id}] ${chunk.body}`).join("\n\n") : "This collection is silent on that question. No model was asked to invent an answer.";
			await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output, provider, model) values (${run.id}, ${userId}, ${current.id}, ${ranked.length ? "retrieved" : "no_match"}, ${text}, 'local', ${EMBED_MODEL})`;
			finished.set(current.id, text);
			current = advance(graph, current.id, "out");
			continue;
		}
		if (decision.action === "pass") {
			await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output) values (${run.id}, ${userId}, ${decision.nodeId}, ${decision.status}, ${decision.output})`;
			finished.set(current.id, decision.output);
			text = decision.output;
			const port = decision.status === "yes" || decision.status === "no" ? decision.status : "out";
			current = advance(graph, current.id, port);
			continue;
		}
		if (decision.action === "tool") {
			const tool = await execTool(sql, userId, input.workflowId, decision.tool, current.config, text);
			if (!tool.ok || tool.output == null) {
				await sql`insert into visual_run_steps (run_id, user_id, node_id, status, error) values (${run.id}, ${userId}, ${decision.nodeId}, 'failed', ${tool.error ?? "The tool failed."})`;
				await sql`update visual_runs set status = 'failed', output = ${text} where id = ${run.id}`;
				return {
					ok: true,
					runId: run.id,
					status: "failed",
					note: tool.error ?? "The tool failed."
				};
			}
			await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output) values (${run.id}, ${userId}, ${decision.nodeId}, 'finished', ${tool.output})`;
			text = tool.output;
			finished.set(current.id, text);
			if (decision.tool === "web_search") calls += 1;
			current = advance(graph, current.id, "out");
			if (!current) {
				await sql`update visual_runs set status = 'completed', output = ${text} where id = ${run.id}`;
				return {
					ok: true,
					runId: run.id,
					status: "completed",
					note: "Run finished.",
					output: text
				};
			}
			continue;
		}
		if (decision.action === "loop") {
			const body = advance(graph, current.id, "body") ?? advance(graph, current.id, "out");
			if (!body) {
				await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
				return {
					ok: true,
					runId: run.id,
					status: "failed",
					note: "The loop has no body."
				};
			}
			for (let pass = 0; pass < decision.times; pass += 1) {
				const inner = stepNode(graph, body, text, [...approved], calls);
				if (inner.action === "call") {
					const result = await callProvider(sql, userId, inner.provider, inner.model, inner.system, inner.prompt, "agent");
					await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output, error, provider, model) values (${run.id}, ${userId}, ${inner.nodeId}, ${result.status}, ${result.output}, ${result.error}, ${inner.provider}, ${inner.model})`;
					if (!result.ok || !result.output) {
						await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
						return {
							ok: true,
							runId: run.id,
							status: "failed",
							note: result.error ?? "The looped model did not return a response."
						};
					}
					calls += 1;
					text = result.output;
				} else if (inner.action === "tool") {
					const tool = await execTool(sql, userId, input.workflowId, inner.tool, body.config, text);
					if (!tool.ok || tool.output == null) {
						await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
						return {
							ok: true,
							runId: run.id,
							status: "failed",
							note: tool.error ?? "The looped tool failed."
						};
					}
					text = tool.output;
				} else if (inner.action === "fail") {
					await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
					return {
						ok: true,
						runId: run.id,
						status: "failed",
						note: inner.error
					};
				} else if (inner.action === "pass" || inner.action === "finish") text = inner.output;
			}
			await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output) values (${run.id}, ${userId}, ${decision.nodeId}, 'finished', ${text})`;
			finished.set(current.id, text);
			current = advance(graph, current.id, "done") ?? advance(graph, body.id, "out");
			continue;
		}
		if (decision.action === "parallel") {
			const left = advance(graph, current.id, "a");
			const right = advance(graph, current.id, "b");
			if (!left || !right) {
				await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
				return {
					ok: true,
					runId: run.id,
					status: "failed",
					note: "Parallel needs both A and B."
				};
			}
			const modelKind = (kind) => [
				"grok_agent",
				"provider_model",
				"openai",
				"gemini",
				"claude",
				"deepseek",
				"mistral"
			].includes(kind);
			const extra = Number(modelKind(left.kind)) + Number(modelKind(right.kind));
			if (extra > 0 && calls + extra > 4) {
				await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
				return {
					ok: true,
					runId: run.id,
					status: "failed",
					note: "Parallel would exceed the 4 model-call budget. Nothing extra was called."
				};
			}
			const branch = async (node) => {
				const inner = stepNode(graph, node, text, [...approved], calls);
				if (inner.action === "call") {
					const result = await callProvider(sql, userId, inner.provider, inner.model, inner.system, inner.prompt, "agent");
					return {
						output: result.output,
						error: result.error,
						ok: result.ok,
						provider: inner.provider,
						model: inner.model,
						nodeId: inner.nodeId
					};
				}
				if (inner.action === "tool") {
					const tool = await execTool(sql, userId, input.workflowId, inner.tool, node.config, text);
					return {
						output: tool.output,
						error: tool.error,
						ok: tool.ok,
						provider: "tool",
						model: inner.tool,
						nodeId: inner.nodeId
					};
				}
				if (inner.action === "pass" || inner.action === "finish") return {
					output: inner.output,
					error: null,
					ok: true,
					provider: "local",
					model: node.kind,
					nodeId: node.id
				};
				return {
					output: null,
					error: inner.action === "fail" ? inner.error : "That branch cannot run in parallel.",
					ok: false,
					provider: "local",
					model: node.kind,
					nodeId: node.id
				};
			};
			const [a, b] = await Promise.all([branch(left), branch(right)]);
			for (const item of [a, b]) {
				await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output, error, provider, model) values (${run.id}, ${userId}, ${item.nodeId}, ${item.ok ? "finished" : "failed"}, ${item.output}, ${item.error}, ${item.provider}, ${item.model})`;
				if (item.provider !== "tool" && item.provider !== "local" && item.ok) calls += 1;
			}
			if (!a.ok || !b.ok || !a.output || !b.output) {
				await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
				return {
					ok: true,
					runId: run.id,
					status: "failed",
					note: a.error || b.error || "A parallel branch did not return. No substitute was stored."
				};
			}
			text = `A:\n${a.output}\n\nB:\n${b.output}`;
			finished.set(current.id, text);
			current = advance(graph, current.id, "done");
			continue;
		}
		const result = await callProvider(sql, userId, decision.provider, decision.model, decision.system, decision.prompt, "agent");
		await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output, error, latency_ms, prompt_tokens, completion_tokens, provider, model) values (${run.id}, ${userId}, ${decision.nodeId}, ${result.status}, ${result.output}, ${result.error}, ${result.latencyMs}, ${result.promptTokens}, ${result.completionTokens}, ${decision.provider}, ${decision.model})`;
		if (!result.ok || !result.output) {
			await sql`update visual_runs set status = 'failed', output = ${text} where id = ${run.id}`;
			return {
				ok: true,
				runId: run.id,
				status: "failed",
				note: result.error ?? "The model did not return a response. No substitute was stored."
			};
		}
		calls += 1;
		text = result.output;
		finished.set(current.id, text);
		current = advance(graph, current.id, "out");
	}
	await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
	return {
		ok: true,
		runId: run.id,
		status: "failed",
		note: "The run stopped because it exceeded the step guard."
	};
}
async function stopVisual(userId, runId) {
	const sql = await db();
	if (!(await sql`update visual_runs set status = 'cancelled', output = 'Stopped. Later steps were not called.' where id = ${runId} and user_id = ${userId} and status in ('running', 'paused') returning id`)[0]) return {
		ok: false,
		error: "There is no pausable run with that id on your account."
	};
	await audit(sql, userId, "visual.stop", String(runId), "cancelled");
	return {
		ok: true,
		status: "cancelled"
	};
}
async function marketplace(userId, filter) {
	const sql = await db();
	await ensureSeeded();
	const category = filter.category;
	const level = filter.level;
	const q = `%${filter.q}%`;
	const rows = filter.paidOnly ? [] : await sql`select l.id, l.slug, l.name, l.description, l.category, l.level, l.version, l.verified, l.limitations, l.permissions, l.updated_at::text as updated_at,
      (select count(*)::int from marketplace_installs i where i.listing_id = l.id) as installs
    from marketplace_listings l
    where l.status = 'published' and l.price_cents = 0
      and (${category} = '' or l.category = ${category})
      and (${level} = '' or l.level = ${level})
      and (${filter.q} = '' or l.name ilike ${q} or l.description ilike ${q})
      and (${filter.verifiedOnly} = false or l.verified = true)
    order by l.updated_at desc`;
	const reviewRows = rows.length ? await sql`select listing_id, count(*)::int as reviews, avg(rating)::float as average from marketplace_reviews group by listing_id` : [];
	const reviewById = new Map(reviewRows.map((row) => [row.listing_id, row]));
	const listings = rows.map((row) => {
		const stats = reviewById.get(row.id);
		return {
			...row,
			reviews: stats ? n(stats.reviews) : 0,
			average: stats && n(stats.reviews) > 0 ? Number(stats.average) : null
		};
	});
	const mine = userId ? await sql`select slug, name, status from marketplace_listings where owner_user_id = ${userId} order by id desc` : [];
	const role = userId ? await sql`select role from user_profiles where user_id = ${userId}` : [];
	return {
		listings,
		mine,
		pending: role[0] && canPerform(role[0].role, "admin") ? await sql`select slug, name, owner_user_id, category from marketplace_listings where status = 'pending_review' order by updated_at desc` : [],
		paidOnly: filter.paidOnly,
		paid: "Paid listings are not offered. Every public listing is free, and no price is invented.",
		ratings: "A rating is shown only when at least one installer wrote a review. None are seeded."
	};
}
async function installListing(userId, slug) {
	const sql = await db();
	await ensureSeeded();
	const listing = await sql`select id, name, description, graph, version, status from marketplace_listings where slug = ${slug}`;
	if (!listing[0] || listing[0].status !== "published") return {
		ok: false,
		error: "That listing is not published."
	};
	const graph = parseGraph(listing[0].graph);
	if (!graph) return {
		ok: false,
		error: "The listing graph could not be read."
	};
	if (reviewGraph(graph).findings.some((item) => item.severity === "critical")) return {
		ok: false,
		error: "The listing failed validation and was not installed."
	};
	const workflowId = (await sql`insert into visual_workflows (user_id, name, description, version, graph) values (${userId}, ${listing[0].name}, ${listing[0].description}, 1, ${listing[0].graph}) returning id`)[0]?.id;
	if (!workflowId) return {
		ok: false,
		error: "The copy could not be saved."
	};
	await sql`insert into marketplace_installs (listing_id, listing_version, user_id, workflow_id) values (${listing[0].id}, ${listing[0].version}, ${userId}, ${workflowId})`;
	await audit(sql, userId, "market.install", slug, String(workflowId));
	return {
		ok: true,
		workflowId,
		note: "Installed as your private copy. No credentials were copied."
	};
}
async function publishVisual(userId, input) {
	const sql = await db();
	await ensureSeeded();
	const owned = await sql`select name, description, graph, user_id from visual_workflows where id = ${input.workflowId} and user_id = ${userId}`;
	if (!owned[0]) return {
		ok: false,
		error: "Only the owner can publish."
	};
	const graph = parseGraph(owned[0].graph);
	if (!graph) return {
		ok: false,
		error: "The graph could not be read."
	};
	const review = reviewGraph(graph);
	await sql`insert into visual_security_reviews (workflow_id, user_id, findings, blocked) values (${input.workflowId}, ${userId}, ${JSON.stringify(review.findings)}, ${review.blocked})`;
	if (review.blocked) return {
		ok: false,
		error: "Security checks failed. Nothing was published.",
		review
	};
	const existing = await sql`select id, owner_user_id, version from marketplace_listings where slug = ${input.slug}`;
	if (existing[0] && existing[0].owner_user_id !== userId) return {
		ok: false,
		error: "That public name is already used."
	};
	if (existing[0]) {
		const version = n(existing[0].version) + 1;
		await sql`update marketplace_listings set name = ${owned[0].name}, description = ${owned[0].description}, category = ${input.category}, graph = ${owned[0].graph}, status = 'pending_review', version = ${version}, verified = false, updated_at = now() where id = ${existing[0].id}`;
		await sql`insert into marketplace_versions (listing_id, version, graph, notes) values (${existing[0].id}, ${version}, ${owned[0].graph}, 'Submitted for review.')`;
	} else {
		const created = await sql`insert into marketplace_listings (slug, owner_user_id, name, description, category, graph, status, version, verified, limitations, permissions)
      values (${input.slug}, ${userId}, ${owned[0].name}, ${owned[0].description}, ${input.category}, ${owned[0].graph}, 'pending_review', 1, false, 'Student submission. Not verified by a live run unless an administrator says so.', 'Uses the tools declared in the graph.') returning id`;
		if (created[0]) await sql`insert into marketplace_versions (listing_id, version, graph, notes) values (${created[0].id}, 1, ${owned[0].graph}, 'Submitted for review.')`;
	}
	await audit(sql, userId, "market.publish", input.slug, "pending_review");
	return {
		ok: true,
		status: "pending_review",
		note: "Stored for review. It is not public yet."
	};
}
async function reviewListing(userId, input) {
	const sql = await db();
	const role = await sql`select role from user_profiles where user_id = ${userId}`;
	if (!role[0] || !canPerform(role[0].role, "admin")) return {
		ok: false,
		error: "You do not have permission to publish listings."
	};
	if (!(await sql`update marketplace_listings set status = ${input.decision}, updated_at = now() where slug = ${input.slug} and status = 'pending_review' returning id`)[0]) return {
		ok: false,
		error: "There is no listing waiting for review with that name."
	};
	await audit(sql, userId, "market.review", input.slug, input.decision);
	return {
		ok: true,
		status: input.decision
	};
}
async function addReview(userId, input) {
	const sql = await db();
	const listing = await sql`select id from marketplace_listings where slug = ${input.slug} and status = 'published'`;
	if (!listing[0]) return {
		ok: false,
		error: "That listing is not public."
	};
	if (!(await sql`select 1 from marketplace_installs where listing_id = ${listing[0].id} and user_id = ${userId}`)[0]) return {
		ok: false,
		error: "Install the listing before reviewing it."
	};
	if (input.rating < 1 || input.rating > 5) return {
		ok: false,
		error: "Rating must be from 1 to 5."
	};
	await sql`insert into marketplace_reviews (listing_id, user_id, rating, body) values (${listing[0].id}, ${userId}, ${input.rating}, ${input.body}) on conflict (listing_id, user_id) do update set rating = ${input.rating}, body = ${input.body}`;
	return { ok: true };
}
async function inviteCollaborator(userId, input) {
	if (![
		"editor",
		"reviewer",
		"viewer"
	].includes(input.role)) return {
		ok: false,
		error: "Role must be editor, reviewer, or viewer."
	};
	const sql = await db();
	if (!(await sql`select 1 from visual_workflows where id = ${input.workflowId} and user_id = ${userId}`)[0]) return {
		ok: false,
		error: "Only the owner can invite."
	};
	if (input.memberId === userId) return {
		ok: false,
		error: "You already own this workflow."
	};
	if (!(await sql`select 1 from "user" where id = ${input.memberId}`)[0]) return {
		ok: false,
		error: "That account was not found."
	};
	await sql`insert into visual_collaborators (workflow_id, user_id, role) values (${input.workflowId}, ${input.memberId}, ${input.role}) on conflict (workflow_id, user_id) do update set role = ${input.role}`;
	await audit(sql, userId, "visual.invite", String(input.workflowId), input.role);
	return { ok: true };
}
async function commentVisual(userId, input) {
	const sql = await db();
	if (!await roleFor(sql, userId, input.workflowId, "comment")) return {
		ok: false,
		error: "You cannot comment on that workflow."
	};
	await sql`insert into visual_comments (workflow_id, user_id, node_id, body) values (${input.workflowId}, ${userId}, ${input.nodeId}, ${input.body})`;
	return { ok: true };
}
async function requestDeploy(userId, workflowId) {
	const sql = await db();
	if (!await roleFor(sql, userId, workflowId, "edit")) return {
		ok: false,
		error: "You cannot deploy that workflow."
	};
	const row = await sql`select graph from visual_workflows where id = ${workflowId}`;
	const graph = row[0] ? parseGraph(row[0].graph) : null;
	if (!graph) return {
		ok: false,
		error: "The graph could not be read."
	};
	const review = reviewGraph(graph);
	if (review.blocked) return {
		ok: false,
		error: "Security checks failed. Nothing was deployed.",
		review
	};
	const detail = "No deployment target is connected. The workflow was not sent to a host, and no health check ran.";
	await sql`insert into deployment_requests (workflow_id, user_id, target, status, detail) values (${workflowId}, ${userId}, 'none', 'not_integrated', ${detail})`;
	await audit(sql, userId, "visual.deploy", String(workflowId), "not_integrated");
	return {
		ok: true,
		status: "not_integrated",
		detail
	};
}
async function restoreVersion(userId, input) {
	const sql = await db();
	if (!await roleFor(sql, userId, input.workflowId, "edit")) return {
		ok: false,
		error: "You cannot restore that workflow."
	};
	const prior = await sql`select graph from visual_workflow_versions where workflow_id = ${input.workflowId} and version = ${input.version}`;
	if (!prior[0]) return {
		ok: false,
		error: "That version was not found."
	};
	if (!parseGraph(prior[0].graph)) return {
		ok: false,
		error: "That version could not be read."
	};
	const version = n((await sql`select version from visual_workflows where id = ${input.workflowId}`)[0]?.version) + 1;
	await sql`update visual_workflows set graph = ${prior[0].graph}, version = ${version}, updated_at = now() where id = ${input.workflowId}`;
	await sql`insert into visual_workflow_versions (workflow_id, user_id, version, graph, note) values (${input.workflowId}, ${userId}, ${version}, ${prior[0].graph}, ${"Restored from version " + input.version})`;
	return {
		ok: true,
		version
	};
}
function previewTemplate(slug) {
	const item = TEMPLATES.find((template) => template.slug === slug);
	if (!item) return null;
	const level = item.slug === "research-team" || item.slug === "software-team" || item.slug === "automation-team" ? "advanced" : "beginner";
	return {
		...item,
		level,
		review: reviewGraph(item.graph),
		verified: false,
		priceCents: 0
	};
}
async function previewPublished(slug) {
	const official = previewTemplate(slug);
	if (official) return official;
	const row = (await (await db())`select name, description, limitations, permissions, graph, verified, level from marketplace_listings where slug = ${slug} and status = 'published' and price_cents = 0`)[0];
	if (!row) return null;
	const graph = parseGraph(row.graph);
	if (!graph) return null;
	return {
		name: row.name,
		description: row.description,
		limitations: row.limitations,
		permissions: row.permissions,
		graph,
		level: row.level,
		review: reviewGraph(graph),
		verified: row.verified,
		priceCents: 0
	};
}
async function saveVisualTest(userId, input) {
	const sql = await db();
	if (!await roleFor(sql, userId, input.workflowId, "edit")) return {
		ok: false,
		error: "You cannot save a test on that workflow."
	};
	return {
		ok: true,
		id: (await sql`insert into visual_tests (workflow_id, user_id, name, prompt) values (${input.workflowId}, ${userId}, ${input.name}, ${input.prompt}) returning id`)[0]?.id ?? null
	};
}
async function uninstallVisual(userId, workflowId) {
	const sql = await db();
	const installed = await sql`select 1 from marketplace_installs where workflow_id = ${workflowId} and user_id = ${userId}`;
	const owned = await sql`select 1 from visual_workflows where id = ${workflowId} and user_id = ${userId}`;
	if (!installed[0] || !owned[0]) return {
		ok: false,
		error: "That installed copy was not found on your account."
	};
	await sql`delete from visual_workflows where id = ${workflowId} and user_id = ${userId}`;
	await audit(sql, userId, "market.uninstall", String(workflowId), "deleted");
	return {
		ok: true,
		note: "The private copy was deleted. The public listing was not changed."
	};
}
async function compareVisual(userId, input) {
	const sql = await db();
	if (!await roleFor(sql, userId, input.workflowId, "view")) return {
		ok: false,
		error: "You cannot compare that workflow."
	};
	const pair = (await sql`select version, graph, note from visual_workflow_versions where workflow_id = ${input.workflowId} and (version = ${input.left} or version = ${input.right})`).map((row) => ({
		version: row.version,
		note: row.note,
		graph: parseGraph(row.graph)
	})).filter((row) => row.graph);
	if (pair.length < 2 && input.left !== input.right) return {
		ok: false,
		error: "Both versions must exist."
	};
	const names = (graph) => graph.nodes.map((node) => `${node.id}:${node.kind}:${node.title}`);
	const a = pair.find((row) => row.version === input.left);
	const b = pair.find((row) => row.version === input.right);
	if (!a?.graph || !b?.graph) return {
		ok: false,
		error: "A version could not be read."
	};
	const leftNames = new Set(names(a.graph));
	const rightNames = new Set(names(b.graph));
	return {
		ok: true,
		left: {
			version: a.version,
			note: a.note,
			nodes: [...leftNames]
		},
		right: {
			version: b.version,
			note: b.note,
			nodes: [...rightNames]
		},
		onlyLeft: [...leftNames].filter((name) => !rightNames.has(name)),
		onlyRight: [...rightNames].filter((name) => !leftNames.has(name))
	};
}
async function runDueSchedules(userId) {
	const sql = await db();
	const due = await sql`select id, workflow_id, interval_minutes, prompt from visual_schedules where user_id = ${userId} and enabled = true and next_run_at <= now() order by id limit 3`;
	const results = [];
	for (const row of due) {
		const result = await runVisual(userId, {
			workflowId: row.workflow_id,
			prompt: row.prompt || "Scheduled run. If a fact is missing, say unknown.",
			approveNodeId: null
		});
		const status = result.ok ? result.status : "error";
		await sql`update visual_schedules set last_status = ${status}, next_run_at = now() + (${row.interval_minutes} * interval '1 minute') where id = ${row.id}`;
		results.push({
			workflowId: row.workflow_id,
			status
		});
	}
	return {
		ok: true,
		ran: results.length,
		results,
		note: results.length ? "Due schedules ran." : "Nothing is due."
	};
}
async function receiveWebhook(token, body) {
	const rows = await (await db())`select user_id, workflow_id from webhook_endpoints where token_hash = ${tokenHash(token)}`;
	if (!rows[0]) return {
		ok: false,
		error: "Unknown webhook."
	};
	const result = await runVisual(rows[0].user_id, {
		workflowId: rows[0].workflow_id,
		prompt: body.trim().slice(0, 4e3) || "Webhook with an empty body.",
		approveNodeId: null
	});
	if (!result.ok) return {
		ok: false,
		error: result.error
	};
	return {
		ok: true,
		status: result.status,
		note: result.note
	};
}
//#endregion
export { visual_server_exports as n, receiveWebhook as t };
