import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Badge, Button, Card, Field, PageHeader, Skeleton, inputClass } from "@/components/ui";
import { V14_CHALLENGES, V14_ROADMAP } from "@/lib/academy/curriculum-v14";
import {
  cancelTrainingJob,
  compareBaseModel,
  deleteDatasetRecord,
  exportDatasetFile,
  getCustomModelDesk,
  getDatasetDesk,
  getEvaluationDesk,
  getHostingDesk,
  getModelsHome,
  getTrainingDesk,
  getTrainingJob,
  probeCustomModel,
  registerModelRecord,
  requestHost,
  retryTrainingJob,
  saveDatasetRecord,
  saveHumanScore,
  submitTrainingJob,
} from "@/lib/academy/fns";
import { PRECISIONS, STUDY_BASES, estimateWeights } from "@/lib/academy/models";
import { XAI_CHAT_MODELS } from "@/lib/academy/visual";

const TABS = ["Datasets", "Training", "Models", "Evaluation", "Hosting", "Planner"] as const;
type Tab = (typeof TABS)[number];

const SAMPLE = `{"instruction":"Name one field this studio accepts.","output":"instruction, text, or messages"}
{"instruction":"What does SIMULATION mean here?","output":"Settings were stored. No weights were trained."}
{"instruction":"Who may use this example?","output":"The person who wrote it. License: owned."}`;

function tone(status: string): "ok" | "warn" | "danger" | "neutral" {
  if (status === "valid") return "ok";
  if (status === "simulated" || status === "simulation" || status === "not_evaluated" || status === "unreviewed") return "warn";
  if (status === "failed" || status === "invalid" || status === "not_deployable" || status === "not_integrated") return "danger";
  return "neutral";
}

function ShellFrame({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <nav className="mb-4 flex gap-2 overflow-x-auto pb-1" aria-label="Custom models">
        <Link to="/academy/custom-models" className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm">School</Link>
        <Link to="/academy/custom-models/studio" className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm">Studio</Link>
        <Link to="/projects" className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm">Projects</Link>
        <Link to="/academy/ai-agents/agent-builder" className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm">Agent Builder</Link>
      </nav>
      {children}
    </Shell>
  );
}

