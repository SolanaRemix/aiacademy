import { getSql, type Sql } from "@/lib/db";
import { callProvider } from "./agents.server";
import { EMBED_MODEL, rankEmbedded } from "./engineering";
import { ensureProduction, execTool, tokenHash } from "./tools.server";
import { canPerform } from "./rules";
import { audit, ensureSeeded } from "./seed.server";
import { TEMPLATES, advance, firstNode, reviewGraph, stepNode, type Graph } from "./visual";

function n(value: unknown): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

let marketSeed: Promise<void> | null = null;

async function ensureVisualSchema(sql: Sql) {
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

async function ensureMarket(sql: Sql) {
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

function parseGraph(raw: string): Graph | null {
  try {
    const value = JSON.parse(raw) as Graph;
    if (!value || !Array.isArray(value.nodes) || !Array.isArray(value.edges)) return null;
    return value;
  } catch {
    return null;
  }
}

async function roleFor(sql: Sql, userId: string, workflowId: number, need: "view" | "edit" | "comment") {
  const rows = await sql<{ user_id: string }>`select user_id from visual_workflows where id = ${workflowId}`;
  if (!rows[0]) return null;
  if (rows[0].user_id === userId) return "owner" as const;
  const collab = await sql<{ role: string }>`select role from visual_collaborators where workflow_id = ${workflowId} and user_id = ${userId}`;
  const role = collab[0]?.role;
  if (!role) return null;
  if (need === "view" && ["editor", "reviewer", "viewer"].includes(role)) return role as "editor" | "reviewer" | "viewer";
  if (need === "comment" && ["editor", "reviewer"].includes(role)) return role as "editor" | "reviewer";
  if (need === "edit" && role === "editor") return "editor" as const;
  return null;
}

export async function visualDesk(userId: string) {
  const sql = await db();
  await ensureSeeded();
  const workflows = await sql<{ id: number; name: string; version: number; updated_at: string }>`select id, name, version, updated_at::text as updated_at from visual_workflows where user_id = ${userId} or id in (select workflow_id from visual_collaborators where user_id = ${userId}) order by updated_at desc`;
  const collections = await sql<{ id: number; name: string }>`select id, name from knowledge_collections where user_id = ${userId} order by id desc`;
  return { workflows, collections, templates: TEMPLATES.map((item) => ({ slug: item.slug, name: item.name, category: item.category })) };
}

export async function readVisual(userId: string, workflowId: number) {
  const sql = await db();
  await ensureSeeded();
  const access = await roleFor(sql, userId, workflowId, "view");
  if (!access) return null;
  const rows = await sql<{ id: number; user_id: string; name: string; description: string; version: number; graph: string }>`select id, user_id, name, description, version, graph from visual_workflows where id = ${workflowId}`;
  const graph = rows[0] ? parseGraph(rows[0].graph) : null;
  if (!rows[0] || !graph) return null;
  const runs = await sql<{ id: number; status: string; input: string; output: string | null; created_at: string }>`select id, status, input, output, created_at::text as created_at from visual_runs where workflow_id = ${workflowId} and user_id = ${rows[0].user_id} order by id desc limit 8`;
  const steps = runs[0]
    ? await sql<{ node_id: string; status: string; output: string | null; error: string | null; latency_ms: number | null; prompt_tokens: number | null; completion_tokens: number | null; provider: string | null; model: string | null }>`select node_id, status, output, error, latency_ms, prompt_tokens, completion_tokens, provider, model from visual_run_steps where run_id = ${runs[0].id} order by id`
    : [];
  const comments = await sql<{ id: number; node_id: string; body: string; user_id: string }>`select id, node_id, body, user_id from visual_comments where workflow_id = ${workflowId} order by id desc limit 20`;
  const versions = await sql<{ version: number; note: string }>`select version, note from visual_workflow_versions where workflow_id = ${workflowId} order by version desc`;
  const collaborators = await sql<{ user_id: string; role: string }>`select user_id, role from visual_collaborators where workflow_id = ${workflowId}`;
  const tests = await sql<{ id: number; name: string; prompt: string }>`select id, name, prompt from visual_tests where workflow_id = ${workflowId} and user_id = ${userId} order by id desc limit 12`;
  const deploys = await sql<{ id: number; status: string; detail: string; created_at: string }>`select id, status, detail, created_at::text as created_at from deployment_requests where workflow_id = ${workflowId} order by id desc limit 6`;
  const installed = await sql`select 1 from marketplace_installs where workflow_id = ${workflowId} and user_id = ${userId}`;
  return { workflow: { ...rows[0], graph }, access, review: reviewGraph(graph), runs, steps, comments, versions, collaborators, tests, deploys, installed: Boolean(installed[0]) };
}

export async function saveVisual(userId: string, input: { id: number | null; name: string; description: string; graph: Graph }) {
  const review = reviewGraph(input.graph);
  const critical = review.findings.filter((item) => item.severity === "critical");
  if (critical.length) return { ok: false as const, error: critical[0]?.message ?? "The graph is not safe to store.", review };
  const sql = await db();
  await ensureSeeded();
  const encoded = JSON.stringify(input.graph);
  if (encoded.length > 20000) return { ok: false as const, error: "The graph is too large." };
  let id = input.id;
  if (id) {
    const access = await roleFor(sql, userId, id, "edit");
    if (!access) return { ok: false as const, error: "You cannot edit that workflow." };
    const current = await sql<{ version: number; graph: string }>`select version, graph from visual_workflows where id = ${id}`;
    const version = n(current[0]?.version) + 1;
    await sql`update visual_workflows set name = ${input.name}, description = ${input.description}, graph = ${encoded}, version = ${version}, updated_at = now() where id = ${id}`;
    await sql`insert into visual_workflow_versions (workflow_id, user_id, version, graph, note) values (${id}, ${userId}, ${version}, ${encoded}, 'Saved from the visual editor.')`;
  } else {
    const inserted = await sql<{ id: number }>`insert into visual_workflows (user_id, name, description, version, graph) values (${userId}, ${input.name}, ${input.description}, 1, ${encoded}) returning id`;
    id = inserted[0]?.id ?? null;
    if (id) await sql`insert into visual_workflow_versions (workflow_id, user_id, version, graph, note) values (${id}, ${userId}, 1, ${encoded}, 'Created.')`;
  }
  if (!id) return { ok: false as const, error: "The workflow could not be saved." };
  await sql`insert into visual_security_reviews (workflow_id, user_id, findings, blocked) values (${id}, ${userId}, ${JSON.stringify(review.findings)}, ${review.blocked})`;
  await audit(sql, userId, "visual.save", String(id), review.blocked ? "blocked" : "ready");
  return { ok: true as const, id, review };
}

export async function runVisual(userId: string, input: { workflowId: number; prompt: string; approveNodeId: string | null }) {
  const sql = await db();
  await ensureSeeded();
  const access = await roleFor(sql, userId, input.workflowId, "edit");
  if (!access) return { ok: false as const, error: "You cannot run that workflow." };
  const row = await sql<{ version: number; graph: string; user_id: string }>`select version, graph, user_id from visual_workflows where id = ${input.workflowId}`;
  const graph = row[0] ? parseGraph(row[0].graph) : null;
  if (!row[0] || !graph) return { ok: false as const, error: "That workflow has no readable graph." };
  const review = reviewGraph(graph);
  if (review.blocked) return { ok: false as const, error: "Security checks failed. The run was not started.", review };
  let run = (await sql<{ id: number; input: string; approved: string }>`select id, input, approved from visual_runs where workflow_id = ${input.workflowId} and status = 'paused' order by id desc limit 1`)[0];
  const approved = new Set<string>(run ? JSON.parse(run.approved || "[]") as string[] : []);
  if (input.approveNodeId) approved.add(input.approveNodeId);
  if (!run) {
    const created = await sql<{ id: number; input: string; approved: string }>`insert into visual_runs (workflow_id, user_id, version, status, input, approved) values (${input.workflowId}, ${userId}, ${row[0].version}, 'running', ${input.prompt}, ${JSON.stringify([...approved])}) returning id, input, approved`;
    run = created[0];
  } else {
    await sql`update visual_runs set status = 'running', approved = ${JSON.stringify([...approved])} where id = ${run.id}`;
  }
  if (!run) return { ok: false as const, error: "The run could not start." };
  const done = await sql<{ node_id: string; status: string; output: string | null }>`select node_id, status, output from visual_run_steps where run_id = ${run.id} order by id`;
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
      return { ok: true as const, runId: run.id, status: "paused" as const, note: "Paused for approval. Later model steps were not called." };
    }
    if (decision.action === "fail") {
      await sql`insert into visual_run_steps (run_id, user_id, node_id, status, error) values (${run.id}, ${userId}, ${decision.nodeId}, 'failed', ${decision.error})`;
      await sql`update visual_runs set status = 'failed', output = ${text} where id = ${run.id}`;
      return { ok: true as const, runId: run.id, status: "failed" as const, note: decision.error };
    }
    if (decision.action === "finish") {
      await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output) values (${run.id}, ${userId}, ${decision.nodeId}, 'finished', ${decision.output})`;
      await sql`update visual_runs set status = 'completed', output = ${decision.output} where id = ${run.id}`;
      await audit(sql, userId, "visual.run", String(run.id), "completed");
      return { ok: true as const, runId: run.id, status: "completed" as const, note: "Run finished.", output: decision.output };
    }
    if (decision.action === "pass" && decision.status === "retrieve") {
      const collectionId = Number(current.config.collectionId);
      const owned = await sql`select 1 from knowledge_collections where id = ${collectionId} and user_id = ${userId}`;
      if (!owned[0]) {
        await sql`insert into visual_run_steps (run_id, user_id, node_id, status, error) values (${run.id}, ${userId}, ${current.id}, 'failed', 'Collection is missing or not owned. The model was not called.')`;
        await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
        return { ok: true as const, runId: run.id, status: "failed" as const, note: "That collection is not on your account. The model was not called." };
      }
      const chunks = await sql<{ id: number; body: string; embedding: string | null }>`select id, body, embedding from knowledge_chunks where collection_id = ${collectionId} and user_id = ${userId}`;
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
        return { ok: true as const, runId: run.id, status: "failed" as const, note: tool.error ?? "The tool failed." };
      }
      await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output) values (${run.id}, ${userId}, ${decision.nodeId}, 'finished', ${tool.output})`;
      text = tool.output;
      finished.set(current.id, text);
      if (decision.tool === "web_search") calls += 1;
      current = advance(graph, current.id, "out");
      if (!current) {
        await sql`update visual_runs set status = 'completed', output = ${text} where id = ${run.id}`;
        return { ok: true as const, runId: run.id, status: "completed" as const, note: "Run finished.", output: text };
      }
      continue;
    }
    if (decision.action === "loop") {
      const body = advance(graph, current.id, "body") ?? advance(graph, current.id, "out");
      if (!body) {
        await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
        return { ok: true as const, runId: run.id, status: "failed" as const, note: "The loop has no body." };
      }
      for (let pass = 0; pass < decision.times; pass += 1) {
        const inner = stepNode(graph, body, text, [...approved], calls);
        if (inner.action === "call") {
          const result = await callProvider(sql, userId, inner.provider, inner.model, inner.system, inner.prompt, "agent");
          await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output, error, provider, model) values (${run.id}, ${userId}, ${inner.nodeId}, ${result.status}, ${result.output}, ${result.error}, ${inner.provider}, ${inner.model})`;
          if (!result.ok || !result.output) {
            await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
            return { ok: true as const, runId: run.id, status: "failed" as const, note: result.error ?? "The looped model did not return a response." };
          }
          calls += 1;
          text = result.output;
        } else if (inner.action === "tool") {
          const tool = await execTool(sql, userId, input.workflowId, inner.tool, body.config, text);
          if (!tool.ok || tool.output == null) {
            await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
            return { ok: true as const, runId: run.id, status: "failed" as const, note: tool.error ?? "The looped tool failed." };
          }
          text = tool.output;
        } else if (inner.action === "fail") {
          await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
          return { ok: true as const, runId: run.id, status: "failed" as const, note: inner.error };
        } else if (inner.action === "pass" || inner.action === "finish") {
          text = inner.output;
        }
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
        return { ok: true as const, runId: run.id, status: "failed" as const, note: "Parallel needs both A and B." };
      }
      const modelKind = (kind: string) => ["grok_agent", "provider_model", "openai", "gemini", "claude", "deepseek", "mistral"].includes(kind);
      const extra = Number(modelKind(left.kind)) + Number(modelKind(right.kind));
      if (extra > 0 && calls + extra > 4) {
        await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
        return { ok: true as const, runId: run.id, status: "failed" as const, note: "Parallel would exceed the 4 model-call budget. Nothing extra was called." };
      }
      const branch = async (node: typeof left) => {
        const inner = stepNode(graph, node, text, [...approved], calls);
        if (inner.action === "call") {
          const result = await callProvider(sql, userId, inner.provider, inner.model, inner.system, inner.prompt, "agent");
          return { output: result.output, error: result.error, ok: result.ok, provider: inner.provider, model: inner.model, nodeId: inner.nodeId };
        }
        if (inner.action === "tool") {
          const tool = await execTool(sql, userId, input.workflowId, inner.tool, node.config, text);
          return { output: tool.output, error: tool.error, ok: tool.ok, provider: "tool", model: inner.tool, nodeId: inner.nodeId };
        }
        if (inner.action === "pass" || inner.action === "finish") return { output: inner.output, error: null, ok: true, provider: "local", model: node.kind, nodeId: node.id };
        return { output: null, error: inner.action === "fail" ? inner.error : "That branch cannot run in parallel.", ok: false, provider: "local", model: node.kind, nodeId: node.id };
      };
      const [a, b] = await Promise.all([branch(left), branch(right)]);
      for (const item of [a, b]) {
        await sql`insert into visual_run_steps (run_id, user_id, node_id, status, output, error, provider, model) values (${run.id}, ${userId}, ${item.nodeId}, ${item.ok ? "finished" : "failed"}, ${item.output}, ${item.error}, ${item.provider}, ${item.model})`;
        if (item.provider !== "tool" && item.provider !== "local" && item.ok) calls += 1;
      }
      if (!a.ok || !b.ok || !a.output || !b.output) {
        await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
        return { ok: true as const, runId: run.id, status: "failed" as const, note: a.error || b.error || "A parallel branch did not return. No substitute was stored." };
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
      return { ok: true as const, runId: run.id, status: "failed" as const, note: result.error ?? "The model did not return a response. No substitute was stored." };
    }
    calls += 1;
    text = result.output;
    finished.set(current.id, text);
    current = advance(graph, current.id, "out");
  }
  await sql`update visual_runs set status = 'failed' where id = ${run.id}`;
  return { ok: true as const, runId: run.id, status: "failed" as const, note: "The run stopped because it exceeded the step guard." };
}

export async function stopVisual(userId: string, runId: number) {
  const sql = await db();
  const rows = await sql<{ id: number }>`update visual_runs set status = 'cancelled', output = 'Stopped. Later steps were not called.' where id = ${runId} and user_id = ${userId} and status in ('running', 'paused') returning id`;
  if (!rows[0]) return { ok: false as const, error: "There is no pausable run with that id on your account." };
  await audit(sql, userId, "visual.stop", String(runId), "cancelled");
  return { ok: true as const, status: "cancelled" as const };
}

export async function marketplace(userId: string | null, filter: { category: string; q: string; verifiedOnly: boolean; level: string; paidOnly: boolean }) {
  const sql = await db();
  await ensureSeeded();
  const category = filter.category;
  const level = filter.level;
  const q = `%${filter.q}%`;
  const rows = filter.paidOnly
    ? []
    : await sql<{ id: number; slug: string; name: string; description: string; category: string; level: string; version: number; verified: boolean; limitations: string; permissions: string; updated_at: string; installs: number }>`select l.id, l.slug, l.name, l.description, l.category, l.level, l.version, l.verified, l.limitations, l.permissions, l.updated_at::text as updated_at,
      (select count(*)::int from marketplace_installs i where i.listing_id = l.id) as installs
    from marketplace_listings l
    where l.status = 'published' and l.price_cents = 0
      and (${category} = '' or l.category = ${category})
      and (${level} = '' or l.level = ${level})
      and (${filter.q} = '' or l.name ilike ${q} or l.description ilike ${q})
      and (${filter.verifiedOnly} = false or l.verified = true)
    order by l.updated_at desc`;
  const reviewRows = rows.length
    ? await sql<{ listing_id: number; reviews: number; average: number }>`select listing_id, count(*)::int as reviews, avg(rating)::float as average from marketplace_reviews group by listing_id`
    : [];
  const reviewById = new Map(reviewRows.map((row) => [row.listing_id, row]));
  const listings = rows.map((row) => {
    const stats = reviewById.get(row.id);
    return { ...row, reviews: stats ? n(stats.reviews) : 0, average: stats && n(stats.reviews) > 0 ? Number(stats.average) : null };
  });
  const mine = userId
    ? await sql<{ slug: string; name: string; status: string }>`select slug, name, status from marketplace_listings where owner_user_id = ${userId} order by id desc`
    : [];
  const role = userId ? await sql<{ role: string }>`select role from user_profiles where user_id = ${userId}` : [];
  const pending = role[0] && canPerform(role[0].role, "admin")
    ? await sql<{ slug: string; name: string; owner_user_id: string; category: string }>`select slug, name, owner_user_id, category from marketplace_listings where status = 'pending_review' order by updated_at desc`
    : [];
  return {
    listings,
    mine,
    pending,
    paidOnly: filter.paidOnly,
    paid: "Paid listings are not offered. Every public listing is free, and no price is invented.",
    ratings: "A rating is shown only when at least one installer wrote a review. None are seeded.",
  };
}

export async function installListing(userId: string, slug: string) {
  const sql = await db();
  await ensureSeeded();
  const listing = await sql<{ id: number; name: string; description: string; graph: string; version: number; status: string }>`select id, name, description, graph, version, status from marketplace_listings where slug = ${slug}`;
  if (!listing[0] || listing[0].status !== "published") return { ok: false as const, error: "That listing is not published." };
  const graph = parseGraph(listing[0].graph);
  if (!graph) return { ok: false as const, error: "The listing graph could not be read." };
  const review = reviewGraph(graph);
  if (review.findings.some((item) => item.severity === "critical")) return { ok: false as const, error: "The listing failed validation and was not installed." };
  const inserted = await sql<{ id: number }>`insert into visual_workflows (user_id, name, description, version, graph) values (${userId}, ${listing[0].name}, ${listing[0].description}, 1, ${listing[0].graph}) returning id`;
  const workflowId = inserted[0]?.id;
  if (!workflowId) return { ok: false as const, error: "The copy could not be saved." };
  await sql`insert into marketplace_installs (listing_id, listing_version, user_id, workflow_id) values (${listing[0].id}, ${listing[0].version}, ${userId}, ${workflowId})`;
  await audit(sql, userId, "market.install", slug, String(workflowId));
  return { ok: true as const, workflowId, note: "Installed as your private copy. No credentials were copied." };
}

export async function publishVisual(userId: string, input: { workflowId: number; slug: string; category: string }) {
  const sql = await db();
  await ensureSeeded();
  const owned = await sql<{ name: string; description: string; graph: string; user_id: string }>`select name, description, graph, user_id from visual_workflows where id = ${input.workflowId} and user_id = ${userId}`;
  if (!owned[0]) return { ok: false as const, error: "Only the owner can publish." };
  const graph = parseGraph(owned[0].graph);
  if (!graph) return { ok: false as const, error: "The graph could not be read." };
  const review = reviewGraph(graph);
  await sql`insert into visual_security_reviews (workflow_id, user_id, findings, blocked) values (${input.workflowId}, ${userId}, ${JSON.stringify(review.findings)}, ${review.blocked})`;
  if (review.blocked) return { ok: false as const, error: "Security checks failed. Nothing was published.", review };
  const existing = await sql<{ id: number; owner_user_id: string; version: number }>`select id, owner_user_id, version from marketplace_listings where slug = ${input.slug}`;
  if (existing[0] && existing[0].owner_user_id !== userId) return { ok: false as const, error: "That public name is already used." };
  if (existing[0]) {
    const version = n(existing[0].version) + 1;
    await sql`update marketplace_listings set name = ${owned[0].name}, description = ${owned[0].description}, category = ${input.category}, graph = ${owned[0].graph}, status = 'pending_review', version = ${version}, verified = false, updated_at = now() where id = ${existing[0].id}`;
    await sql`insert into marketplace_versions (listing_id, version, graph, notes) values (${existing[0].id}, ${version}, ${owned[0].graph}, 'Submitted for review.')`;
  } else {
    const created = await sql<{ id: number }>`insert into marketplace_listings (slug, owner_user_id, name, description, category, graph, status, version, verified, limitations, permissions)
      values (${input.slug}, ${userId}, ${owned[0].name}, ${owned[0].description}, ${input.category}, ${owned[0].graph}, 'pending_review', 1, false, 'Student submission. Not verified by a live run unless an administrator says so.', 'Uses the tools declared in the graph.') returning id`;
    if (created[0]) await sql`insert into marketplace_versions (listing_id, version, graph, notes) values (${created[0].id}, 1, ${owned[0].graph}, 'Submitted for review.')`;
  }
  await audit(sql, userId, "market.publish", input.slug, "pending_review");
  return { ok: true as const, status: "pending_review" as const, note: "Stored for review. It is not public yet." };
}

export async function reviewListing(userId: string, input: { slug: string; decision: "published" | "rejected" }) {
  const sql = await db();
  const role = await sql<{ role: string }>`select role from user_profiles where user_id = ${userId}`;
  if (!role[0] || !canPerform(role[0].role, "admin")) return { ok: false as const, error: "You do not have permission to publish listings." };
  const rows = await sql<{ id: number }>`update marketplace_listings set status = ${input.decision}, updated_at = now() where slug = ${input.slug} and status = 'pending_review' returning id`;
  if (!rows[0]) return { ok: false as const, error: "There is no listing waiting for review with that name." };
  await audit(sql, userId, "market.review", input.slug, input.decision);
  return { ok: true as const, status: input.decision };
}

export async function addReview(userId: string, input: { slug: string; rating: number; body: string }) {
  const sql = await db();
  const listing = await sql<{ id: number }>`select id from marketplace_listings where slug = ${input.slug} and status = 'published'`;
  if (!listing[0]) return { ok: false as const, error: "That listing is not public." };
  const installed = await sql`select 1 from marketplace_installs where listing_id = ${listing[0].id} and user_id = ${userId}`;
  if (!installed[0]) return { ok: false as const, error: "Install the listing before reviewing it." };
  if (input.rating < 1 || input.rating > 5) return { ok: false as const, error: "Rating must be from 1 to 5." };
  await sql`insert into marketplace_reviews (listing_id, user_id, rating, body) values (${listing[0].id}, ${userId}, ${input.rating}, ${input.body}) on conflict (listing_id, user_id) do update set rating = ${input.rating}, body = ${input.body}`;
  return { ok: true as const };
}

export async function inviteCollaborator(userId: string, input: { workflowId: number; memberId: string; role: string }) {
  if (!["editor", "reviewer", "viewer"].includes(input.role)) return { ok: false as const, error: "Role must be editor, reviewer, or viewer." };
  const sql = await db();
  const owned = await sql`select 1 from visual_workflows where id = ${input.workflowId} and user_id = ${userId}`;
  if (!owned[0]) return { ok: false as const, error: "Only the owner can invite." };
  if (input.memberId === userId) return { ok: false as const, error: "You already own this workflow." };
  const person = await sql`select 1 from "user" where id = ${input.memberId}`;
  if (!person[0]) return { ok: false as const, error: "That account was not found." };
  await sql`insert into visual_collaborators (workflow_id, user_id, role) values (${input.workflowId}, ${input.memberId}, ${input.role}) on conflict (workflow_id, user_id) do update set role = ${input.role}`;
  await audit(sql, userId, "visual.invite", String(input.workflowId), input.role);
  return { ok: true as const };
}

export async function commentVisual(userId: string, input: { workflowId: number; nodeId: string; body: string }) {
  const sql = await db();
  const access = await roleFor(sql, userId, input.workflowId, "comment");
  if (!access) return { ok: false as const, error: "You cannot comment on that workflow." };
  await sql`insert into visual_comments (workflow_id, user_id, node_id, body) values (${input.workflowId}, ${userId}, ${input.nodeId}, ${input.body})`;
  return { ok: true as const };
}

export async function requestDeploy(userId: string, workflowId: number) {
  const sql = await db();
  const access = await roleFor(sql, userId, workflowId, "edit");
  if (!access) return { ok: false as const, error: "You cannot deploy that workflow." };
  const row = await sql<{ graph: string }>`select graph from visual_workflows where id = ${workflowId}`;
  const graph = row[0] ? parseGraph(row[0].graph) : null;
  if (!graph) return { ok: false as const, error: "The graph could not be read." };
  const review = reviewGraph(graph);
  if (review.blocked) return { ok: false as const, error: "Security checks failed. Nothing was deployed.", review };
  const detail = "No deployment target is connected. The workflow was not sent to a host, and no health check ran.";
  await sql`insert into deployment_requests (workflow_id, user_id, target, status, detail) values (${workflowId}, ${userId}, 'none', 'not_integrated', ${detail})`;
  await audit(sql, userId, "visual.deploy", String(workflowId), "not_integrated");
  return { ok: true as const, status: "not_integrated" as const, detail };
}

export async function restoreVersion(userId: string, input: { workflowId: number; version: number }) {
  const sql = await db();
  const access = await roleFor(sql, userId, input.workflowId, "edit");
  if (!access) return { ok: false as const, error: "You cannot restore that workflow." };
  const prior = await sql<{ graph: string }>`select graph from visual_workflow_versions where workflow_id = ${input.workflowId} and version = ${input.version}`;
  if (!prior[0]) return { ok: false as const, error: "That version was not found." };
  const graph = parseGraph(prior[0].graph);
  if (!graph) return { ok: false as const, error: "That version could not be read." };
  const current = await sql<{ version: number }>`select version from visual_workflows where id = ${input.workflowId}`;
  const version = n(current[0]?.version) + 1;
  await sql`update visual_workflows set graph = ${prior[0].graph}, version = ${version}, updated_at = now() where id = ${input.workflowId}`;
  await sql`insert into visual_workflow_versions (workflow_id, user_id, version, graph, note) values (${input.workflowId}, ${userId}, ${version}, ${prior[0].graph}, ${"Restored from version " + input.version})`;
  return { ok: true as const, version };
}

export function previewTemplate(slug: string) {
  const item = TEMPLATES.find((template) => template.slug === slug);
  if (!item) return null;
  const level = item.slug === "research-team" || item.slug === "software-team" || item.slug === "automation-team" ? "advanced" : "beginner";
  return { ...item, level, review: reviewGraph(item.graph), verified: false as const, priceCents: 0 };
}

export async function previewPublished(slug: string) {
  const official = previewTemplate(slug);
  if (official) return official;
  const sql = await db();
  const rows = await sql<{ name: string; description: string; limitations: string; permissions: string; graph: string; verified: boolean; level: string }>`select name, description, limitations, permissions, graph, verified, level from marketplace_listings where slug = ${slug} and status = 'published' and price_cents = 0`;
  const row = rows[0];
  if (!row) return null;
  const graph = parseGraph(row.graph);
  if (!graph) return null;
  return { name: row.name, description: row.description, limitations: row.limitations, permissions: row.permissions, graph, level: row.level, review: reviewGraph(graph), verified: row.verified, priceCents: 0 };
}

export async function saveVisualTest(userId: string, input: { workflowId: number; name: string; prompt: string }) {
  const sql = await db();
  const access = await roleFor(sql, userId, input.workflowId, "edit");
  if (!access) return { ok: false as const, error: "You cannot save a test on that workflow." };
  const rows = await sql<{ id: number }>`insert into visual_tests (workflow_id, user_id, name, prompt) values (${input.workflowId}, ${userId}, ${input.name}, ${input.prompt}) returning id`;
  return { ok: true as const, id: rows[0]?.id ?? null };
}

export async function uninstallVisual(userId: string, workflowId: number) {
  const sql = await db();
  const installed = await sql`select 1 from marketplace_installs where workflow_id = ${workflowId} and user_id = ${userId}`;
  const owned = await sql`select 1 from visual_workflows where id = ${workflowId} and user_id = ${userId}`;
  if (!installed[0] || !owned[0]) return { ok: false as const, error: "That installed copy was not found on your account." };
  await sql`delete from visual_workflows where id = ${workflowId} and user_id = ${userId}`;
  await audit(sql, userId, "market.uninstall", String(workflowId), "deleted");
  return { ok: true as const, note: "The private copy was deleted. The public listing was not changed." };
}

export async function compareVisual(userId: string, input: { workflowId: number; left: number; right: number }) {
  const sql = await db();
  const access = await roleFor(sql, userId, input.workflowId, "view");
  if (!access) return { ok: false as const, error: "You cannot compare that workflow." };
  const rows = await sql<{ version: number; graph: string; note: string }>`select version, graph, note from visual_workflow_versions where workflow_id = ${input.workflowId} and (version = ${input.left} or version = ${input.right})`;
  const pair = rows.map((row) => ({ version: row.version, note: row.note, graph: parseGraph(row.graph) })).filter((row) => row.graph);
  if (pair.length < 2 && input.left !== input.right) return { ok: false as const, error: "Both versions must exist." };
  const names = (graph: Graph) => graph.nodes.map((node) => `${node.id}:${node.kind}:${node.title}`);
  const a = pair.find((row) => row.version === input.left);
  const b = pair.find((row) => row.version === input.right);
  if (!a?.graph || !b?.graph) return { ok: false as const, error: "A version could not be read." };
  const leftNames = new Set(names(a.graph));
  const rightNames = new Set(names(b.graph));
  return {
    ok: true as const,
    left: { version: a.version, note: a.note, nodes: [...leftNames] },
    right: { version: b.version, note: b.note, nodes: [...rightNames] },
    onlyLeft: [...leftNames].filter((name) => !rightNames.has(name)),
    onlyRight: [...rightNames].filter((name) => !leftNames.has(name)),
  };
}

export async function runDueSchedules(userId: string) {
  const sql = await db();
  const due = await sql<{ id: number; workflow_id: number; interval_minutes: number; prompt: string }>`select id, workflow_id, interval_minutes, prompt from visual_schedules where user_id = ${userId} and enabled = true and next_run_at <= now() order by id limit 3`;
  const results = [];
  for (const row of due) {
    const result = await runVisual(userId, { workflowId: row.workflow_id, prompt: row.prompt || "Scheduled run. If a fact is missing, say unknown.", approveNodeId: null });
    const status = result.ok ? result.status : "error";
    await sql`update visual_schedules set last_status = ${status}, next_run_at = now() + (${row.interval_minutes} * interval '1 minute') where id = ${row.id}`;
    results.push({ workflowId: row.workflow_id, status });
  }
  return { ok: true as const, ran: results.length, results, note: results.length ? "Due schedules ran." : "Nothing is due." };
}

export async function receiveWebhook(token: string, body: string) {
  const sql = await db();
  const hash = tokenHash(token);
  const rows = await sql<{ user_id: string; workflow_id: number }>`select user_id, workflow_id from webhook_endpoints where token_hash = ${hash}`;
  if (!rows[0]) return { ok: false as const, error: "Unknown webhook." };
  const result = await runVisual(rows[0].user_id, { workflowId: rows[0].workflow_id, prompt: body.trim().slice(0, 4000) || "Webhook with an empty body.", approveNodeId: null });
  if (!result.ok) return { ok: false as const, error: result.error };
  return { ok: true as const, status: result.status, note: result.note };
}
