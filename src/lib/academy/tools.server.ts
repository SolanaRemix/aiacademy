import { createHash, randomBytes } from "node:crypto";
import { lookup } from "node:dns/promises";
import { getSql, type Sql } from "@/lib/db";
import { V12_COURSES } from "./curriculum-v12";
import { EMBED_MODEL } from "./engineering";
import { blockedHost, isPrivateAddress } from "./net";
import { refusePython, runJavaScript } from "./sandbox";

let ready: Promise<void> | null = null;

export async function ensureProduction(sql: Sql) {
  ready ??= (async () => {
    await sql`create table if not exists user_records (
      user_id text not null,
      collection text not null,
      item_key text not null,
      value text not null,
      updated_at timestamptz not null default now(),
      primary key (user_id, collection, item_key)
    )`;
    await sql`create table if not exists academy_messages (
      id serial primary key,
      from_user_id text not null,
      to_user_id text,
      to_email text not null,
      subject text not null,
      body text not null,
      status text not null,
      detail text not null default '',
      created_at timestamptz not null default now()
    )`;
    await sql`create table if not exists visual_schedules (
      id serial primary key,
      workflow_id integer not null,
      user_id text not null,
      interval_minutes integer not null,
      prompt text not null default '',
      next_run_at timestamptz not null,
      enabled boolean not null default true,
      last_status text not null default 'scheduled',
      unique (workflow_id, user_id)
    )`;
    await sql`create table if not exists webhook_endpoints (
      id serial primary key,
      user_id text not null,
      workflow_id integer not null,
      token_hash text not null unique,
      created_at timestamptz not null default now(),
      unique (user_id, workflow_id)
    )`;
    await sql`create table if not exists checkout_orders (
      id serial primary key,
      user_id text not null,
      plan_key text not null,
      status text not null,
      detail text not null,
      created_at timestamptz not null default now()
    )`;
    await sql`alter table knowledge_chunks add column if not exists embedding text`;
    await sql`alter table code_execution_jobs add column if not exists output text`;
    const price = "No card is collected in the app. Request the plan and an administrator confirms it. Stripe opens only when a price id is configured.";
    await sql`update plans set price_label = ${"No card is collected. The free plan applies immediately."} where key = 'free' and (price_label like '%no card checkout%' or price_label like '%not connected%')`;
    await sql`update plans set price_label = ${price} where key <> 'free' and (price_label like '%not connected%' or price_label like '%no card checkout%')`;
    await sql`update editorial_notes set body = ${"Card numbers are not accepted. Requesting a paid plan stores an order as awaiting confirmation. An administrator confirms it before the plan changes. Stripe is used only when a secret key and a price id are both configured. This note is not a receipt."} where title = 'Payments are not connected'`;
    const retrieval = V12_COURSES.find((course) => course.slug === "rag-and-models")?.lessons.find((lesson) => lesson.slug === "retrieval-is-not-training");
    if (retrieval) await sql`update lessons set body = ${retrieval.body} where slug = 'retrieval-is-not-training' and body like '%not configured%'`;
    await sql`update exam_questions set prompt = ${"Retrieval in this studio is:"}, choices = ${JSON.stringify(["A neural embedding from a model vendor.", "A local hash vector, not a neural embedding.", "Fine-tuning.", "A public web crawl."])}, explanation = ${"local-hash-embed-v1 hashes words and word pairs. It is not a vendor embedding."} where prompt = ${"Keyword overlap in this studio is:"}`;
    await sql`update courses set summary = ${"Separate retrieval, embeddings, fine-tuning, and prompt changes. Practice local-hash retrieval without calling it a neural embedding."} where slug = 'rag-and-models' and summary like '%keyword retrieval%'`;
  })().catch((error) => {
    ready = null;
    throw error;
  });
  await ready;
}

export function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

async function publicAddress(hostname: string) {
  if (blockedHost(hostname)) return null;
  const resolved = await lookup(hostname, { verbatim: true });
  if (isPrivateAddress(resolved.address) || blockedHost(resolved.address)) return null;
  return resolved.address;
}