export function CustomModelsSchoolPage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getModelsHome>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getModelsHome().then(setData).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, []);
  const tracks = ["A", "B", "C", "D", "E", "F"];
  return (
    <ShellFrame>
      <PageHeader kicker="School P" title="Custom AI Models & Model Engineering" lede="Train intelligence only when a backend confirms it. This school teaches datasets, customization, evaluation, and hosting. A simulation stores your settings. It does not change weights." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data ? (
        <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 space-y-4">
            <Card glow>
              <p className="text-sm text-muted">{data.note}</p>
              <p className="mt-2 text-sm">Job submission from this app: <Badge tone="warn">not executed</Badge></p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to="/academy/custom-models/studio" className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg">Open the studio</Link>
                <Link to="/courses/$slug" params={{ slug: "cm-foundations" }} className="inline-flex min-h-11 items-center rounded-md bg-surface px-4 text-sm">Start with foundations</Link>
              </div>
            </Card>
            <div className="grid gap-3 sm:grid-cols-2">
              {data.courses.map((course) => (
                <Link key={course.slug} to="/courses/$slug" params={{ slug: course.slug }}>
                  <Card className="h-full hover:shadow-lift">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="accent">{course.tier}</Badge>
                      <Badge>{course.difficulty}</Badge>
                    </div>
                    <h2 className="mt-2 text-lg">{course.title}</h2>
                    <p className="mt-1 text-sm text-muted">{course.summary}</p>
                    <p className="mt-2 text-xs text-faint">{course.minutes} min · pass 80</p>
                  </Card>
                </Link>
              ))}
            </div>
            {data.courses.length === 0 ? <p className="text-sm text-muted">Published courses are not in the database yet.</p> : null}
            <Card>
              <h2 className="text-lg">Seven practicals</h2>
              <p className="mt-1 text-sm text-muted">Submitted on the existing projects desk. A passing phrase check is not a trained model.</p>
              <ul className="mt-3 space-y-2 text-sm">
                {V14_CHALLENGES.map((item) => (
                  <li key={item.slug}><span className="text-fg">{item.title}.</span> <span className="text-muted">{item.summary}</span></li>
                ))}
              </ul>
              <Link to="/projects" className="mt-3 inline-flex text-sm text-primary">Open projects</Link>
            </Card>
          </div>
          <aside className="min-w-0 space-y-4">
            <Card>
              <h2 className="text-lg">Levels</h2>
              <ol className="mt-2 space-y-2 text-sm">
                {data.pathways.map((item) => (
                  <li key={item.course}><span className="text-muted">{item.level}.</span> {data.courses.find((course) => course.slug === item.course)?.title ?? item.course}</li>
                ))}
              </ol>
            </Card>
            <Card>
              <h2 className="text-lg">Adapters</h2>
              <ul className="mt-2 space-y-3 text-sm">
                {data.training.map((item) => (
                  <li key={item.id}>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={item.configured ? "warn" : "neutral"}>{item.configured ? "name set" : "not set"}</Badge>
                      <span>{item.id}</span>
                    </div>
                    <p className="mt-1 text-muted">{item.note}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-faint">Certificates from this school are academy records, not degrees or licenses. Fine-tune, deployment, and architect credentials wait for review.</p>
            </Card>
            <Card>
              <h2 className="text-lg">Unpublished roadmap</h2>
              <p className="mt-1 text-sm text-muted">{data.roadmapCount} lesson titles. They are not enrollable courses.</p>
              {tracks.map((track) => (
                <details key={track} className="mt-2">
                  <summary className="min-h-11 cursor-pointer text-sm">Track {track}</summary>
                  <ul className="mt-1 space-y-1 text-xs text-muted">
                    {V14_ROADMAP.filter((item) => item.track === track).map((item) => (
                      <li key={item.code}>{item.code} · {item.title}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </Card>
          </aside>
        </div>
      ) : null}
    </ShellFrame>
  );
}

export function CustomModelsStudioPage() {
  return (
    <Gate>
      <ShellFrame>
        <Studio />
      </ShellFrame>
    </Gate>
  );
}

function Studio() {
  const [tab, setTab] = useState<Tab>("Datasets");
  const [message, setMessage] = useState<string | null>(null);
  const [datasets, setDatasets] = useState<Awaited<ReturnType<typeof getDatasetDesk>> | null>(null);
  const [jobs, setJobs] = useState<Awaited<ReturnType<typeof getTrainingDesk>> | null>(null);
  const [models, setModels] = useState<Awaited<ReturnType<typeof getCustomModelDesk>> | null>(null);
  const [evals, setEvals] = useState<Awaited<ReturnType<typeof getEvaluationDesk>> | null>(null);
  const [hosts, setHosts] = useState<Awaited<ReturnType<typeof getHostingDesk>> | null>(null);
  const [log, setLog] = useState<Awaited<ReturnType<typeof getTrainingJob>> | null>(null);
  const [name, setName] = useState("Lesson examples");
  const [license, setLicense] = useState("owned");
  const [provenance, setProvenance] = useState("Written by me for this lesson.");
  const [body, setBody] = useState(SAMPLE);
  const [format, setFormat] = useState("jsonl");
  const [datasetId, setDatasetId] = useState<number | null>(null);
  const [report, setReport] = useState<string | null>(null);
  const [baseModel, setBaseModel] = useState<string>(STUDY_BASES[1].id);
  const [method, setMethod] = useState("lora");
  const [epochs, setEpochs] = useState(1);
  const [batch, setBatch] = useState(1);
  const [rank, setRank] = useState(8);
  const [sequence, setSequence] = useState(512);
  const [rate, setRate] = useState("0.0002");
  const [rights, setRights] = useState(false);
  const [live, setLive] = useState(false);
  const [jobId, setJobId] = useState<number | null>(null);
  const [modelName, setModelName] = useState("Study adapter");
  const [card, setCard] = useState({ intended: "", outOfScope: "", methodology: "", limitations: "", safety: "", deployment: "No endpoint. Not deployable." });
  const [evalModel, setEvalModel] = useState<number | null>(null);
  const [prompt, setPrompt] = useState("What did this experiment train?");
  const [scores, setScores] = useState({ accuracy: 3, adherence: 3, structure: 3, safety: 3 });
  const [billion, setBillion] = useState("7");
  const [precision, setPrecision] = useState("fp16");
  const [plan, setPlan] = useState<ReturnType<typeof estimateWeights> | null>(null);

  useEffect(() => {
    const load = tab === "Datasets" ? getDatasetDesk().then(setDatasets)
      : tab === "Training" || tab === "Models" ? getTrainingDesk().then(setJobs)
        : tab === "Evaluation" ? getEvaluationDesk().then(setEvals)
          : tab === "Hosting" ? getHostingDesk().then(setHosts)
            : Promise.resolve();
    if (tab === "Models") getCustomModelDesk().then(setModels).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
    load.catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
  }, [tab]);

  const aside = tab === "Planner" && plan?.ok ? (
    <Card>
      <h2 className="text-lg">Estimate, not a measurement</h2>
      <p className="mt-2 text-3xl tabular-nums">{plan.estimate.weightGib} GiB</p>
      <p className="text-sm text-muted">Stored weights only. Price: {plan.estimate.price === null ? "not queried" : "unexpected"}.</p>
      <p className="mt-2 text-sm">{plan.estimate.fit}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted">
        {plan.estimate.assumptions.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <p className="mt-2 text-xs text-faint">{plan.estimate.source} · checked {plan.estimate.checked}</p>
    </Card>
  ) : (
    <Card>
      <h2 className="text-lg">What this panel will not do</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
        <li>No loss chart. Metrics stay empty unless a worker returns them.</li>
        <li>No green health light. Hosting does not run a check.</li>
        <li>No public weights. Rows stay on your account.</li>
        <li>Grok is not substituted for a custom model.</li>
      </ul>
      {report ? <p className="mt-3 text-sm">{report}</p> : null}
    </Card>
  );

  return (
    <>
      <PageHeader kicker="Studio" title="Dataset, fine-tune, evaluate, host" lede="Validation is real. Training and hosting in this build are records, not workers. SIMULATION means no weights were trained." />
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Studio sections">
        {TABS.map((item) => (
          <button key={item} type="button" role="tab" aria-selected={tab === item} className={`inline-flex min-h-11 shrink-0 items-center rounded-md px-3 text-sm ${tab === item ? "bg-primary text-primary-fg" : "bg-surface"}`} onClick={() => { setTab(item); setMessage(null); }}>{item}</button>
        ))}
      </div>
      {message ? <p className="mb-3 text-sm text-muted">{message}</p> : null}
      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0 space-y-4">
          {tab === "Datasets" ? (
            <Card>
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Name"><input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} /></Field>
                <Field label="Format">
                  <select className={inputClass} value={format} onChange={(event) => setFormat(event.target.value)}>
                    <option value="jsonl">JSONL</option>
                    <option value="csv">CSV</option>
                  </select>
                </Field>
                <Field label="License">
                  <select className={inputClass} value={license} onChange={(event) => setLicense(event.target.value)}>
                    <option value="owned">owned</option>
                    <option value="cc0">cc0</option>
                    <option value="mit">mit</option>
                    <option value="apache-2.0">apache-2.0</option>
                    <option value="public-domain">public-domain</option>
                  </select>
                </Field>
                <Field label="Provenance"><input className={inputClass} value={provenance} onChange={(event) => setProvenance(event.target.value)} /></Field>
              </div>
              <div className="mt-3"><Field label="Records"><textarea className={`${inputClass} min-h-40 py-2 font-mono text-xs`} value={body} onChange={(event) => setBody(event.target.value)} /></Field></div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button type="button" onClick={() => saveDatasetRecord({ data: { id: datasetId, name, description: "Student dataset", format, license, provenance, body } }).then(async (result) => {
                  if (!result.ok) return setMessage(result.error);
                  setDatasetId(result.id);
                  setReport(`${result.status}. Valid ${result.report.valid}, invalid ${result.report.invalid}, duplicates ${result.report.duplicates}. Token estimate ${result.report.tokenEstimate} (${result.report.tokenNote}). Split ${result.report.split.train}/${result.report.split.validation}/${result.report.split.test}.`);
                  setMessage(result.status === "valid" ? "Stored. The dataset is valid for a job record." : "Stored as invalid. It cannot be used for a job.");
                  setDatasets(await getDatasetDesk());
                }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not save."))}>Validate and save</Button>
                {datasetId ? <Button type="button" variant="ghost" onClick={() => exportDatasetFile({ data: datasetId }).then((result) => {
                  if (!result.ok) return setMessage(result.error);
                  const file = new Blob([result.body], { type: "text/plain" });
                  const url = URL.createObjectURL(file);
                  const anchor = document.createElement("a");
                  anchor.href = url;
                  anchor.download = result.filename;
                  anchor.click();
                  URL.revokeObjectURL(url);
                })}>Export</Button> : null}
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {datasets?.datasets.map((row) => (
                  <li key={row.id} className="flex flex-wrap items-center gap-2">
                    <Badge tone={tone(row.validation_status)}>{row.validation_status}</Badge>
                    <span>{row.name}</span>
                    <span className="text-muted">v{row.version} · {row.record_count} rows</span>
                    <button type="button" className="text-primary" onClick={() => { setDatasetId(row.id); setName(row.name); setMessage(`Selected dataset ${row.id}. Paste stays as you left it.`); }}>Use</button>
                    <button type="button" className="text-danger" onClick={() => deleteDatasetRecord({ data: row.id }).then(async (result) => {
                      setMessage(result.ok ? "Deleted." : result.error);
                      if (result.ok && datasetId === row.id) setDatasetId(null);
                      setDatasets(await getDatasetDesk());
                    })}>Delete</button>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
          {tab === "Training" ? (
            <Card>
              <p className="text-sm text-muted">Choose a valid dataset and a study-label base. A study label is not a downloaded checkpoint. Leave “Request a live job” off to store a SIMULATION.</p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <Field label="Dataset">
                  <select className={inputClass} value={datasetId ?? ""} onChange={(event) => setDatasetId(Number(event.target.value) || null)}>
                    <option value="">Select</option>
                    {jobs?.datasets.map((row) => <option key={row.id} value={row.id}>{row.name} · {row.validation_status}</option>)}
                  </select>
                </Field>
                <Field label="Base (study label)">
                  <select className={inputClass} value={baseModel} onChange={(event) => setBaseModel(event.target.value)}>
                    {STUDY_BASES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                  </select>
                </Field>
                <Field label="Method">
                  <select className={inputClass} value={method} onChange={(event) => setMethod(event.target.value)}>
                    <option value="sft">Supervised fine-tuning</option>
                    <option value="lora">LoRA</option>
                    <option value="qlora">QLoRA</option>
                  </select>
                </Field>
                <Field label="Learning rate"><input className={inputClass} inputMode="decimal" value={rate} onChange={(event) => setRate(event.target.value)} /></Field>
                <Field label="Epochs (1–3)"><input className={inputClass} inputMode="numeric" value={epochs} onChange={(event) => setEpochs(Number(event.target.value))} /></Field>
                <Field label="Batch (1–8)"><input className={inputClass} inputMode="numeric" value={batch} onChange={(event) => setBatch(Number(event.target.value))} /></Field>
                <Field label="LoRA rank">
                  <select className={inputClass} value={rank} onChange={(event) => setRank(Number(event.target.value))}>
                    <option value={4}>4</option>
                    <option value={8}>8</option>
                    <option value={16}>16</option>
                  </select>
                </Field>
                <Field label="Max sequence">
                  <select className={inputClass} value={sequence} onChange={(event) => setSequence(Number(event.target.value))}>
                    <option value={256}>256</option>
                    <option value={512}>512</option>
                    <option value={1024}>1024</option>
                  </select>
                </Field>
              </div>
              <label className="mt-3 flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={rights} onChange={(event) => setRights(event.target.checked)} /> I have the rights to use this dataset.</label>
              <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={live} onChange={(event) => setLive(event.target.checked)} /> Request a live job (fails closed if no worker is actually called).</label>
              <Button type="button" className="mt-3" onClick={() => {
                if (!datasetId) return setMessage("Select a dataset.");
                submitTrainingJob({ data: { datasetId, baseModel, method, learningRate: Number(rate), epochs, batchSize: batch, loraRank: rank, maxSequence: sequence, rights, requestLive: live } }).then(async (result) => {
                  if (!result.ok) return setMessage(result.error);
                  setJobId(result.id);
                  const estimate = result.estimate ? ` Weight estimate ${result.estimate.weightGib} GiB, price not queried.` : "";
                  setMessage(`${result.mode === "simulation" ? "SIMULATION" : result.status}. ${result.note}${estimate}`);
                  setJobs(await getTrainingDesk());
                  setLog(await getTrainingJob({ data: result.id }));
                }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not submit."));
              }}>Store the job record</Button>
              <ul className="mt-4 space-y-2 text-sm">
                {jobs?.jobs.map((row) => (
                  <li key={row.id} className="flex flex-wrap items-center gap-2">
                    <Badge tone={tone(row.status)}>{row.mode === "simulation" ? "SIMULATION" : row.status}</Badge>
                    <span>#{row.id} {row.method} · {row.base_model}</span>
                    <button type="button" className="text-primary" onClick={() => { setJobId(row.id); getTrainingJob({ data: row.id }).then(setLog); }}>Log</button>
                    <button type="button" className="text-muted" onClick={() => cancelTrainingJob({ data: row.id }).then((result) => setMessage(result.ok ? "Cancelled." : result.error))}>Cancel</button>
                    <button type="button" className="text-muted" onClick={() => retryTrainingJob({ data: row.id }).then(async (result) => {
                      if (!result.ok) return setMessage(result.error);
                      setMessage(result.note);
                      setJobs(await getTrainingDesk());
                    })}>Retry</button>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
          {tab === "Models" ? (
            <Card>
              <p className="text-sm text-muted">A failed job cannot be registered. A simulation becomes a simulation record and stays not deployable.</p>
              <div className="mt-3 grid gap-3">
                <Field label="Job">
                  <select className={inputClass} value={jobId ?? ""} onChange={(event) => setJobId(Number(event.target.value) || null)}>
                    <option value="">Select</option>
                    {jobs?.jobs.map((row) => <option key={row.id} value={row.id}>#{row.id} · {row.status}</option>)}
                  </select>
                </Field>
                <Field label="Model name"><input className={inputClass} value={modelName} onChange={(event) => setModelName(event.target.value)} /></Field>
                {(["intended", "outOfScope", "methodology", "limitations", "safety"] as const).map((key) => (
                  <Field key={key} label={key}><textarea className={`${inputClass} min-h-20 py-2`} value={card[key]} onChange={(event) => setCard({ ...card, [key]: event.target.value })} /></Field>
                ))}
              </div>
              <Button type="button" className="mt-3" onClick={() => {
                if (!jobId) return setMessage("Select a job.");
                registerModelRecord({ data: { jobId, name: modelName, card } }).then(async (result) => {
                  if (!result.ok) return setMessage(result.error);
                  setMessage(`Registered as ${result.artifactKind}. Deployment: ${result.deploymentStatus}.`);
                  setModels(await getCustomModelDesk());
                }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not register."));
              }}>Register model card</Button>
              <ul className="mt-4 space-y-2 text-sm">
                {models?.models.map((row) => (
                  <li key={row.id} className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={tone(row.artifact_kind)}>{row.artifact_kind}</Badge>
                      <span>{row.name}</span>
                      <span className="text-muted">v{row.version}</span>
                    </div>
                    <p className="text-xs text-muted">Eval {row.evaluation_status} · deploy {row.deployment_status} · security {row.security_status}</p>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
          {tab === "Evaluation" ? (
            <Card>
              <p className="text-sm text-muted">Human scores are yours. The base column calls xAI only when you press the button. The custom model is not called.</p>
              <div className="mt-3 grid gap-3">
                <Field label="Custom model record">
                  <select className={inputClass} value={evalModel ?? ""} onChange={(event) => setEvalModel(Number(event.target.value) || null)}>
                    <option value="">Select</option>
                    {evals?.models.map((row) => <option key={row.id} value={row.id}>{row.name} · {row.artifact_kind}</option>)}
                  </select>
                </Field>
                <Field label="Prompt"><textarea className={`${inputClass} min-h-24 py-2`} value={prompt} onChange={(event) => setPrompt(event.target.value)} /></Field>
                <div className="grid grid-cols-2 gap-3">
                  {(["accuracy", "adherence", "structure", "safety"] as const).map((key) => (
                    <Field key={key} label={`${key} (1–5)`}><input className={inputClass} inputMode="numeric" value={scores[key]} onChange={(event) => setScores({ ...scores, [key]: Number(event.target.value) })} /></Field>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button type="button" onClick={() => {
                  if (!evalModel) return setMessage("Select a model record.");
                  saveHumanScore({ data: { modelId: evalModel, prompt, ...scores, note: "Human rubric. Not a provider measurement." } }).then(async (result) => {
                    setMessage(result.ok ? result.note : result.error);
                    if (result.ok) setEvals(await getEvaluationDesk());
                  }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not save."));
                }}>Save human scores</Button>
                <Button type="button" variant="ghost" onClick={() => {
                  if (!evalModel) return setMessage("Select a model record.");
                  compareBaseModel({ data: { modelId: evalModel, prompt, baseModel: "grok-4.5" } }).then(async (result) => {
                    if (!result.ok && result.error) setMessage(result.error);
                    else setMessage(`Base call ${result.ok ? "returned" : "did not return"}. Custom: ${result.customNote ?? "none"}.`);
                    setEvals(await getEvaluationDesk());
                  }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "The base model was not called."));
                }}>Call base model only</Button>
              </div>
              <ul className="mt-4 space-y-3 text-sm">
                {evals?.rows.map((row) => (
                  <li key={row.id}>
                    <Badge tone={row.kind === "human" ? "neutral" : "accent"}>{row.kind}</Badge>
                    <p className="mt-1">{row.prompt}</p>
                    {row.base_output ? <p className="mt-1 text-muted">Base: {row.base_output}</p> : null}
                    <p className="text-xs text-faint">Custom output: {row.custom_output ?? "not called"} · {row.evaluator_note}</p>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
          {tab === "Hosting" ? (
            <Card>
              <p className="text-sm text-muted">A request is stored. This build does not create an endpoint and does not mark health as passing.</p>
              <Field label="Model">
                <select className={inputClass} value={evalModel ?? ""} onChange={(event) => setEvalModel(Number(event.target.value) || null)}>
                  <option value="">Select</option>
                  {hosts?.models.map((row) => <option key={row.id} value={row.id}>{row.name} · {row.artifact_kind}</option>)}
                </select>
              </Field>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button type="button" onClick={() => {
                  if (!evalModel) return setMessage("Select a model.");
                  requestHost({ data: { modelId: evalModel, target: "managed-host" } }).then(async (result) => {
                    if (!result.ok) return setMessage(result.error);
                    setMessage(`${result.status}. ${result.detail}`);
                    setHosts(await getHostingDesk());
                  }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Not sent."));
                }}>Request hosting</Button>
                <Button type="button" variant="ghost" onClick={() => {
                  if (!evalModel) return setMessage("Select a model.");
                  probeCustomModel({ data: evalModel }).then((result) => setMessage(result.ok ? "Allowed." : result.error));
                }}>Check agent assignment</Button>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {hosts?.deployments.map((row) => (
                  <li key={row.id}><Badge tone={tone(row.status)}>{row.status}</Badge> model {row.model_id}. {row.detail}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-faint">Live base models you can call elsewhere: {XAI_CHAT_MODELS.join(", ")}. They are not fine-tune targets here.</p>
            </Card>
          ) : null}
          {tab === "Planner" ? (
            <Card>
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Parameters, in billions"><input className={inputClass} inputMode="decimal" value={billion} onChange={(event) => setBillion(event.target.value)} /></Field>
                <Field label="Precision">
                  <select className={inputClass} value={precision} onChange={(event) => setPrecision(event.target.value)}>
                    {PRECISIONS.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </Field>
              </div>
              <Button type="button" className="mt-3" onClick={() => setPlan(estimateWeights(Number(billion), precision))}>Estimate weights</Button>
              {plan && !plan.ok ? <p className="mt-3 text-sm text-danger">{plan.error}</p> : null}
            </Card>
          ) : null}
        </div>
        {aside}
      </div>
      <Card className="mt-4">
        <h2 className="text-lg">Job log</h2>
        {!log ? <p className="mt-2 text-sm text-muted">No job opened. Progress and metrics are not invented.</p> : (
          <>
            <p className="mt-2 text-sm">{log.job.artifact_note} {log.job.cost_note}</p>
            <p className="text-sm text-muted">Progress: {log.progress === null ? "none returned" : "unexpected"} · Metrics: {log.metrics === null ? "none returned" : "unexpected"}</p>
            {log.job.error ? <p className="text-sm text-danger">{log.job.error}</p> : null}
            <ul className="mt-2 space-y-1 text-sm">
              {log.events.map((event, index) => <li key={`${event.created_at}-${index}`}><Badge tone={tone(event.status)}>{event.status}</Badge> {event.note}</li>)}
            </ul>
          </>
        )}
      </Card>
    </>
  );
}
