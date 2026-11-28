import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Badge, Button, Card, Empty, Field, PageHeader, Skeleton, inputClass } from "@/components/ui";
import {
  approveWorkflowNode,
  askKnowledgeCollection,
  copyAgent,
  getAgent,
  getAgentDesk,
  getEngineeringHome,
  getKnowledgeDesk,
  getTuningDesk,
  getWorkflow,
  getWorkflowDesk,
  proposeCurriculumUpdate,
  removeKnowledge,
  runAgentTest,
  runWorkflowGraph,
  saveAgentConfig,
  saveKnowledgeCollection,
  saveKnowledgeDocument,
  saveTuningPlan,
  saveWorkflowGraph,
  startTeam,
  stopWorkflowRun,
  getAdminEngineering,
  getModelOps,
} from "@/lib/academy/fns";
import { AdminFrame } from "@/pages/admin";
import { AGENT_TEMPLATES } from "@/lib/academy/engineering";

const LINKS = [
  ["/academy/ai-agents", "School"],
  ["/academy/ai-agents/curriculum", "Curriculum"],
  ["/academy/ai-agents/classroom", "Classroom"],
  ["/academy/ai-agents/projects", "Projects"],
  ["/academy/ai-agents/agent-builder", "Agent Builder"],
  ["/academy/ai-agents/visual", "Visual"],
  ["/academy/ai-agents/marketplace", "Marketplace"],
  ["/academy/ai-agents/workflows", "Multi-Agent"],
  ["/academy/ai-agents/model-engineering", "Model Lab"],
  ["/academy/ai-agents/model-playground", "Playground"],
  ["/academy/ai-agents/knowledge-studio", "Knowledge"],
  ["/academy/ai-agents/deployment-lab", "Deployment"],
] as const;

export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <nav className="mb-4 flex gap-2 overflow-x-auto pb-1" aria-label="Agents school">
        {LINKS.map(([to, label]) => (
          <Link key={to} to={to} className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm text-fg">{label}</Link>
        ))}
      </nav>
      {children}
    </Shell>
  );
}

function useHome() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getEngineeringHome>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getEngineeringHome().then(setData).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, []);
  return { data, error };
}

export function AgentsSchoolPage() {
  const { data, error } = useHome();
  const next = data?.progress.find((row) => row.enrolled && row.done < row.total) ?? data?.progress.find((row) => row.done < row.total);
  return (
    <Frame>
      <PageHeader kicker="School O" title="AI Agents & Model Engineering" lede="Learn AI. Build agents. Engineer intelligence. Live model calls use only a configured provider. Unpublished catalog codes are listed as a roadmap, not as courses." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data?.school ? (
        <>
          <div className="mb-4 flex flex-wrap gap-2">
            {next ? (
              <Link to="/courses/$slug" params={{ slug: next.slug }} className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg">Continue learning</Link>
            ) : (
              <Link to="/courses/$slug" params={{ slug: "agent-development" }} className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg">Start learning</Link>
            )}
            <Link to="/academy/ai-agents/agent-builder" className="inline-flex min-h-11 items-center rounded-md bg-surface px-4 text-sm">Open Agent Builder</Link>
            <Link to="/academy/ai-agents/visual" search={{ flow: 0 }} className="inline-flex min-h-11 items-center rounded-md bg-surface px-4 text-sm">Visual builder</Link>
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            <Card>
              <h2 className="text-lg">Outcomes</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                <li>Tell a product, an API identifier, and an open-weight file apart.</li>
                <li>Save a private agent, version the instructions, and read a real trace.</li>
                <li>Run a sequential team that pauses for approval.</li>
                <li>Retrieve from your own notes. The ranker is local-hash-embed-v1, not a neural embedding.</li>
                <li>Write a production review that does not invent cost or a deployment.</li>
              </ul>
            </Card>
            <Card>
              <h2 className="text-lg">Time and prerequisites</h2>
              <p className="mt-2 text-sm text-muted">Published lessons in this school are about {data.minutes} minutes, plus the examinations. Foundations or equivalent experience is assumed. Higher courses ask for the professional plan. Request it in Settings. That click does not charge a card.</p>
              <p className="mt-2 text-sm text-muted">{data.roadmapCount} additional track codes stay unpublished.</p>
            </Card>
          </div>
          <h2 className="mt-6 text-xl">Pathways</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {data.pathways.map((path) => {
              const course = data.courses.find((item) => item.slug === path.course);
              return (
              <Link key={path.level} to="/courses/$slug" params={{ slug: path.course }}>
                <Card className="h-full hover:shadow-lift">
                  <Badge tone="accent">{path.level}</Badge>
                  <h3 className="mt-2 text-lg">{course?.title ?? path.course}</h3>
                  <p className="mt-1 text-sm text-muted">{path.note}</p>
                </Card>
              </Link>
              );
            })}
          </div>
          <h2 className="mt-6 text-xl">Courses</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {data.courses.map((course) => {
              const row = data.progress.find((item) => item.slug === course.slug);
              return (
                <Link key={course.slug} to="/courses/$slug" params={{ slug: course.slug }}>
                  <Card className="h-full hover:shadow-lift">
                    <div className="flex flex-wrap gap-2"><Badge>{course.tier}</Badge><Badge>{course.difficulty}</Badge></div>
                    <h3 className="mt-2 text-lg">{course.title}</h3>
                    <p className="mt-1 text-sm text-muted">{course.summary}</p>
                    <p className="mt-2 text-xs text-faint">{course.minutes} min{row ? ` · ${row.done}/${row.total} lessons` : ""}</p>
                  </Card>
                </Link>
              );
            })}
          </div>
          <h2 className="mt-6 text-xl">Projects and certificates</h2>
          <p className="mt-1 text-sm text-muted">Practicals use the existing challenge reviewer. Certificates are Academy records, not degrees or licenses. The architect credential waits for an administrator.</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {data.certificates.map((cert) => (
              <Card key={cert.key}>
                <h3 className="text-base">{cert.title}</h3>
                <p className="mt-1 text-sm text-muted">{cert.courses.join(", ")}{cert.challenge ? ` · ${cert.challenge}` : ""}{cert.needsApproval ? " · administrator approval" : ""}</p>
              </Card>
            ))}
          </div>
          <ul className="mt-4 space-y-1 text-sm text-muted">
            {data.blockers.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </>
      ) : data ? <Empty title="School not seeded" body="The agents school is not in the catalog yet." /> : null}
    </Frame>
  );
}