export async function safeHttp(method: string, rawUrl: string, body: string) {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return { ok: false as const, output: null, error: "That URL could not be read." };
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return { ok: false as const, output: null, error: "Only http and https URLs are allowed." };
  if (!(await publicAddress(url.hostname))) return { ok: false as const, output: null, error: "That host is private or not allowed. The request was not sent." };
  const verb = method.toUpperCase() === "POST" ? "POST" : "GET";
  const started = Date.now();
  try {
    const response = await fetch(url, {
      method: verb,
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
      headers: verb === "POST" ? { "Content-Type": "text/plain" } : undefined,
      body: verb === "POST" ? body.slice(0, 8000) : undefined,
    });
    if (response.status >= 300 && response.status < 400) {
      return { ok: false as const, output: null, error: `The host redirected (${response.status}). Redirects are not followed.` };
    }
    const raw = await response.text();
    const output = raw.slice(0, 8000);
    return { ok: response.ok, output, error: response.ok ? null : `HTTP ${response.status}`, ms: Date.now() - started };
  } catch (error) {
    return { ok: false as const, output: null, error: error instanceof Error ? error.message : "The request failed.", ms: Date.now() - started };
  }
}

export async function sendAcademyMessage(sql: Sql, userId: string, toEmail: string, subject: string, body: string) {
  const email = toEmail.trim().toLowerCase();
  if (!email.includes("@") || email.length > 200) return { ok: false as const, output: null, error: "Enter an email address." };
  const people = await sql<{ id: string }>`select id from "user" where lower(email) = ${email}`;
  if (people[0]) {
    await sql`insert into academy_messages (from_user_id, to_user_id, to_email, subject, body, status, detail) values (${userId}, ${people[0].id}, ${email}, ${subject.slice(0, 140)}, ${body.slice(0, 4000)}, 'delivered_inbox', 'Delivered inside the academy. No external mail provider was used.')`;
    return { ok: true as const, output: `Delivered to the academy inbox for ${email}. No external provider was called.`, error: null };
  }
  await sql`insert into academy_messages (from_user_id, to_email, subject, body, status, detail) values (${userId}, ${email}, ${subject.slice(0, 140)}, ${body.slice(0, 4000)}, 'not_delivered', 'No SMTP credential is configured, so the message was stored and not sent.')`;
  return { ok: false as const, output: null, error: "That address is not an academy account, and no external mail transport is configured. The message was stored as not delivered." };
}

export async function recordOp(sql: Sql, userId: string, config: Record<string, string>, text: string) {
  if ((config.sql || "").trim()) return { ok: false as const, output: null, error: "Raw SQL is refused. Use get, put, list, or delete." };
  const op = (config.op || "get").toLowerCase();
  const collection = (config.collection || "notes").slice(0, 40);
  const key = (config.key || "latest").slice(0, 80);
  if (!/^[a-z0-9_-]+$/i.test(collection) || !/^[a-z0-9_-]+$/i.test(key)) return { ok: false as const, output: null, error: "Collection and key may use letters, numbers, _ and -." };
  if (op === "put") {
    await sql`insert into user_records (user_id, collection, item_key, value) values (${userId}, ${collection}, ${key}, ${text.slice(0, 8000)}) on conflict (user_id, collection, item_key) do update set value = ${text.slice(0, 8000)}, updated_at = now()`;
    return { ok: true as const, output: `Stored ${collection}/${key}.`, error: null };
  }
  if (op === "delete") {
    await sql`delete from user_records where user_id = ${userId} and collection = ${collection} and item_key = ${key}`;
    return { ok: true as const, output: `Deleted ${collection}/${key} if it existed.`, error: null };
  }
  if (op === "list") {
    const rows = await sql<{ item_key: string; value: string }>`select item_key, value from user_records where user_id = ${userId} and collection = ${collection} order by item_key limit 20`;
    const output = rows.length ? rows.map((row) => `${row.item_key}: ${row.value}`).join("\n") : "This collection has no rows.";
    return { ok: true as const, output, error: null };
  }
  const rows = await sql<{ value: string }>`select value from user_records where user_id = ${userId} and collection = ${collection} and item_key = ${key}`;
  if (!rows[0]) return { ok: true as const, output: "No row for that key.", error: null };
  return { ok: true as const, output: rows[0].value, error: null };
}

