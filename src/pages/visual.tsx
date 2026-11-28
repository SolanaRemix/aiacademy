import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Gate } from "@/components/gate";
import { Badge, Button, Card, Field, PageHeader, inputClass } from "@/components/ui";
import {
  commentVisualNode,
  compareVisualVersions,
  deployVisualWorkflow,
  getVisual,
  getVisualDesk,
  inviteVisualMember,
  publishMarketListing,
  restoreVisualVersion,
  runVisualGraph,
  saveVisualCase,
  saveVisualGraph,
  stopVisualRun,
  uninstallVisualCopy,
  runDueVisual,
} from "@/lib/academy/fns";
import { LIBRARY, personalGraph, portsFor, reviewGraph, type Graph, type VEdge, type VNode, XAI_CHAT_MODELS } from "@/lib/academy/visual";
import { Frame } from "@/pages/engineering";

type Desk = Awaited<ReturnType<typeof getVisualDesk>>;
type Detail = NonNullable<Awaited<ReturnType<typeof getVisual>>>;

function newId(prefix: string) {
  return `${prefix}${Math.random().toString(36).slice(2, 8)}`;
}

function clone(graph: Graph): Graph {
  return structuredClone(graph);
}

export function VisualStudioPage({ initialId = 0 }: { initialId?: number }) {
  return (
    <Gate>
      <Frame>
        <Studio initialId={initialId} />
      </Frame>
    </Gate>
  );
}

