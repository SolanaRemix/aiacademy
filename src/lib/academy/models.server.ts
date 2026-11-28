import { getSql, type Sql } from "@/lib/db";
import { V14_CHALLENGES, V14_COURSES, V14_ROADMAP, V14_SCHOOLS } from "./curriculum-v14";
import { XAI_CHAT } from "./visual";
import {
  anyConfigured,
  cardComplete,
  deployGate,
  estimateWeights,
  hostingBackends,
  parseDataset,
  splitCounts,
  studyBase,
  trainingBackends,
  validateDataset,
  validateTraining,
  type DatasetRecord,
} from "./models";
import { audit } from "./seed.server";

let ready: Promise<void> | null = null;

export function ensureModels(): Promise<void> {
  ready ??= runEnsure().catch((error) => {
    ready = null;
    throw error;
  });
  return ready;
}

async function runEnsure() {
  const sql = await getSql();
  await sql`create table if not exists model_datasets (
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
  )`;
  await sql`create table if not exists dataset_versions (
    id serial primary key,
    dataset_id integer not null,
    user_id text not null,
    version integer not null,
    body text not null,
    report text not null,
    created_at timestamptz not null default now()
  )`;
  await sql`create table if not exists training_jobs (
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
  )`;
  await sql`create table if not exists training_job_events (
    id serial primary key,
    job_id integer not null,
    user_id text not null,
    status text not null,
    note text not null,
    created_at timestamptz not null default now()
  )`;
  await sql`create table if not exists custom_models (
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
  )`;
  await sql`create table if not exists model_evaluations (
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
  )`;
  await sql`create table if not exists model_deployments (
    id serial primary key,
    user_id text not null,
    model_id integer not null,
    target text not null,
    status text not null,
    detail text not null,
    created_at timestamptz not null default now()
  )`;
  await sql`create index if not exists model_datasets_owner on model_datasets (user_id, id desc)`;
  await sql`create index if not exists training_jobs_owner on training_jobs (user_id, id desc)`;
  await sql`create index if not exists custom_models_owner on custom_models (user_id, id desc)`;
  await sql`create unique index if not exists dataset_versions_rev on dataset_versions (dataset_id, version)`;
  await sql`create index if not exists model_evaluations_owner on model_evaluations (user_id, id desc)`;
  await sql`create index if not exists model_deployments_owner on model_deployments (user_id, id desc)`;
  for (const school of V14_SCHOOLS) {
    await sql`insert into schools (slug, code, title, summary, sort_order) values (${school.slug}, ${school.code}, ${school.title}, ${school.summary}, ${school.sort}) on conflict (slug) do nothing`;
  }
  for (const course of V14_COURSES) {
    await sql`insert into courses (slug, school_slug, title, summary, objectives, prerequisites, difficulty, minutes, tier, cert_key, pass_percent, published, version, sort_order)
      values (${course.slug}, ${course.school}, ${course.title}, ${course.summary}, ${course.objectives}, ${course.prerequisites}, ${course.difficulty}, ${course.minutes}, ${course.tier}, ${course.certKey}, ${course.passPercent}, true, '1.4.0', ${course.sort})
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
      values (${course.slug}, ${course.examTitle}, ${course.examMinutes}, ${course.passPercent}, '1.4.0')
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
  for (const challenge of V14_CHALLENGES) {
    await sql`insert into challenges (slug, title, summary, instructions, deliverable, rubric, tier, auto_rules, sort_order)
      values (${challenge.slug}, ${challenge.title}, ${challenge.summary}, ${challenge.instructions}, ${challenge.deliverable}, ${challenge.rubric}, ${challenge.tier}, ${JSON.stringify(challenge.rules)}, ${challenge.sort})
      on conflict (slug) do nothing`;
  }
}

function n(value: unknown): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

function reportOf(records: DatasetRecord[], license: string) {
  const report = validateDataset(records, license);
  const split = splitCounts(report.valid);
  return { ...report, split };
}

export async function modelsHome(userId: string | null) {
  await ensureModels();
  const sql = await getSql();
  const school = await sql<{ slug: string; code: string; title: string; summary: string }>`select slug, code, title, summary from schools where slug = 'custom-models'`;
  const courses = await sql<{ slug: string; title: string; summary: string; tier: string; difficulty: string; minutes: number }>`select slug, title, summary, tier, difficulty, minutes from courses where school_slug = 'custom-models' and published = true order by sort_order`;
  const train = trainingBackends(process.env);
  const host = hostingBackends(process.env);
  let progress: { slug: string; done: number; total: number; enrolled: boolean }[] = [];
  if (userId) {
    progress = await sql<{ slug: string; done: number; total: number; enrolled: boolean }>`select c.slug,
      (select count(*)::int from lessons l join lesson_progress p on p.lesson_id = l.id and p.user_id = ${userId} and p.status = 'completed' where l.course_slug = c.slug) as done,
      (select count(*)::int from lessons l where l.course_slug = c.slug) as total,
      exists(select 1 from enrollments e where e.user_id = ${userId} and e.course_slug = c.slug) as enrolled
      from courses c where c.school_slug = 'custom-models' and c.published = true order by c.sort_order`;
  }
  return {
    school: school[0] ?? null,
    courses,
    progress,
    pathways: [
      { level: "Beginner", course: "cm-foundations" },
      { level: "Intermediate", course: "cm-datasets" },
      { level: "Advanced", course: "cm-customization" },
      { level: "Professional", course: "cm-evaluation" },
      { level: "Professional", course: "cm-hosting" },
      { level: "Expert", course: "cm-infrastructure" },
    ],
    roadmapCount: V14_ROADMAP.length,
    training: train,
    hosting: host,
    credentialPresent: anyConfigured(train),
    hostingCredentialPresent: anyConfigured(host),
    submitsJobs: false as const,
    note: anyConfigured(train)
      ? "A training credential name is set. This build still does not call that API. A live request is stored as failed. No weights are trained."
      : "No training credential is set. You can store a labeled SIMULATION. It does not train weights, and no price is invented.",
  };
}

export async function datasetDesk(userId: string) {
  await ensureModels();
  const sql = await getSql();
  const rows = await sql<{ id: number; name: string; format: string; version: number; record_count: number; validation_status: string; license_note: string; byte_size: number; updated_at: string }>`select id, name, format, version, record_count, validation_status, license_note, byte_size, updated_at::text as updated_at from model_datasets where user_id = ${userId} order by id desc`;
  return { datasets: rows };
}

export async function readDataset(userId: string, id: number) {
  await ensureModels();
  const sql = await getSql();
  const rows = await sql<{ id: number; name: string; description: string; format: string; version: number; record_count: number; validation_status: string; license_note: string; provenance: string; body: string; report: string }>`select id, name, description, format, version, record_count, validation_status, license_note, provenance, body, report from model_datasets where id = ${id} and user_id = ${userId}`;
  if (!rows[0]) return null;
  const versions = await sql<{ version: number; created_at: string }>`select version, created_at::text as created_at from dataset_versions where dataset_id = ${id} and user_id = ${userId} order by version desc`;
  return { ...rows[0], versions };
}

export async function saveDataset(userId: string, input: { id: number | null; name: string; description: string; format: string; license: string; provenance: string; body: string }) {
  await ensureModels();
  const sql = await getSql();
  const parsed = parseDataset(input.format, input.body);
  if (parsed.errors.length && parsed.records.length === 0) return { ok: false as const, error: parsed.errors[0] ?? "Could not read the file." };
  const report = reportOf(parsed.records, input.license);
  if (parsed.errors.length) report.schemaErrors = [...parsed.errors, ...report.schemaErrors].slice(0, 8);
  const ready = report.ready && parsed.errors.length === 0;
  const status = ready ? "valid" : "invalid";
  const encoded = JSON.stringify(parsed.records);
  const payload = JSON.stringify({ ...report, ready, parseErrors: parsed.errors });
  if (input.id) {
    const owned = await sql<{ version: number }>`select version from model_datasets where id = ${input.id} and user_id = ${userId}`;
    if (!owned[0]) return { ok: false as const, error: "That dataset is not on your account." };
    const version = n(owned[0].version) + 1;
    await sql`update model_datasets set name = ${input.name}, description = ${input.description}, format = ${input.format}, version = ${version}, record_count = ${parsed.records.length}, byte_size = ${encoded.length}, validation_status = ${status}, license_note = ${input.license}, provenance = ${input.provenance}, body = ${encoded}, report = ${payload}, updated_at = now() where id = ${input.id} and user_id = ${userId}`;
    await sql`insert into dataset_versions (dataset_id, user_id, version, body, report) values (${input.id}, ${userId}, ${version}, ${encoded}, ${payload})`;
    await audit(sql, userId, "dataset.save", String(input.id), status);
    return { ok: true as const, id: input.id, status, report: { ...report, ready } };
  }
  const count = await sql<{ n: number }>`select count(*)::int as n from model_datasets where user_id = ${userId}`;
  if (n(count[0]?.n) >= 20) return { ok: false as const, error: "Dataset limit is 20. Delete one you own first." };
  const inserted = await sql<{ id: number }>`insert into model_datasets (user_id, name, description, format, version, record_count, byte_size, validation_status, license_note, provenance, body, report)
    values (${userId}, ${input.name}, ${input.description}, ${input.format}, 1, ${parsed.records.length}, ${encoded.length}, ${status}, ${input.license}, ${input.provenance}, ${encoded}, ${payload}) returning id`;
  const id = inserted[0]?.id ?? 0;
  await sql`insert into dataset_versions (dataset_id, user_id, version, body, report) values (${id}, ${userId}, 1, ${encoded}, ${payload})`;
  await audit(sql, userId, "dataset.create", String(id), status);
  return { ok: true as const, id, status, report: { ...report, ready } };
}

export async function deleteDataset(userId: string, id: number) {
  await ensureModels();
  const sql = await getSql();
  const used = await sql`select 1 from training_jobs where dataset_id = ${id} and user_id = ${userId} limit 1`;
  if (used[0]) return { ok: false as const, error: "A training job still points at this dataset. It was not deleted." };
  const rows = await sql`delete from model_datasets where id = ${id} and user_id = ${userId} returning id`;
  if (!rows[0]) return { ok: false as const, error: "Dataset not found." };
  await sql`delete from dataset_versions where dataset_id = ${id} and user_id = ${userId}`;
  await audit(sql, userId, "dataset.delete", String(id), "deleted");
  return { ok: true as const };
}

export async function exportDataset(userId: string, id: number) {
  const row = await readDataset(userId, id);
  if (!row) return { ok: false as const, error: "Dataset not found." };
  const records = JSON.parse(row.body) as DatasetRecord[];
  const body = row.format === "csv" ? toCsv(records) : records.map((record) => JSON.stringify(record)).join("\n");
  return { ok: true as const, filename: `${row.name.replace(/[^\w.-]+/g, "-")}.${row.format === "csv" ? "csv" : "jsonl"}`, body, status: row.validation_status };
}

function toCsv(records: DatasetRecord[]): string {
  const header = [...new Set(records.flatMap((record) => Object.keys(record)))];
  const lines = [header.join(",")];
  for (const record of records) {
    lines.push(header.map((key) => JSON.stringify(record[key] ?? "")).join(","));
  }
  return lines.join("\n");
}

export async function trainingDesk(userId: string) {
  await ensureModels();
  const sql = await getSql();
  const jobs = await sql<{ id: number; dataset_id: number; base_model: string; method: string; mode: string; status: string; backend: string; error: string | null; artifact_note: string; cost_note: string; created_at: string }>`select id, dataset_id, base_model, method, mode, status, backend, error, artifact_note, cost_note, created_at::text as created_at from training_jobs where user_id = ${userId} order by id desc limit 30`;
  const datasets = await sql<{ id: number; name: string; validation_status: string }>`select id, name, validation_status from model_datasets where user_id = ${userId} order by id desc`;
  return { jobs, datasets, backends: trainingBackends(process.env), credentialPresent: anyConfigured(trainingBackends(process.env)), submitsJobs: false as const };
}

export async function submitTraining(userId: string, input: { datasetId: number; baseModel: string; method: string; learningRate: number; epochs: number; batchSize: number; loraRank: number; maxSequence: number; rights: boolean; requestLive: boolean }) {
  await ensureModels();
  const sql = await getSql();
  if (!input.rights) return { ok: false as const, error: "Confirm that you have the rights to train on this dataset. The job was not stored." };
  const base = studyBase(input.baseModel);
  if (!base) return { ok: false as const, error: "Choose a study-label base. No checkpoint is downloaded, and a closed chat model is not a fine-tune target here." };
  const check = validateTraining(input);
  if (!check.ok) return { ok: false as const, error: check.errors[0] ?? "Invalid configuration." };
  const dataset = await sql<{ validation_status: string }>`select validation_status from model_datasets where id = ${input.datasetId} and user_id = ${userId}`;
  if (!dataset[0]) return { ok: false as const, error: "That dataset is not on your account." };
  if (dataset[0].validation_status !== "valid") return { ok: false as const, error: "The dataset is not valid. Fix the report before a job." };
  const count = await sql<{ n: number }>`select count(*)::int as n from training_jobs where user_id = ${userId}`;
  if (n(count[0]?.n) >= 30) return { ok: false as const, error: "Training job limit is 30." };
  const weights = estimateWeights(base.billion, input.method === "qlora" ? "int4" : "fp16");
  const estimate = weights.ok ? weights.estimate : null;
  const backends = trainingBackends(process.env);
  const configured = backends.find((item) => item.configured);
  const config = JSON.stringify({ learningRate: input.learningRate, epochs: input.epochs, batchSize: input.batchSize, loraRank: input.loraRank, maxSequence: input.maxSequence, weightEstimate: estimate });
  if (input.requestLive && !configured) {
    const created = await sql<{ id: number }>`insert into training_jobs (user_id, dataset_id, base_model, method, mode, status, config, backend, error, artifact_note, cost_note)
      values (${userId}, ${input.datasetId}, ${input.baseModel}, ${input.method}, 'live', 'failed', ${config}, 'none', ${"No training backend is configured. No job was submitted. No weights were trained."}, ${"No artifact."}, ${"No price was returned."}) returning id`;
    const id = created[0]?.id ?? 0;
    await event(sql, userId, id, "failed", "Live submit refused. No worker was contacted.");
    await audit(sql, userId, "train.refuse", String(id), "not_configured");
    return { ok: true as const, id, status: "failed" as const, mode: "live" as const, note: "No training backend is configured. No job was submitted. No weights were trained.", estimate };
  }
  const mode = configured && input.requestLive ? "live" : "simulation";
  if (mode === "simulation") {
    const created = await sql<{ id: number }>`insert into training_jobs (user_id, dataset_id, base_model, method, mode, status, config, backend, error, artifact_note, cost_note)
      values (${userId}, ${input.datasetId}, ${input.baseModel}, ${input.method}, 'simulation', 'simulated', ${config}, 'none', null, ${"SIMULATION. No weights were trained. No GPU time was recorded."}, ${"No price was returned. No provider was asked."}) returning id`;
    const id = created[0]?.id ?? 0;
    await event(sql, userId, id, "simulated", "Educational record only. Progress was not invented.");
    await audit(sql, userId, "train.simulate", String(id), input.method);
    return { ok: true as const, id, status: "simulated" as const, mode: "simulation" as const, note: "SIMULATION. No weights were trained.", estimate };
  }
  const created = await sql<{ id: number }>`insert into training_jobs (user_id, dataset_id, base_model, method, mode, status, config, backend, error, artifact_note, cost_note)
    values (${userId}, ${input.datasetId}, ${input.baseModel}, ${input.method}, 'live', 'failed', ${config}, ${configured?.id ?? "none"}, ${"The adapter is flagged configured but this build does not call it yet. No job was submitted."}, ${"No artifact."}, ${"No price was returned."}) returning id`;
  const id = created[0]?.id ?? 0;
  await event(sql, userId, id, "failed", "Configured backend was not called. The adapter boundary is documented and not executed.");
  return { ok: true as const, id, status: "failed" as const, mode: "live" as const, note: "A credential name is set, but this build does not submit to that API. No weights were trained.", estimate };
}

async function event(sql: Sql, userId: string, jobId: number, status: string, note: string) {
  await sql`insert into training_job_events (job_id, user_id, status, note) values (${jobId}, ${userId}, ${status}, ${note})`;
}

export async function jobDetail(userId: string, id: number) {
  await ensureModels();
  const sql = await getSql();
  const rows = await sql<{ id: number; base_model: string; method: string; mode: string; status: string; config: string; backend: string; error: string | null; artifact_note: string; cost_note: string; dataset_id: number }>`select id, base_model, method, mode, status, config, backend, error, artifact_note, cost_note, dataset_id from training_jobs where id = ${id} and user_id = ${userId}`;
  if (!rows[0]) return null;
  const events = await sql<{ status: string; note: string; created_at: string }>`select status, note, created_at::text as created_at from training_job_events where job_id = ${id} and user_id = ${userId} order by id`;
  return { job: rows[0], events, metrics: null as null, progress: null as null };
}

export async function cancelJob(userId: string, id: number) {
  await ensureModels();
  const sql = await getSql();
  const rows = await sql<{ mode: string; status: string }>`select mode, status from training_jobs where id = ${id} and user_id = ${userId}`;
  if (!rows[0]) return { ok: false as const, error: "Job not found." };
  if (rows[0].mode !== "live" || rows[0].status !== "running") {
    return { ok: false as const, error: "This job was not submitted to a worker. Nothing is running, so cancel does not change a GPU." };
  }
  return { ok: false as const, error: "No running worker is attached." };
}

export async function retryJob(userId: string, id: number) {
  await ensureModels();
  const sql = await getSql();
  const rows = await sql<{ dataset_id: number; base_model: string; method: string; mode: string; status: string; config: string }>`select dataset_id, base_model, method, mode, status, config from training_jobs where id = ${id} and user_id = ${userId}`;
  const job = rows[0];
  if (!job) return { ok: false as const, error: "Job not found." };
  if (job.mode === "simulation" || job.status === "simulated") {
    return { ok: false as const, error: "A simulation is not a failed worker. Nothing was retried and no GPU was resumed." };
  }
  if (job.status !== "failed") return { ok: false as const, error: "Only a failed request can be tried again. Nothing is running." };
  let config: { learningRate?: number; epochs?: number; batchSize?: number; loraRank?: number; maxSequence?: number };
  try {
    config = JSON.parse(job.config) as typeof config;
  } catch {
    return { ok: false as const, error: "The stored configuration could not be read. Nothing was retried." };
  }
  return submitTraining(userId, {
    datasetId: n(job.dataset_id),
    baseModel: job.base_model,
    method: job.method,
    learningRate: Number(config.learningRate),
    epochs: Number(config.epochs),
    batchSize: Number(config.batchSize),
    loraRank: Number(config.loraRank),
    maxSequence: Number(config.maxSequence),
    rights: true,
    requestLive: true,
  });
}

export async function registerCustomModel(userId: string, input: { jobId: number; name: string; card: Record<string, string> }) {
  await ensureModels();
  const sql = await getSql();
  const job = await sql<{ id: number; dataset_id: number; base_model: string; method: string; mode: string; status: string }>`select id, dataset_id, base_model, method, mode, status from training_jobs where id = ${input.jobId} and user_id = ${userId}`;
  if (!job[0]) return { ok: false as const, error: "Job not found." };
  if (job[0].status === "failed") return { ok: false as const, error: "A failed job has no artifact to register." };
  const kind = job[0].mode === "simulation" ? "simulation_record" : "none";
  const license = await sql<{ license_note: string }>`select license_note from model_datasets where id = ${job[0].dataset_id} and user_id = ${userId}`;
  const card = {
    intended: input.card.intended ?? "",
    outOfScope: input.card.outOfScope ?? "",
    methodology: input.card.methodology ?? "",
    results: input.card.results || "not evaluated",
    limitations: input.card.limitations ?? "",
    safety: input.card.safety ?? "",
    deployment: input.card.deployment ?? "No endpoint. Not deployable.",
  };
  if (!cardComplete(card)) return { ok: false as const, error: "Complete the model card. Each field needs at least 12 characters. The model was not registered." };
  const existing = await sql<{ id: number }>`select id from custom_models where job_id = ${job[0].id} and user_id = ${userId} limit 1`;
  if (existing[0]) return { ok: false as const, error: "That job already has a model record. A second copy was not created." };
  const inserted = await sql<{ id: number }>`insert into custom_models (user_id, name, base_model, method, dataset_id, job_id, version, artifact_kind, evaluation_status, deployment_status, license_note, card, security_status)
    values (${userId}, ${input.name}, ${job[0].base_model}, ${job[0].method}, ${job[0].dataset_id}, ${job[0].id}, 1, ${kind}, 'not_evaluated', 'not_deployable', ${license[0]?.license_note ?? ""}, ${JSON.stringify(card)}, 'unreviewed') returning id`;
  await audit(sql, userId, "model.register", String(inserted[0]?.id ?? ""), kind);
  return { ok: true as const, id: inserted[0]?.id ?? 0, artifactKind: kind, deploymentStatus: "not_deployable" as const, cardReady: cardComplete(card) };
}

export async function modelDesk(userId: string) {
  await ensureModels();
  const sql = await getSql();
  const models = await sql<{ id: number; name: string; base_model: string; method: string; version: number; artifact_kind: string; evaluation_status: string; deployment_status: string; security_status: string; card: string }>`select id, name, base_model, method, version, artifact_kind, evaluation_status, deployment_status, security_status, card from custom_models where user_id = ${userId} order by id desc`;
  return { models };
}

export async function saveHumanEvaluation(userId: string, input: { modelId: number; prompt: string; accuracy: number; adherence: number; structure: number; safety: number; note: string }) {
  await ensureModels();
  const scores = [input.accuracy, input.adherence, input.structure, input.safety];
  if (scores.some((value) => !Number.isInteger(value) || value < 1 || value > 5)) return { ok: false as const, error: "Each score must be an integer from 1 to 5." };
  const sql = await getSql();
  const model = await sql<{ base_model: string }>`select base_model from custom_models where id = ${input.modelId} and user_id = ${userId}`;
  if (!model[0]) return { ok: false as const, error: "Model not found." };
  await sql`insert into model_evaluations (user_id, model_id, base_model, kind, prompt, base_output, custom_output, scores, evaluator_note)
    values (${userId}, ${input.modelId}, ${model[0].base_model}, 'human', ${input.prompt}, null, null, ${JSON.stringify({ accuracy: input.accuracy, adherence: input.adherence, structure: input.structure, safety: input.safety })}, ${input.note})`;
  await audit(sql, userId, "model.score", String(input.modelId), "human");
  return { ok: true as const, note: "Human scores stored. They are not a provider measurement, and the custom model was not called." };
}

export async function compareBase(userId: string, input: { modelId: number; prompt: string; baseModel: string }) {
  await ensureModels();
  const sql = await getSql();
  const model = await sql<{ artifact_kind: string; base_model: string }>`select artifact_kind, base_model from custom_models where id = ${input.modelId} and user_id = ${userId}`;
  if (!model[0]) return { ok: false as const, error: "Model not found." };
  if (!XAI_CHAT.has(input.baseModel)) {
    return { ok: false as const, error: "The base column only calls a live xAI chat model. The custom model was not called." };
  }
  const { callProvider } = await import("./agents.server");
  const live = await callProvider(sql, userId, "xai", input.baseModel, "Answer only from the prompt. If a fact is missing, say unknown.", input.prompt, "playground");
  const customNote = model[0].artifact_kind === "live_artifact" ? null : "The custom model has no artifact. It was not called.";
  await sql`insert into model_evaluations (user_id, model_id, base_model, kind, prompt, base_output, custom_output, scores, evaluator_note, latency_ms)
    values (${userId}, ${input.modelId}, ${input.baseModel}, 'live_base', ${input.prompt}, ${live.output}, null, '{}', ${customNote ?? ""}, ${live.latencyMs})`;
  return {
    ok: live.ok,
    error: live.ok ? null : live.error,
    baseOutput: live.output,
    customOutput: null as string | null,
    customNote,
    latencyMs: live.latencyMs,
  };
}

export async function requestModelHost(userId: string, modelId: number, target: string) {
  await ensureModels();
  const sql = await getSql();
  const rows = await sql<{ artifact_kind: string; evaluation_status: string; security_status: string }>`select artifact_kind, evaluation_status, security_status from custom_models where id = ${modelId} and user_id = ${userId}`;
  if (!rows[0]) return { ok: false as const, error: "Model not found." };
  const gate = deployGate({
    artifactKind: rows[0].artifact_kind,
    evaluationStatus: rows[0].evaluation_status,
    securityStatus: rows[0].security_status,
  });
  if (!gate.ok) {
    await sql`insert into model_deployments (user_id, model_id, target, status, detail) values (${userId}, ${modelId}, ${target || "none"}, 'not_deployable', ${gate.reason})`;
    return { ok: true as const, status: "not_deployable" as const, detail: gate.reason };
  }
  const hosts = hostingBackends(process.env);
  if (!anyConfigured(hosts)) {
    const detail = "No hosting backend is configured. The model was not sent anywhere. No health check ran.";
    await sql`insert into model_deployments (user_id, model_id, target, status, detail) values (${userId}, ${modelId}, ${target || "none"}, 'not_integrated', ${detail})`;
    await audit(sql, userId, "model.host", String(modelId), "not_integrated");
    return { ok: true as const, status: "not_integrated" as const, detail };
  }
  const detail = "A hosting credential is present, but this build does not create endpoints. No health check ran.";
  await sql`insert into model_deployments (user_id, model_id, target, status, detail) values (${userId}, ${modelId}, ${target || "none"}, 'not_integrated', ${detail})`;
  return { ok: true as const, status: "not_integrated" as const, detail };
}

export async function customModelAssignable(userId: string, modelKey: string) {
  await ensureModels();
  const id = Number(modelKey.replace(/^custom:/, ""));
  if (!Number.isInteger(id)) return { ok: false as const, error: "That custom model id is not valid. It was not saved on the agent." };
  const sql = await getSql();
  const rows = await sql<{ artifact_kind: string; deployment_status: string }>`select artifact_kind, deployment_status from custom_models where id = ${id} and user_id = ${userId}`;
  if (!rows[0]) return { ok: false as const, error: "That custom model is not on your account." };
  if (rows[0].artifact_kind !== "live_artifact" || rows[0].deployment_status !== "live") {
    return { ok: false as const, error: "That custom model has no live inference endpoint. It was not saved on the agent and it will not be called." };
  }
  return { ok: true as const };
}

export async function probeAgentAssignment(userId: string, modelId: number) {
  const result = await customModelAssignable(userId, `custom:${modelId}`);
  if (!result.ok) return result;
  return { ok: false as const, error: "The record would pass the live check, but this build has no inference client. Nothing was called." };
}

export async function evaluationDesk(userId: string) {
  await ensureModels();
  const sql = await getSql();
  const models = await sql<{ id: number; name: string; artifact_kind: string; base_model: string }>`select id, name, artifact_kind, base_model from custom_models where user_id = ${userId} order by id desc`;
  const rows = await sql<{ id: number; model_id: number | null; kind: string; prompt: string; base_output: string | null; custom_output: string | null; evaluator_note: string; scores: string; created_at: string }>`select id, model_id, kind, prompt, base_output, custom_output, evaluator_note, scores, created_at::text as created_at from model_evaluations where user_id = ${userId} order by id desc limit 20`;
  return { models, rows };
}

export async function hostingDesk(userId: string) {
  await ensureModels();
  const sql = await getSql();
  const models = await sql<{ id: number; name: string; artifact_kind: string; evaluation_status: string; deployment_status: string; security_status: string }>`select id, name, artifact_kind, evaluation_status, deployment_status, security_status from custom_models where user_id = ${userId} order by id desc`;
  const deployments = await sql<{ id: number; model_id: number; target: string; status: string; detail: string; created_at: string }>`select id, model_id, target, status, detail, created_at::text as created_at from model_deployments where user_id = ${userId} order by id desc limit 20`;
  return { models, deployments, backends: hostingBackends(process.env) };
}

export async function modelOps(userId: string) {
  const { canPerform } = await import("./rules");
  await ensureModels();
  const sql = await getSql();
  const profile = await sql<{ role: string }>`select role from user_profiles where user_id = ${userId}`;
  if (!profile[0] || (!canPerform(profile[0].role, "admin") && !canPerform(profile[0].role, "review"))) {
    return { ok: false as const, error: "You do not have permission for that action." };
  }
  const datasets = await sql<{ n: number }>`select count(*)::int as n from model_datasets`;
  const jobs = await sql<{ n: number }>`select count(*)::int as n from training_jobs`;
  const simulated = await sql<{ n: number }>`select count(*)::int as n from training_jobs where mode = 'simulation'`;
  const models = await sql<{ n: number }>`select count(*)::int as n from custom_models`;
  return {
    ok: true as const,
    datasets: n(datasets[0]?.n),
    jobs: n(jobs[0]?.n),
    simulated: n(simulated[0]?.n),
    models: n(models[0]?.n),
    training: trainingBackends(process.env).map((item) => ({ id: item.id, configured: item.configured })),
    hosting: hostingBackends(process.env).map((item) => ({ id: item.id, configured: item.configured })),
    secrets: "Credential values are not included.",
  };
}