export async function searchWeb(sql: Sql, userId: string, query: string) {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return { ok: false as const, output: null, error: "Web search uses xAI and the key is not configured. No result was invented.", sources: [] as string[] };
  const used = await sql<{ n: number }>`select count(*)::int as n from ai_usage_logs where user_id = ${userId} and purpose = 'search' and created_at > now() - interval '1 day' and error is distinct from 'not_configured'`;
  const count = Number(used[0]?.n ?? 0);
  if (count >= 4) return { ok: false as const, output: null, error: "Daily web search limit is 4. This search was not sent.", sources: [] as string[] };
  const started = Date.now();
  try {
    const response = await fetch("https://api.x.ai/v1/responses", {
      method: "POST",
      signal: AbortSignal.timeout(30000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: "grok-4.5",
        input: query.slice(0, 2000),
        tools: [{ type: "web_search" }],
        max_output_tokens: 180,
      }),
    });
    if (!response.ok) {
      await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'search', false, ${"http_" + response.status})`;
      return { ok: false as const, output: null, error: `xAI search returned HTTP ${response.status}. No result was invented.`, sources: [] as string[] };
    }
    const body = await response.json() as { output?: { type?: string; content?: { type?: string; text?: string }[]; action?: { sources?: { url?: string }[] } }[] };
    const sources = (body.output ?? []).flatMap((item) => item.action?.sources?.map((source) => source.url).filter((url): url is string => Boolean(url)) ?? []);
    const text = (body.output ?? []).flatMap((item) => item.content ?? []).find((part) => part.type === "output_text")?.text?.trim() || "";
    if (!text) {
      await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'search', false, 'empty')`;
      return { ok: false as const, output: null, error: "Search returned no answer text. No substitute was stored.", sources };
    }
    await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'search', true, null)`;
    const listed = [...new Set(sources)].slice(0, 5);
    const output = `${text}\n\nSources:\n${listed.length ? listed.join("\n") : "The tool did not return source URLs."}`;
    return { ok: true as const, output, error: null, sources: listed, ms: Date.now() - started };
  } catch {
    await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'search', false, 'timeout_or_network')`;
    return { ok: false as const, output: null, error: "Web search timed out. No result was invented.", sources: [] as string[] };
  }
}

export async function runCode(language: string, source: string) {
  if (language === "python") return refusePython();
  return runJavaScript(source);
}

export async function upsertSchedule(sql: Sql, userId: string, workflowId: number, minutes: number, prompt: string) {
  const interval = Math.min(10080, Math.max(60, Math.round(minutes) || 60));
  await sql`insert into visual_schedules (workflow_id, user_id, interval_minutes, prompt, next_run_at) values (${workflowId}, ${userId}, ${interval}, ${prompt.slice(0, 1000)}, now() + (${interval} * interval '1 minute'))
    on conflict (workflow_id, user_id) do update set interval_minutes = ${interval}, prompt = ${prompt.slice(0, 1000)}, enabled = true, last_status = 'scheduled'`;
  return `Schedule saved. It runs at most every ${interval} minutes when you press Run due. Opening this page does not call a model.`;
}

export async function ensureWebhook(sql: Sql, userId: string, workflowId: number) {
  const existing = await sql<{ id: number }>`select id from webhook_endpoints where user_id = ${userId} and workflow_id = ${workflowId}`;
  const token = randomBytes(24).toString("hex");
  const hash = tokenHash(token);
  if (existing[0]) {
    await sql`update webhook_endpoints set token_hash = ${hash} where id = ${existing[0].id}`;
  } else {
    await sql`insert into webhook_endpoints (user_id, workflow_id, token_hash) values (${userId}, ${workflowId}, ${hash})`;
  }
  return `Webhook ready. POST /api/hooks/${token}\nThe token is shown once in this run. It is stored only as a hash. A call counts against your model cap.`;
}

export async function execTool(sql: Sql, userId: string, workflowId: number, tool: string, config: Record<string, string>, text: string) {
  await ensureProduction(sql);
  if (tool === "http") return safeHttp(config.method || "GET", config.url || "", text);
  if (tool === "email") return sendAcademyMessage(sql, userId, config.to || "", config.subject || "Academy message", text);
  if (tool === "database") return recordOp(sql, userId, config, text);
  if (tool === "web_search") return searchWeb(sql, userId, text || config.query || "");
  if (tool === "schedule") {
    const output = await upsertSchedule(sql, userId, workflowId, Number(config.minutes || 60), text);
    return { ok: true as const, output, error: null };
  }
  if (tool === "webhook") {
    const output = await ensureWebhook(sql, userId, workflowId);
    return { ok: true as const, output, error: null };
  }
  if (tool === "code") {
    const source = (config.source || text).slice(0, 20000);
    const result = await runCode(config.language || "javascript", source);
    return { ok: result.ok, output: result.output, error: result.error, runtime: result.runtime };
  }
  return { ok: false as const, output: null, error: `${tool} is not a tool.` };
}

export { EMBED_MODEL };