function Studio({ initialId }: { initialId: number }) {
  const [desk, setDesk] = useState<Desk | null>(null);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [name, setName] = useState("Untitled workflow");
  const [description, setDescription] = useState("");
  const [graph, setGraph] = useState<Graph>(personalGraph());
  const [selected, setSelected] = useState<string | null>("agent");
  const [link, setLink] = useState<{ id: string; port: VEdge["port"] } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 12, y: 12 });
  const [prompt, setPrompt] = useState("Summarize what I should do next. If a fact is missing, say unknown.");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [panel, setPanel] = useState<"build" | "inspect" | "run" | "team">("build");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("Personal Assistants");
  const [memberId, setMemberId] = useState("");
  const [memberRole, setMemberRole] = useState("viewer");
  const [comment, setComment] = useState("");
  const past = useRef<Graph[]>([]);
  const future = useRef<Graph[]>([]);
  const graphRef = useRef(graph);
  graphRef.current = graph;
  const drag = useRef<{ id: string; sx: number; sy: number; ox: number; oy: number; moved: boolean; before: Graph } | null>(null);
  const panDrag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const review = reviewGraph(graph);
  const workflowId = detail?.workflow.id ?? null;

  const load = useCallback(async (id: number) => {
    const row = await getVisual({ data: id });
    if (!row) {
      setMessage("That workflow is not on your account.");
      return;
    }
    setDetail(row);
    setName(row.workflow.name);
    setDescription(row.workflow.description);
    setGraph(row.workflow.graph);
    setSelected(row.workflow.graph.nodes[0]?.id ?? null);
    past.current = [];
    future.current = [];
  }, []);

  useEffect(() => {
    getVisualDesk().then(setDesk).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not load the studio."));
  }, []);

  useEffect(() => {
    if (initialId > 0) load(initialId).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not open the workflow."));
  }, [initialId, load]);

  function commit(next: Graph) {
    past.current = [...past.current.slice(-29), graphRef.current];
    future.current = [];
    setGraph(next);
  }

  function undo() {
    const previous = past.current.pop();
    if (!previous) return;
    future.current.push(graphRef.current);
    setGraph(previous);
  }

  function redo() {
    const next = future.current.pop();
    if (!next) return;
    past.current.push(graphRef.current);
    setGraph(next);
  }

  function addNode(kind: string, title: string) {
    const id = newId("n");
    const config: Record<string, string> = {};
    if (kind === "grok_agent" || kind === "provider_model" || ["openai", "gemini", "claude", "deepseek", "mistral"].includes(kind)) {
      config.instructions = "Use only the incoming text. If a fact is missing, say unknown.";
    }
    if (kind === "grok_agent") config.model = "grok-4.5";
    if (kind === "provider_model") {
      config.provider = "xai";
      config.model = "grok-4.5";
    }
    if (kind === "condition") config.contains = "";
    if (kind === "knowledge") config.collectionId = "";
    if (kind === "memory") config.note = "";
    if (kind === "http") {
      config.method = "GET";
      config.url = "";
    }
    if (kind === "email") config.to = "";
    if (kind === "database") {
      config.op = "get";
      config.collection = "notes";
      config.key = "latest";
    }
    if (kind === "loop") config.times = "2";
    if (kind === "schedule") config.minutes = "60";
    if (kind === "code") {
      config.language = "javascript";
      config.source = "console.log('hello from QuickJS');";
    }
    const node: VNode = { id, kind, title, x: 40 + (graph.nodes.length % 4) * 30, y: 40 + graph.nodes.length * 28, config };
    commit({ ...graph, nodes: [...graph.nodes, node] });
    setSelected(id);
  }

  function patchNode(id: string, patch: Partial<VNode>) {
    commit({ ...graph, nodes: graph.nodes.map((node) => (node.id === id ? { ...node, ...patch, config: patch.config ?? node.config } : node)) });
  }

  function removeNode(id: string) {
    commit({ nodes: graph.nodes.filter((node) => node.id !== id), edges: graph.edges.filter((edge) => edge.from !== id && edge.to !== id) });
    if (selected === id) setSelected(null);
  }

  function duplicateNode(id: string) {
    const source = graph.nodes.find((node) => node.id === id);
    if (!source) return;
    const copy: VNode = { ...source, id: newId("n"), title: `${source.title} copy`, x: source.x + 28, y: source.y + 28, config: { ...source.config } };
    commit({ ...graph, nodes: [...graph.nodes, copy] });
    setSelected(copy.id);
  }

  function connectTo(targetId: string) {
    if (!link || link.id === targetId) return;
    const edge: VEdge = { id: newId("e"), from: link.id, to: targetId, port: link.port };
    const without = graph.edges.filter((item) => !(item.from === link.id && item.port === link.port));
    commit({ ...graph, edges: [...without, edge] });
    setLink(null);
  }

  function onPointerMove(event: React.PointerEvent) {
    if (drag.current) {
      const point = drag.current;
      point.moved = true;
      const x = point.ox + (event.clientX - point.sx) / zoom;
      const y = point.oy + (event.clientY - point.sy) / zoom;
      setGraph((current) => ({ ...current, nodes: current.nodes.map((node) => (node.id === point.id ? { ...node, x, y } : node)) }));
      return;
    }
    if (panDrag.current) {
      const start = panDrag.current;
      setPan({ x: start.px + event.clientX - start.x, y: start.py + event.clientY - start.y });
    }
  }

  function onPointerUp() {
    if (drag.current?.moved) {
      past.current = [...past.current.slice(-29), drag.current.before];
      future.current = [];
    }
    drag.current = null;
    panDrag.current = null;
  }

  async function save() {
    setBusy(true);
    setMessage(null);
    try {
      const result = await saveVisualGraph({ data: { id: workflowId, name, description, graph } });
      if (!result.ok) {
        setMessage(result.error);
        return;
      }
      await load(result.id);
      setDesk(await getVisualDesk());
      setMessage(result.review.blocked ? "Saved. High findings still block a run and a publish." : "Saved.");
    } catch (reason: unknown) {
      setMessage(reason instanceof Error ? reason.message : "Could not save.");
    } finally {
      setBusy(false);
    }
  }

  async function run(approveNodeId: string | null) {
    if (!workflowId) {
      setMessage("Save the workflow before running it.");
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const result = await runVisualGraph({ data: { workflowId, prompt, approveNodeId } });
      await load(workflowId);
      setMessage(result.ok ? result.note : result.error);
      setPanel("run");
    } catch (reason: unknown) {
      setMessage(reason instanceof Error ? reason.message : "The run did not start.");
    } finally {
      setBusy(false);
    }
  }

  const node = graph.nodes.find((item) => item.id === selected) ?? null;
  const paused = detail?.runs[0]?.status === "paused" ? detail.steps.find((step) => step.status === "paused") : null;

  return (
    <div onPointerMove={onPointerMove} onPointerUp={onPointerUp}>
      <PageHeader kicker="Visual studio" title="Design agents. Connect intelligence." lede="The canvas and the phone list edit the same graph. A run is a server walk. Live xAI chat models are configured. Other vendors run only when that key exists. Nodes marked not integrated still block the run and any publish." />
      <div className="mb-3 flex gap-2 overflow-x-auto lg:hidden" aria-label="Studio panels">
        {(["build", "inspect", "run", "team"] as const).map((item) => (
          <button key={item} type="button" className={`min-h-11 shrink-0 rounded-lg px-3 text-sm ${panel === item ? "btn-neon bg-primary text-primary-fg" : "glass"}`} onClick={() => setPanel(item)}>{item}</button>
        ))}
      </div>
      {message ? <p className="mb-3 text-sm text-muted">{message}</p> : null}
      {link ? (
        <div className="mb-3">
          <label className="text-sm text-primary">
            Connecting from {link.id} ({link.port}).
            <select className={`${inputClass} mt-1`} value="" onChange={(event) => { if (event.target.value) connectTo(event.target.value); }}>
              <option value="">Choose the next node</option>
              {graph.nodes.filter((item) => item.id !== link.id).map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
            </select>
          </label>
          <button type="button" className="mt-2 text-sm text-muted" onClick={() => setLink(null)}>Cancel connection</button>
        </div>
      ) : null}
      <div className="mb-3 flex flex-wrap gap-2">
        <Button type="button" variant="ghost" onClick={() => { setDetail(null); commit(personalGraph()); setName("Personal assistant"); setSelected("agent"); }}>New from personal template</Button>
        <Button type="button" variant="ghost" onClick={undo}>Undo</Button>
        <Button type="button" variant="ghost" onClick={redo}>Redo</Button>
        <Button type="button" onClick={() => save().catch(() => undefined)} disabled={busy}>Save</Button>
        <Link to="/academy/ai-agents/marketplace" className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-primary">Marketplace</Link>
      </div>
      <div className="grid gap-3 lg:grid-cols-[220px_minmax(0,1fr)_280px]">
        <Card className={`max-h-[70vh] overflow-auto ${panel === "build" ? "" : "hidden lg:block"}`}>
          <h2 className="text-sm font-medium">Your workflows</h2>
          <ul className="mt-2 space-y-1">
            {desk?.workflows.map((item) => (
              <li key={item.id}>
                <button type="button" className="min-h-11 w-full rounded-md px-2 text-left text-sm hover:bg-surface-2" onClick={() => load(item.id).catch(() => setMessage("Could not open."))}>{item.name}</button>
              </li>
            ))}
            {!desk?.workflows.length ? <li className="text-sm text-muted">None saved yet.</li> : null}
          </ul>
          <h2 className="mt-4 text-sm font-medium">Node library</h2>
          <ul className="mt-2 space-y-2">
            {LIBRARY.map((item) => (
              <li key={item.kind}>
                <button type="button" className="w-full rounded-lg px-2 py-2 text-left hover:bg-surface-2" onClick={() => addNode(item.kind, item.title)}>
                  <span className="block text-sm">{item.title}</span>
                  <span className="block text-xs text-muted">{item.runnable ? item.group : "Not integrated"}</span>
                </button>
              </li>
            ))}
          </ul>
        </Card>
        <div className={panel === "build" || panel === "inspect" ? "" : "hidden lg:block"}>
          <Card className="hidden h-[560px] overflow-hidden p-0 lg:block">
            <div className="flex items-center justify-between border-b border-line px-3 py-2">
              <p className="text-xs text-muted">Drag a card. Drag the background to pan.</p>
              <div className="flex gap-2">
                <button type="button" className="min-h-11 min-w-11 rounded-lg glass" onClick={() => setZoom((value) => Math.max(0.6, value - 0.1))} aria-label="Zoom out">−</button>
                <button type="button" className="min-h-11 min-w-11 rounded-lg glass" onClick={() => setZoom((value) => Math.min(1.6, value + 0.1))} aria-label="Zoom in">+</button>
              </div>
            </div>
            <div
              className="relative h-[500px] overflow-hidden"
              onPointerDown={(event) => {
                if (event.target !== event.currentTarget) return;
                panDrag.current = { x: event.clientX, y: event.clientY, px: pan.x, py: pan.y };
              }}
            >
              <div className="absolute inset-0" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "0 0" }}>
                <svg className="pointer-events-none absolute left-0 top-0 overflow-visible" width="1600" height="1200" aria-hidden="true">
                  {graph.edges.map((edge) => {
                    const from = graph.nodes.find((item) => item.id === edge.from);
                    const to = graph.nodes.find((item) => item.id === edge.to);
                    if (!from || !to) return null;
                    const x1 = from.x + 180;
                    const y1 = from.y + 36;
                    const x2 = to.x;
                    const y2 = to.y + 36;
                    return <path key={edge.id} d={`M ${x1} ${y1} C ${x1 + 48} ${y1}, ${x2 - 48} ${y2}, ${x2} ${y2}`} className={`edge-flash ${edge.port === "yes" ? "edge-yes" : ""} ${edge.port === "no" ? "edge-no" : ""}`} />;
                  })}
                </svg>
                {graph.nodes.map((item) => (
                  <article
                    key={item.id}
                    className={`glass absolute w-[188px] rounded-lg p-3 ${selected === item.id ? "glow-ring" : ""} ${LIBRARY.find((entry) => entry.kind === item.kind)?.runnable === false ? "tone-red" : ""}`}
                    style={{ left: item.x, top: item.y }}
                    onPointerDown={(event) => {
                      event.stopPropagation();
                      if (link) {
                        connectTo(item.id);
                        return;
                      }
                      setSelected(item.id);
                      drag.current = { id: item.id, sx: event.clientX, sy: event.clientY, ox: item.x, oy: item.y, moved: false, before: clone(graphRef.current) };
                    }}
                  >
                    <p className="text-xs text-muted">{item.kind}</p>
                    <h3 className="truncate text-sm">{item.title}</h3>
                    <div className="mt-2 flex justify-end gap-1">
                      {(portsFor(item.kind)).map((port) => (
                        <button key={port} type="button" className="min-h-8 rounded-full bg-primary px-2 text-[11px] text-primary-fg" onPointerDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); setLink({ id: item.id, port }); }}>{port}</button>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Card>
          <div className="space-y-3 lg:hidden">
            {graph.nodes.map((item, index) => (
              <Card key={item.id} tone={LIBRARY.find((entry) => entry.kind === item.kind)?.runnable === false ? "red" : undefined}>
                <p className="text-xs text-muted">Step {index + 1} · {item.kind}</p>
                <h3 className="text-base">{item.title}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button type="button" variant="ghost" onClick={() => setSelected(item.id)}>Configure</Button>
                  {portsFor(item.kind).map((port) => (
                    <Button key={port} type="button" variant="ghost" onClick={() => setLink({ id: item.id, port })}>{port}</Button>
                  ))}
                  <Button type="button" variant="danger" onClick={() => removeNode(item.id)}>Delete</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
        <div className={`space-y-3 ${panel === "inspect" || panel === "team" ? "" : "hidden lg:block"}`}>
          <Card>
            <Field label="Workflow name"><input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} /></Field>
            <div className="mt-3">
              <Field label="Description"><textarea className={`${inputClass} min-h-16 py-2`} value={description} onChange={(event) => setDescription(event.target.value)} /></Field>
            </div>
            {node ? (
              <div className="mt-3 space-y-3">
                <Field label="Node title"><input className={inputClass} value={node.title} onChange={(event) => patchNode(node.id, { title: event.target.value })} /></Field>
                {node.kind === "grok_agent" || node.kind === "provider_model" || ["openai", "gemini", "claude", "deepseek", "mistral"].includes(node.kind) ? (
                  <Field label="Instructions"><textarea className={`${inputClass} min-h-24 py-2`} value={node.config.instructions ?? ""} onChange={(event) => patchNode(node.id, { config: { ...node.config, instructions: event.target.value } })} /></Field>
                ) : null}
                {node.kind === "grok_agent" ? (
                  <Field label="xAI model">
                    <select className={inputClass} value={node.config.model ?? "grok-4.5"} onChange={(event) => patchNode(node.id, { config: { ...node.config, model: event.target.value } })}>
                      {XAI_CHAT_MODELS.map((model) => <option key={model} value={model}>{model}</option>)}
                    </select>
                  </Field>
                ) : null}
                {node.kind === "provider_model" ? (
                  <>
                    <Field label="Provider"><input className={inputClass} value={node.config.provider ?? ""} onChange={(event) => patchNode(node.id, { config: { ...node.config, provider: event.target.value } })} /></Field>
                    <Field label="Model id"><input className={inputClass} value={node.config.model ?? ""} onChange={(event) => patchNode(node.id, { config: { ...node.config, model: event.target.value } })} /></Field>
                  </>
                ) : null}
                {node.kind === "condition" ? (
                  <Field label="Phrase to look for"><input className={inputClass} value={node.config.contains ?? ""} onChange={(event) => patchNode(node.id, { config: { ...node.config, contains: event.target.value } })} /></Field>
                ) : null}
                {node.kind === "knowledge" ? (
                  <Field label="Your collection">
                    <select className={inputClass} value={node.config.collectionId ?? ""} onChange={(event) => patchNode(node.id, { config: { ...node.config, collectionId: event.target.value } })}>
                      <option value="">Choose a collection</option>
                      {desk?.collections.map((collection) => <option key={collection.id} value={String(collection.id)}>{collection.name}</option>)}
                    </select>
                  </Field>
                ) : null}
                {node.kind === "memory" ? (
                  <Field label="Note added to the next prompt"><textarea className={`${inputClass} min-h-16 py-2`} value={node.config.note ?? ""} onChange={(event) => patchNode(node.id, { config: { ...node.config, note: event.target.value } })} /></Field>
                ) : null}
                {node.kind === "http" ? (
                  <>
                    <Field label="Method">
                      <select className={inputClass} value={node.config.method ?? "GET"} onChange={(event) => patchNode(node.id, { config: { ...node.config, method: event.target.value } })}>
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                      </select>
                    </Field>
                    <Field label="Public URL"><input className={inputClass} value={node.config.url ?? ""} placeholder="https://" onChange={(event) => patchNode(node.id, { config: { ...node.config, url: event.target.value } })} /></Field>
                  </>
                ) : null}
                {node.kind === "email" ? (
                  <Field label="Academy email"><input className={inputClass} value={node.config.to ?? ""} placeholder="student@example.com" onChange={(event) => patchNode(node.id, { config: { ...node.config, to: event.target.value } })} /></Field>
                ) : null}
                {node.kind === "database" ? (
                  <>
                    <Field label="Operation">
                      <select className={inputClass} value={node.config.op ?? "get"} onChange={(event) => patchNode(node.id, { config: { ...node.config, op: event.target.value } })}>
                        <option value="get">get</option>
                        <option value="put">put</option>
                        <option value="list">list</option>
                        <option value="delete">delete</option>
                      </select>
                    </Field>
                    <Field label="Collection"><input className={inputClass} value={node.config.collection ?? "notes"} onChange={(event) => patchNode(node.id, { config: { ...node.config, collection: event.target.value } })} /></Field>
                    <Field label="Key"><input className={inputClass} value={node.config.key ?? "latest"} onChange={(event) => patchNode(node.id, { config: { ...node.config, key: event.target.value } })} /></Field>
                  </>
                ) : null}
                {node.kind === "loop" ? (
                  <Field label="Passes (1 to 3)"><input className={inputClass} value={node.config.times ?? "1"} onChange={(event) => patchNode(node.id, { config: { ...node.config, times: event.target.value } })} /></Field>
                ) : null}
                {node.kind === "schedule" ? (
                  <Field label="Minutes between runs (60 or more)"><input className={inputClass} value={node.config.minutes ?? "60"} onChange={(event) => patchNode(node.id, { config: { ...node.config, minutes: event.target.value } })} /></Field>
                ) : null}
                {node.kind === "code" ? (
                  <>
                    <Field label="Language">
                      <select className={inputClass} value={node.config.language ?? "javascript"} onChange={(event) => patchNode(node.id, { config: { ...node.config, language: event.target.value } })}>
                        <option value="javascript">JavaScript (QuickJS)</option>
                        <option value="python">Python (not bundled)</option>
                      </select>
                    </Field>
                    <Field label="Source"><textarea className={`${inputClass} min-h-24 py-2`} value={node.config.source ?? ""} onChange={(event) => patchNode(node.id, { config: { ...node.config, source: event.target.value } })} /></Field>
                  </>
                ) : null}
                {["openai", "gemini", "claude", "deepseek", "mistral"].includes(node.kind) ? (
                  <Field label="Model id from that provider"><input className={inputClass} value={node.config.model ?? ""} placeholder="Required. None is guessed." onChange={(event) => patchNode(node.id, { config: { ...node.config, model: event.target.value } })} /></Field>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="ghost" onClick={() => duplicateNode(node.id)}>Duplicate</Button>
                  <Button type="button" variant="danger" onClick={() => removeNode(node.id)}>Delete</Button>
                </div>
                <button type="button" className="text-sm text-muted" onClick={() => commit({ ...graph, edges: graph.edges.filter((edge) => edge.from !== node.id && edge.to !== node.id) })}>Disconnect this node</button>
              </div>
            ) : <p className="mt-3 text-sm text-muted">Select a node to configure it.</p>}
          </Card>
          <Card>
            <h2 className="text-sm font-medium">Security</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {review.findings.map((finding, index) => (
                <li key={`${finding.code}-${index}`}><Badge tone={finding.severity === "critical" || finding.severity === "high" ? "danger" : finding.severity === "medium" ? "warn" : "neutral"}>{finding.severity}</Badge> {finding.message}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
      <Card className={`mt-3 ${panel === "run" ? "" : "hidden lg:block"}`}>
        <h2 className="text-sm font-medium">Execution console</h2>
        <p className="mt-1 text-xs text-muted">Cost is not invented. Token counts appear only when the provider returns them. A blocked node never calls a model.</p>
        <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_280px]">
          <Field label="Sample input"><textarea className={`${inputClass} min-h-24 py-2`} value={prompt} onChange={(event) => setPrompt(event.target.value)} /></Field>
          <div className="flex flex-wrap content-start gap-2">
            <Button type="button" disabled={busy || review.blocked} onClick={() => run(null)}>{review.blocked ? "Run blocked" : "Run"}</Button>
            <Button type="button" variant="ghost" disabled={busy} onClick={() => {
              setBusy(true);
              runDueVisual().then((result) => setMessage(result.note)).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Due schedules did not run.")).finally(() => setBusy(false));
            }}>Run due</Button>
            {paused ? <Button type="button" variant="ghost" disabled={busy} onClick={() => run(paused.node_id)}>Approve {paused.node_id}</Button> : null}
            {detail?.runs[0] && (detail.runs[0].status === "paused" || detail.runs[0].status === "running") ? (
              <Button type="button" variant="danger" disabled={busy} onClick={() => stopVisualRun({ data: detail.runs[0].id }).then(async (result) => { setMessage(result.ok ? "Stopped. Later steps were not called." : result.error); if (workflowId) await load(workflowId); })}>Stop</Button>
            ) : null}
            {workflowId ? <Button type="button" variant="ghost" disabled={busy} onClick={() => saveVisualCase({ data: { workflowId, name: "Sample", prompt } }).then(async (result) => { setMessage(result.ok ? "Test case saved." : result.error); await load(workflowId); })}>Save test</Button> : null}
          </div>
        </div>
        {detail?.runs[0] ? (
          <div className="mt-3">
            <p className="text-sm"><Badge tone={detail.runs[0].status === "completed" ? "ok" : detail.runs[0].status === "failed" ? "danger" : "warn"}>{detail.runs[0].status}</Badge> version {detail.workflow.version}</p>
            {detail.runs[0].output ? <p className="mt-2 whitespace-pre-wrap text-sm">{detail.runs[0].output}</p> : null}
            <ul className="mt-3 space-y-2 text-sm">
              {detail.steps.map((step, index) => (
                <li key={`${step.node_id}-${index}`} className="rounded-lg bg-surface-2/70 px-3 py-2">
                  <span className="text-primary">{step.node_id}</span> · {step.status}
                  {step.provider ? ` · ${step.provider}/${step.model ?? "unspecified"}` : ""}
                  {step.latency_ms != null ? ` · ${step.latency_ms} ms` : ""}
                  {step.prompt_tokens != null ? ` · prompt tokens ${step.prompt_tokens}` : ""}
                  {step.completion_tokens != null ? ` · completion tokens ${step.completion_tokens}` : ""}
                  {step.error ? <span className="mt-1 block text-danger">{step.error}</span> : null}
                  {step.output ? <span className="mt-1 block whitespace-pre-wrap text-muted">{step.output}</span> : null}
                </li>
              ))}
            </ul>
          </div>
        ) : <p className="mt-3 text-sm text-muted">No run yet. Saving the canvas does not count as a completed workflow.</p>}
        {detail?.tests.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {detail.tests.map((test) => (
              <button key={test.id} type="button" className="min-h-11 rounded-lg glass px-3 text-sm" onClick={() => setPrompt(test.prompt)}>{test.name}</button>
            ))}
          </div>
        ) : null}
      </Card>
      <div className={`mt-3 grid gap-3 lg:grid-cols-2 ${panel === "team" ? "" : "hidden lg:grid"}`}>
        <Card>
          <h2 className="text-sm font-medium">Publish</h2>
          <p className="mt-1 text-sm text-muted">A submission stays pending until an administrator publishes it. Verified stays false. Secrets in the graph are rejected.</p>
          <div className="mt-3 grid gap-3">
            <Field label="Public slug"><input className={inputClass} value={slug} onChange={(event) => setSlug(event.target.value.toLowerCase())} placeholder="my-assistant" /></Field>
            <Field label="Category"><input className={inputClass} value={category} onChange={(event) => setCategory(event.target.value)} /></Field>
          </div>
          <Button type="button" className="mt-3" variant="ghost" disabled={!workflowId || busy} onClick={() => {
            if (!workflowId) return;
            publishMarketListing({ data: { workflowId, slug, category } }).then((result) => setMessage(result.ok ? result.note : result.error));
          }}>Submit for review</Button>
          <Button type="button" className="mt-3 ml-2" variant="ghost" disabled={!workflowId || busy} onClick={() => {
            if (!workflowId) return;
            deployVisualWorkflow({ data: workflowId }).then(async (result) => {
              setMessage(result.ok ? result.detail : result.error);
              await load(workflowId);
            });
          }}>Request deploy</Button>
          {detail?.deploys[0] ? <p className="mt-2 text-sm text-warn">{detail.deploys[0].status}: {detail.deploys[0].detail}</p> : null}
          {workflowId && detail?.installed ? (
            <Button type="button" className="mt-3" variant="danger" onClick={() => uninstallVisualCopy({ data: workflowId }).then((result) => setMessage(result.ok ? result.note : result.error))}>Uninstall this copy</Button>
          ) : null}
        </Card>
        <Card>
          <h2 className="text-sm font-medium">People and versions</h2>
          <p className="mt-1 text-xs text-muted">Access is {detail?.access ?? "owner after save"}. A reviewer cannot edit. Viewers cannot comment.</p>
          <div className="mt-3 grid gap-3">
            <Field label="Account id to invite"><input className={inputClass} value={memberId} onChange={(event) => setMemberId(event.target.value)} /></Field>
            <Field label="Role">
              <select className={inputClass} value={memberRole} onChange={(event) => setMemberRole(event.target.value)}>
                <option value="editor">Editor</option>
                <option value="reviewer">Reviewer</option>
                <option value="viewer">Viewer</option>
              </select>
            </Field>
          </div>
          <Button type="button" className="mt-3" variant="ghost" disabled={!workflowId} onClick={() => {
            if (!workflowId) return;
            inviteVisualMember({ data: { workflowId, memberId, role: memberRole } }).then(async (result) => {
              setMessage(result.ok ? "Role saved." : result.error);
              if (result.ok) await load(workflowId);
            });
          }}>Save role</Button>
          <ul className="mt-3 text-sm">
            {detail?.collaborators.map((person) => <li key={person.user_id}>{person.role} · {person.user_id}</li>)}
          </ul>
          <Field label="Comment on the selected node"><input className={inputClass} value={comment} onChange={(event) => setComment(event.target.value)} /></Field>
          <Button type="button" className="mt-3" variant="ghost" disabled={!workflowId || !node} onClick={() => {
            if (!workflowId || !node) return;
            commentVisualNode({ data: { workflowId, nodeId: node.id, body: comment } }).then(async (result) => {
              setMessage(result.ok ? "Comment stored." : result.error);
              if (result.ok) {
                setComment("");
                await load(workflowId);
              }
            });
          }}>Comment</Button>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {detail?.comments.map((item) => <li key={item.id}>{item.node_id}: {item.body}</li>)}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            {detail?.versions.map((version) => (
              <button key={version.version} type="button" className="min-h-11 rounded-lg glass px-3 text-sm" onClick={() => {
                if (!workflowId) return;
                restoreVisualVersion({ data: { workflowId, version: version.version } }).then(async (result) => {
                  setMessage(result.ok ? `Restored as version ${result.version}.` : result.error);
                  if (result.ok) await load(workflowId);
                });
              }}>v{version.version}</button>
            ))}
          </div>
          {detail && detail.versions.length >= 2 ? (
            <Button type="button" className="mt-3" variant="ghost" onClick={() => compareVisualVersions({ data: { workflowId: detail.workflow.id, left: detail.versions[1].version, right: detail.versions[0].version } }).then((result) => {
              setMessage(result.ok ? `Only in older: ${result.onlyLeft.join(", ") || "none"}. Only in newer: ${result.onlyRight.join(", ") || "none"}.` : result.error);
            })}>Compare last two versions</Button>
          ) : null}
        </Card>
      </div>
    </div>
  );
}