export function AgentsCurriculumPage() {
  const { data, error } = useHome();
  return (
    <Frame>
      <PageHeader kicker="Curriculum" title="Six published courses" lede="Each published course has lessons, a knowledge check, and an examination. The codes below are a roadmap. They are not enrollable and they are not finished lessons." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data ? (
        <>
          <div className="grid gap-3">
            {data.courses.map((course) => (
              <Card key={course.slug}>
                <h2 className="text-lg">{course.title}</h2>
                <p className="mt-1 text-sm text-muted">{course.prerequisites}</p>
                <Link to="/courses/$slug" params={{ slug: course.slug }} className="mt-2 inline-block text-sm text-primary">Open course</Link>
              </Card>
            ))}
          </div>
          <h2 className="mt-6 text-xl">Unpublished roadmap</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {data.roadmap.map((item) => (
              <li key={item.code} className="glass rounded-lg px-3 py-2 text-sm">
                <span className="text-accent">{item.code}</span> {item.title}
                <span className="mt-1 block text-xs text-faint">unpublished</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </Frame>
  );
}

export function AgentsClassroomPage() {
  const { data, error } = useHome();
  return (
    <Frame>
      <PageHeader kicker="Classroom" title="Lessons" lede="Lessons, checks, and exams use the same learning engine as the rest of the academy. The tutor still refuses to sit an in-progress exam." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      <div className="grid gap-3">
        {data?.courses.map((course) => (
          <Link key={course.slug} to="/courses/$slug" params={{ slug: course.slug }}>
            <Card className="hover:shadow-lift"><h2 className="text-lg">{course.title}</h2><p className="mt-1 text-sm text-muted">{course.summary}</p></Card>
          </Link>
        ))}
      </div>
    </Frame>
  );
}

export function AgentsProjectsPage() {
  const { data, error } = useHome();
  return (
    <Frame>
      <PageHeader kicker="Projects" title="Practical submissions" lede="These practicals are graded by the existing structural check, then an instructor if you send them for review. A passing check is not a live provider test." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <div className="grid gap-3">
        {(data?.projects ?? []).map((slug) => (
          <Link key={slug} to="/studio/$slug" params={{ slug }}>
            <Card className="hover:shadow-lift"><h2 className="text-lg">{slug}</h2><p className="mt-1 text-sm text-muted">Open the practical, write the required language, and submit.</p></Card>
          </Link>
        ))}
      </div>
    </Frame>
  );
}

type AgentForm = {
  id: number | null;
  name: string;
  description: string;
  instructions: string;
  tools: string;
  memoryNote: string;
  requireApproval: boolean;
  templateKey: string;
  provider: string;
  model: string;
};

const EMPTY_AGENT: AgentForm = {
  id: null,
  name: "",
  description: "",
  instructions: "",
  tools: "none",
  memoryNote: "No extra memory. The test uses this message only.",
  requireApproval: false,
  templateKey: "",
  provider: "xai",
  model: "grok-4.5",
};

export function AgentBuilderPage() {
  return (
    <Gate>
      <Frame>
        <Builder />
      </Frame>
    </Gate>
  );
}

function Builder() {
  const [desk, setDesk] = useState<Awaited<ReturnType<typeof getAgentDesk>> | null>(null);
  const [form, setForm] = useState<AgentForm>(EMPTY_AGENT);
  const [prompt, setPrompt] = useState("Summarize the limit of this agent in two sentences.");
  const [collectionId, setCollectionId] = useState<number | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [trace, setTrace] = useState<string>("");
  const [versions, setVersions] = useState(0);
  const [customModelId, setCustomModelId] = useState("");
  useEffect(() => {
    getAgentDesk().then(setDesk).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
  }, []);
  function applyTemplate(key: string) {
    const template = AGENT_TEMPLATES.find((item) => item.key === key);
    if (!template) return;
    setForm({
      id: null,
      name: template.name,
      description: template.description,
      instructions: template.instructions,
      tools: template.tools,
      memoryNote: "Template starting point. Not a completed test.",
      requireApproval: template.requireApproval,
      templateKey: template.key,
      provider: "xai",
      model: "grok-4.5",
    });
    setVersions(0);
  }
  async function load(id: number) {
    const row = await getAgent({ data: id });
    if (!row) return;
    setForm({
      id: row.agent.id,
      name: row.agent.name,
      description: row.agent.description,
      instructions: row.agent.instructions,
      tools: row.agent.tools,
      memoryNote: row.agent.memory_note,
      requireApproval: row.agent.require_approval,
      templateKey: row.agent.template_key,
      provider: row.agent.provider,
      model: row.agent.model,
    });
    setVersions(row.versions.length);
    setTrace(row.executions[0] ? `${row.executions[0].status} · ${row.executions[0].output || row.executions[0].error || ""}` : "");
  }
  return (
    <>
      <PageHeader kicker="Agent Builder" title="Build a private agent" lede="Templates are starting text. A test uses the model you saved, and only after you press Test. A custom model is refused unless it has a live endpoint. This deployment has no trained artifact, so custom ids are not called." />
      {message ? <p className="mb-3 text-sm text-muted">{message}</p> : null}
      {!desk ? <Skeleton /> : null}
      {desk ? (
        <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
          <Card>
            <h2 className="text-sm text-muted">Your agents</h2>
            <ul className="mt-2 space-y-2">
              {desk.agents.map((agent) => (
                <li key={agent.id}><button type="button" className="w-full rounded-md px-2 py-2 text-left text-sm hover:bg-surface-2" onClick={() => load(agent.id).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not open."))}>{agent.name}</button></li>
              ))}
              {desk.agents.length === 0 ? <li className="text-sm text-faint">None yet.</li> : null}
            </ul>
          </Card>
          <div className="space-y-4">
            <Card>
              <h2 className="text-lg">Templates</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {desk.templates.map((item) => (
                  <button key={item.key} type="button" className="min-h-11 rounded-md bg-surface px-3 text-sm" onClick={() => applyTemplate(item.key)}>{item.name}</button>
                ))}
              </div>
            </Card>
            <Card>
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Name"><input className={inputClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></Field>
                <Field label="Model">
                  <select className={inputClass} value={`${form.provider}:${form.model}`} onChange={(event) => {
                    const [provider, model] = event.target.value.split(":");
                    setForm({ ...form, provider: provider || "xai", model: model || "grok-4.5" });
                  }}>
                    <option value="xai:grok-4.5">xAI · grok-4.5 (configured when the server key exists)</option>
                    <option value="openai:not-configured">OpenAI · not configured</option>
                    <option value="google:not-configured">Google · not configured</option>
                    <option value="anthropic:not-configured">Anthropic · not configured</option>
                    <option value="deepseek:not-configured">DeepSeek · not configured</option>
                  </select>
                </Field>
                <Field label="Tools">
                  <select className={inputClass} value={form.tools} onChange={(event) => setForm({ ...form, tools: event.target.value })}>
                    <option value="none">None</option>
                    <option value="knowledge_search">Knowledge search (your chunks, keyword only)</option>
                  </select>
                </Field>
                <Field label="Memory note"><input className={inputClass} value={form.memoryNote} onChange={(event) => setForm({ ...form, memoryNote: event.target.value })} /></Field>
                <Field label="Custom model id">
                  <input className={inputClass} inputMode="numeric" placeholder="Studio id. Refused without a live endpoint." value={customModelId} onChange={(event) => setCustomModelId(event.target.value)} />
                </Field>
              </div>
              <div className="mt-3"><Field label="What this agent is for"><input className={inputClass} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></Field></div>
              <div className="mt-3"><Field label="Instructions"><textarea className={`${inputClass} min-h-36 py-2`} value={form.instructions} onChange={(event) => setForm({ ...form, instructions: event.target.value })} /></Field></div>
              <label className="mt-3 flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={form.requireApproval} onChange={(event) => setForm({ ...form, requireApproval: event.target.checked })} /> Require confirmation before the model call</label>
              <p className="mt-2 text-xs text-faint">{versions ? `${versions} saved version${versions === 1 ? "" : "s"}. ` : ""}{desk.costNote} Daily cap {desk.dailyCap}.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button type="button" onClick={() => {
                  saveAgentConfig({ data: form }).then(async (result) => {
                    if (!result.ok) return setMessage(result.error);
                    setMessage("Saved.");
                    setForm({ ...form, id: result.id });
                    setDesk(await getAgentDesk());
                    if (result.id) await load(result.id);
                  }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not save."));
                }}>Save</Button>
                <Button type="button" variant="ghost" onClick={() => {
                  const id = customModelId.trim();
                  if (!/^\d+$/.test(id)) return setMessage("Enter the numeric id from your model record. Nothing was saved.");
                  saveAgentConfig({ data: { ...form, provider: "custom", model: `custom:${id}` } }).then((result) => {
                    setMessage(result.ok ? "Saved on the agent. This build still has no client that calls it." : result.error);
                  }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Not assigned."));
                }}>Try custom model</Button>
                {form.id ? <Button type="button" variant="ghost" onClick={() => copyAgent({ data: form.id as number }).then(async (result) => {
                  if (!result.ok) return setMessage(result.error);
                  setMessage("Duplicated.");
                  setDesk(await getAgentDesk());
                  await load(result.id);
                })}>Duplicate</Button> : null}
                <Button type="button" variant="ghost" onClick={() => {
                  const blob = new Blob([JSON.stringify({ ...form, secretNote: "No API key is stored on this agent." }, null, 2)], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const anchor = document.createElement("a");
                  anchor.href = url;
                  anchor.download = `${form.name || "agent"}.json`;
                  anchor.click();
                  URL.revokeObjectURL(url);
                }}>Export</Button>
              </div>
            </Card>
            <Card>
              <h2 className="text-lg">Test</h2>
              <textarea className={`${inputClass} mt-3 min-h-24 py-2`} value={prompt} onChange={(event) => setPrompt(event.target.value)} />
              {form.tools === "knowledge_search" ? (
                <Field label="Collection">
                  <select className={inputClass} value={collectionId ?? ""} onChange={(event) => setCollectionId(event.target.value ? Number(event.target.value) : null)}>
                    <option value="">Choose a collection</option>
                    {desk.collections.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.embedding_status}</option>)}
                  </select>
                </Field>
              ) : null}
              <label className="mt-3 flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={confirm} onChange={(event) => setConfirm(event.target.checked)} /> I confirm this exact input</label>
              <Button type="button" className="mt-3" disabled={!form.id} onClick={() => {
                if (!form.id) return;
                runAgentTest({ data: { agentId: form.id, prompt, confirm, collectionId } }).then((result) => {
                  if (!result.ok) return setMessage(result.error);
                  setTrace(`${result.status}${result.latencyMs ? ` · ${result.latencyMs} ms` : ""}${result.promptTokens != null ? ` · tokens ${result.promptTokens}/${result.completionTokens ?? "?"}` : ""}\n${result.output || result.error || ""}`);
                  setMessage(result.status === "live_ok" ? "Live response stored." : result.status);
                }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Test failed."));
              }}>Test agent</Button>
              {trace ? <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap text-sm text-muted">{trace}</pre> : null}
            </Card>
          </div>
        </div>
      ) : null}
    </>
  );
}

type DraftNode = { kind: "agent" | "approval" | "output"; title: string; agentId: number | null; approved: boolean };

export function WorkflowStudioPage() {
  return <Gate><Frame><Workflows /></Frame></Gate>;
}

function Workflows() {
  const [desk, setDesk] = useState<Awaited<ReturnType<typeof getWorkflowDesk>> | null>(null);
  const [name, setName] = useState("Sequential review");
  const [workflowId, setWorkflowId] = useState<number | null>(null);
  const [nodes, setNodes] = useState<DraftNode[]>([
    { kind: "agent", title: "Drafter", agentId: null, approved: false },
    { kind: "approval", title: "Human approval", agentId: null, approved: false },
    { kind: "output", title: "Result", agentId: null, approved: false },
  ]);
  const [prompt, setPrompt] = useState("List two risks of an agent that can send email, and say what a person must approve.");
  const [detail, setDetail] = useState<string>("");
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => { getWorkflowDesk().then(setDesk).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not load.")); }, []);
  async function open(id: number) {
    const row = await getWorkflow({ data: id });
    if (!row) return;
    setWorkflowId(row.workflow.id);
    setName(row.workflow.name);
    setNodes(row.nodes.map((node) => ({ kind: node.kind === "approval" || node.kind === "output" ? node.kind : "agent", title: node.title, agentId: node.agent_id, approved: node.approved })));
    setDetail(row.steps.map((step) => `${step.sort_order}. ${step.status} ${step.output || step.error || ""}`).join("\n"));
  }
  return (
    <>
      <PageHeader kicker="Multi-agent" title="Sequential workflows" lede="Nodes run on the server in order. An unapproved approval node pauses the run. The model budget is four calls. This is not a drag canvas and it does not fan out in parallel." />
      {message ? <p className="mb-3 text-sm text-muted">{message}</p> : null}
      <div className="mb-4 flex flex-wrap gap-2">
        <Button type="button" variant="ghost" onClick={() => startTeam().then(async (result) => {
          if (!result.ok) return setMessage(result.error);
          setMessage("Team saved. No model was called.");
          setDesk(await getWorkflowDesk());
          await open(result.id);
        })}>Create five-agent team</Button>
      </div>
      <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
        <Card>
          <h2 className="text-sm text-muted">Workflows</h2>
          <ul className="mt-2 space-y-2">
            {desk?.workflows.map((item) => <li key={item.id}><button type="button" className="w-full rounded-md px-2 py-2 text-left text-sm hover:bg-surface-2" onClick={() => open(item.id).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not open."))}>{item.name}</button></li>)}
          </ul>
          <p className="mt-3 text-xs text-faint">{desk?.budget}</p>
        </Card>
        <div className="space-y-3">
          <Card>
            <Field label="Name"><input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} /></Field>
            <ol className="mt-4 space-y-3">
              {nodes.map((node, index) => (
                <li key={`${node.kind}-${index}`} className="rounded-lg border border-line p-3">
                  <p className="text-xs text-accent">Node {index + 1}</p>
                  <div className="mt-2 grid gap-2 md:grid-cols-2">
                    <select className={inputClass} value={node.kind} onChange={(event) => setNodes(nodes.map((item, itemIndex) => itemIndex === index ? { ...item, kind: event.target.value as DraftNode["kind"] } : item))}>
                      <option value="agent">Agent</option>
                      <option value="approval">Approval</option>
                      <option value="output">Output</option>
                    </select>
                    <input className={inputClass} value={node.title} onChange={(event) => setNodes(nodes.map((item, itemIndex) => itemIndex === index ? { ...item, title: event.target.value } : item))} />
                    {node.kind === "agent" ? (
                      <select className={inputClass} value={node.agentId ?? ""} onChange={(event) => setNodes(nodes.map((item, itemIndex) => itemIndex === index ? { ...item, agentId: event.target.value ? Number(event.target.value) : null } : item))}>
                        <option value="">Choose your agent</option>
                        {desk?.agents.map((agent) => <option key={agent.id} value={agent.id}>{agent.name}</option>)}
                      </select>
                    ) : null}
                  </div>
                  <div className="mt-2 flex gap-2">
                    <Button type="button" variant="quiet" onClick={() => index > 0 && setNodes(nodes.map((item, itemIndex) => itemIndex === index - 1 ? node : itemIndex === index ? nodes[index - 1]! : item))}>Up</Button>
                    <Button type="button" variant="quiet" onClick={() => setNodes(nodes.filter((_, itemIndex) => itemIndex !== index))}>Remove</Button>
                  </div>
                </li>
              ))}
            </ol>
            <Button type="button" className="mt-3" variant="ghost" onClick={() => nodes.length < 8 && setNodes([...nodes, { kind: "agent", title: "Next", agentId: null, approved: false }])}>Add node</Button>
            <div className="mt-3"><Button type="button" onClick={() => saveWorkflowGraph({ data: { id: workflowId, name, nodes } }).then(async (result) => {
              if (!result.ok) return setMessage(result.error);
              setWorkflowId(result.id);
              setMessage("Workflow saved.");
              setDesk(await getWorkflowDesk());
            })}>Save workflow</Button></div>
          </Card>
          <Card>
            <Field label="Task"><textarea className={`${inputClass} min-h-24 py-2`} value={prompt} onChange={(event) => setPrompt(event.target.value)} /></Field>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button type="button" disabled={!workflowId} onClick={() => workflowId && runWorkflowGraph({ data: { workflowId, prompt } }).then(async (result) => {
                if (!result.ok) return setMessage(result.error);
                setMessage(result.note);
                await open(workflowId);
              })}>Run</Button>
              <Button type="button" variant="ghost" onClick={() => {
                const run = desk?.runs.find((item) => item.workflow_id === workflowId && (item.status === "paused" || item.status === "running"));
                if (!run) return setMessage("No paused run to stop.");
                stopWorkflowRun({ data: run.id }).then(async (result) => {
                  setMessage(result.ok ? "Stopped." : result.error);
                  if (workflowId) await open(workflowId);
                  setDesk(await getWorkflowDesk());
                });
              }}>Stop</Button>
            </div>
            {detail ? <pre className="mt-3 whitespace-pre-wrap text-sm text-muted">{detail}</pre> : null}
            <WorkflowApprovals workflowId={workflowId} onDone={() => workflowId && open(workflowId)} />
          </Card>
        </div>
      </div>
    </>
  );
}

function WorkflowApprovals({ workflowId, onDone }: { workflowId: number | null; onDone: () => void }) {
  const [nodes, setNodes] = useState<{ id: number; title: string; approved: boolean; kind: string }[]>([]);
  useEffect(() => {
    if (!workflowId) return;
    getWorkflow({ data: workflowId }).then((row) => setNodes(row?.nodes ?? [])).catch(() => setNodes([]));
  }, [workflowId]);
  const pending = nodes.filter((node) => node.kind === "approval" && !node.approved);
  if (!pending.length) return null;
  return (
    <div className="mt-3 space-y-2">
      {pending.map((node) => (
        <Button key={node.id} type="button" variant="ghost" onClick={() => approveWorkflowNode({ data: node.id }).then(() => onDone())}>Approve: {node.title}</Button>
      ))}
    </div>
  );
}

export function ModelEngineeringPage() {
  return <Gate><Frame><ModelLab /></Frame></Gate>;
}

function ModelLab() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getTuningDesk>> | null>(null);
  useEffect(() => { getTuningDesk().then(setData).catch(() => setData(null)); }, []);
  return (
    <>
      <PageHeader kicker="Model engineering" title="Registry, usage, and comparison" lede="The model catalog and the comparison studio already exist. This page does not add a second playground or invent prices." />
      <div className="grid gap-3 md:grid-cols-3">
        <Link to="/models"><Card className="h-full hover:shadow-lift"><h2 className="text-lg">Model registry</h2><p className="mt-1 text-sm text-muted">Official links. Unknown specifications stay unknown.</p></Card></Link>
        <Link to="/sandbox"><Card className="h-full hover:shadow-lift"><h2 className="text-lg">Comparison studio</h2><p className="mt-1 text-sm text-muted">A comparison is multi-model only when two different live models both return.</p></Card></Link>
        <Link to="/lab"><Card className="h-full hover:shadow-lift"><h2 className="text-lg">Prompt laboratory</h2><p className="mt-1 text-sm text-muted">The existing tutor and prompt lab. Not a new provider.</p></Card></Link>
      </div>
      <Card className="mt-4">
        <h2 className="text-lg">Your recent usage</h2>
        <p className="mt-1 text-sm text-muted">Counts of logged calls in the last seven days. Cost is not on this list.</p>
        <ul className="mt-3 space-y-1 text-sm">
          {data?.usage.map((row) => <li key={`${row.purpose}-${row.ok}`}>{row.purpose}: {row.n} {row.ok ? "ok" : "not ok"}</li>)}
          {data && data.usage.length === 0 ? <li className="text-faint">No calls logged this week.</li> : null}
        </ul>
      </Card>
    </>
  );
}

export function ModelPlaygroundPage() {
  return (
    <Frame>
      <PageHeader kicker="Playground" title="Use the existing studio" lede="A second playground would split history and quotas. Comparison, simulated panels, and the blocked code runner stay in the Developer Sandbox." />
      <Link to="/sandbox" className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg">Open Developer Sandbox</Link>
      <p className="mt-4 max-w-2xl text-sm text-muted">OpenAI, Google, Anthropic, and DeepSeek are not configured. A simulated panel is labeled simulated and is not a successful comparison.</p>
    </Frame>
  );
}

export function KnowledgeStudioPage() {
  return <Gate><Frame><Knowledge /></Frame></Gate>;
}

function Knowledge() {
  const [desk, setDesk] = useState<Awaited<ReturnType<typeof getKnowledgeDesk>> | null>(null);
  const [name, setName] = useState("Course notes");
  const [collectionId, setCollectionId] = useState<number | null>(null);
  const [title, setTitle] = useState("Refund note");
  const [body, setBody] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  async function reload() {
    setDesk(await getKnowledgeDesk());
  }
  useEffect(() => { reload().catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not load.")); }, []);
  return (
    <>
      <PageHeader kicker="Knowledge studio" title="Notes you can search" lede={desk?.method || "Keyword retrieval only."} />
      <p className="mb-3 text-sm text-warn-fg">Vectors on this page are local-hash-embed-v1. They are not a neural embedding and not an xAI or OpenAI embedding model.</p>
      {message ? <p className="mb-3 text-sm text-muted">{message}</p> : null}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <Field label="New collection"><input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} /></Field>
          <Button type="button" className="mt-3" onClick={() => saveKnowledgeCollection({ data: name }).then(async (result) => {
            if (!result.ok) return setMessage("Could not save.");
            setMessage(`Collection saved. Embedding status: ${result.embeddingStatus}.`);
            setCollectionId(result.id);
            await reload();
          })}>Create collection</Button>
          <ul className="mt-4 space-y-2 text-sm">
            {desk?.collections.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-2">
                <button type="button" className="text-left" onClick={() => setCollectionId(item.id)}>{item.name}</button>
                <span className="text-xs text-faint">{item.embedding_status}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <Field label="Document title"><input className={inputClass} value={title} onChange={(event) => setTitle(event.target.value)} /></Field>
          <Field label="Plain text">
            <textarea className={`${inputClass} min-h-32 py-2`} value={body} onChange={(event) => setBody(event.target.value)} />
          </Field>
          <input className="mt-2 block w-full text-sm" type="file" accept="text/plain,.txt,.md" onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            if (file.size > 20000) return setMessage("That file is over 20 KB. Paste a shorter note.");
            file.text().then(setBody).catch(() => setMessage("Could not read that file as text."));
          }} />
          <p className="mt-2 text-xs text-faint">Plain text only. Binary uploads and malware scanning are not configured.</p>
          <Button type="button" className="mt-3" disabled={!collectionId} onClick={() => collectionId && saveKnowledgeDocument({ data: { collectionId, title, body } }).then(async (result) => {
            if (!result.ok) return setMessage(result.error);
            setMessage(result.indexed ? `Indexed ${result.chunks} chunk${result.chunks === 1 ? "" : "s"}. Embeddings: ${result.embeddingStatus}.` : "Not indexed.");
            await reload();
          })}>Store and chunk</Button>
          {collectionId ? <Button type="button" className="mt-3 ml-2" variant="danger" onClick={() => removeKnowledge({ data: { kind: "collection", id: collectionId } }).then(async (result) => {
            setMessage(result.ok ? "Collection deleted." : result.error);
            setCollectionId(null);
            await reload();
          })}>Delete collection</Button> : null}
        </Card>
      </div>
      <Card className="mt-4">
        <Field label="Question"><textarea className={`${inputClass} min-h-20 py-2`} value={question} onChange={(event) => setQuestion(event.target.value)} /></Field>
        <Button type="button" className="mt-3" disabled={!collectionId} onClick={() => collectionId && askKnowledgeCollection({ data: { collectionId, question } }).then((result) => {
          if (!result.ok) return setMessage(result.error);
          const sources = result.sources.map((source) => `#${source.id}`).join(", ") || "none";
          setAnswer(`${result.status} · embeddings ${result.embeddingStatus} · sources ${sources}\n${result.output || result.error || ""}`);
        })}>Ask with sources</Button>
        {answer ? <pre className="mt-3 whitespace-pre-wrap text-sm text-muted">{answer}</pre> : null}
        <ul className="mt-3 text-sm text-muted">
          {desk?.documents.filter((doc) => doc.collection_id === collectionId).map((doc) => (
            <li key={doc.id} className="flex items-center justify-between gap-2 py-1">
              <span>{doc.title}</span>
              <button type="button" className="text-danger" onClick={() => removeKnowledge({ data: { kind: "document", id: doc.id } }).then(() => reload())}>Delete</button>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

export function DeploymentLabPage() {
  return <Gate><Frame><Deployment /></Frame></Gate>;
}

function Deployment() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getTuningDesk>> | null>(null);
  const [title, setTitle] = useState("Support tone experiment");
  const [datasetNote, setDatasetNote] = useState("");
  const [methodNote, setMethodNote] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => { getTuningDesk().then(setData).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not load.")); }, []);
  return (
    <>
      <PageHeader kicker="Deployment lab" title="Plans, not weights" lede="JavaScript runs in QuickJS from the studio. This form stores a fine-tune plan with status not trained. No host is connected, so deploy does not claim a running service." />
      <Card className="mb-4"><p className="text-sm">{data?.banner}</p></Card>
      {message ? <p className="mb-3 text-sm text-muted">{message}</p> : null}
      <Card>
        <div className="grid gap-3">
          <Field label="Plan title"><input className={inputClass} value={title} onChange={(event) => setTitle(event.target.value)} /></Field>
          <Field label="Dataset you would need"><textarea className={`${inputClass} min-h-20 py-2`} value={datasetNote} onChange={(event) => setDatasetNote(event.target.value)} /></Field>
          <Field label="Method you would study"><textarea className={`${inputClass} min-h-20 py-2`} value={methodNote} onChange={(event) => setMethodNote(event.target.value)} /></Field>
        </div>
        <Button type="button" className="mt-3" onClick={() => saveTuningPlan({ data: { title, datasetNote, methodNote } }).then(async (result) => {
          if (!result.ok) return setMessage("Could not save.");
          setMessage(`Saved. Status: ${result.status}. No weights were trained.`);
          setData(await getTuningDesk());
        })}>Save plan</Button>
        <ul className="mt-4 space-y-2 text-sm">
          {data?.notes.map((note) => <li key={note.id}><span className="text-accent">{note.status}</span> · {note.title}</li>)}
        </ul>
      </Card>
      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        <Link to="/sandbox" className="text-primary">Open the blocked code sandbox</Link>
        <Link to="/academy/ai-agents/visual" search={{ flow: 0 }} className="text-primary">Visual deployment center</Link>
        <Link to="/courses/$slug" params={{ slug: "production-ai-business" }} className="text-primary">Production course</Link>
      </div>
    </>
  );
}

export function AdminEngineeringPage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getAdminEngineering>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sourceUrl, setSourceUrl] = useState("https://docs.x.ai/");
  const [course, setCourse] = useState("model-provider-engineering");
  const [change, setChange] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [ops, setOps] = useState<Awaited<ReturnType<typeof getModelOps>> | null>(null);
  useEffect(() => {
    getAdminEngineering().then(setData).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Not allowed."));
    getModelOps().then(setOps).catch(() => setOps(null));
  }, []);
  return (
    <AdminFrame>
      <PageHeader kicker="Administration" title="Engineering activity" lede="Counts of student agents and runs. Curriculum proposals wait for review and do not rewrite lessons." />
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        {!data && !error ? <Skeleton /> : null}
        {data && !data.ok ? <p className="text-sm text-danger">{data.error}</p> : null}
        {data && data.ok ? (
          <>
            <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {([
                ["Agents", data.agents],
                ["Agent runs", data.runs],
                ["Workflow runs", data.flows],
                ["Collections", data.collections],
                ["Fine-tune notes", data.notes],
              ] as const).map(([label, value]) => (
                <Card key={label}><dt className="text-sm text-muted">{label}</dt><dd className="font-display text-3xl tabular-nums">{value}</dd></Card>
              ))}
            </dl>
            <Card className="mt-4">
              <h2 className="text-lg">Propose a documentation change</h2>
              <div className="mt-3 grid gap-3">
                <Field label="Source URL"><input className={inputClass} value={sourceUrl} onChange={(event) => setSourceUrl(event.target.value)} /></Field>
                <Field label="Affected course slug"><input className={inputClass} value={course} onChange={(event) => setCourse(event.target.value)} /></Field>
                <Field label="Proposed change"><textarea className={`${inputClass} min-h-24 py-2`} value={change} onChange={(event) => setChange(event.target.value)} /></Field>
              </div>
              <Button type="button" className="mt-3" onClick={() => proposeCurriculumUpdate({ data: { sourceUrl, course, change } }).then((result) => setMessage(result.ok ? `Stored as ${result.status}. Courses were not edited.` : result.error))}>Submit for review</Button>
              {message ? <p className="mt-2 text-sm text-muted">{message}</p> : null}
            </Card>
            <p className="mt-4 text-sm"><Link to="/academy/ai-agents/marketplace" className="text-primary">Review marketplace submissions</Link>. Only an administrator can publish or reject a pending listing. Verified stays false until a live run of that exact listing is recorded. <Link to="/academy/custom-models" className="text-primary">Custom model school</Link> stores datasets and simulation jobs. It does not train weights.</p>
            {ops && ops.ok ? (
              <Card className="mt-4">
                <h2 className="text-lg">Custom model studio</h2>
                <p className="mt-1 text-sm text-muted">{ops.secrets} Counts are not GPU usage.</p>
                <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div><dt className="text-sm text-muted">Datasets</dt><dd className="text-2xl tabular-nums">{ops.datasets}</dd></div>
                  <div><dt className="text-sm text-muted">Jobs</dt><dd className="text-2xl tabular-nums">{ops.jobs}</dd></div>
                  <div><dt className="text-sm text-muted">Simulations</dt><dd className="text-2xl tabular-nums">{ops.simulated}</dd></div>
                  <div><dt className="text-sm text-muted">Model records</dt><dd className="text-2xl tabular-nums">{ops.models}</dd></div>
                </dl>
                <ul className="mt-3 space-y-1 text-sm">
                  {ops.training.map((item) => <li key={item.id}>{item.id}: {item.configured ? "credential name set, not called" : "not set"}</li>)}
                </ul>
              </Card>
            ) : null}
          </>
        ) : null}
    </AdminFrame>
  );
}
