import { useEffect, useMemo, useState } from "react";
import { Shell } from "@/components/shell";
import { Button, Card, Field, PageHeader, Skeleton, inputClass } from "@/components/ui";
import { CodeEditor } from "@/components/code-editor";
import { getComparisons, getSandbox, haltSandbox, reviewStudio, runComparison, runSandbox, saveCodeSnippet, savePanelScore, copySnippet, openSnippet, removeSnippet } from "@/lib/academy/fns";
import { promptStructure } from "@/lib/academy/rules";
import { XAI_CHAT_MODELS } from "@/lib/academy/visual";

const PROVIDERS = [
  { provider: "xai", label: "xAI", configured: true },
  { provider: "openai", label: "OpenAI", configured: false },
  { provider: "google", label: "Google", configured: false },
  { provider: "anthropic", label: "Anthropic", configured: false },
  { provider: "deepseek", label: "DeepSeek", configured: false },
  { provider: "mistral", label: "Mistral", configured: false },
] as const;

type Slot = { slot: number; provider: string; model: string; mode: "live" | "simulated"; enabled: boolean };
type Panel = Awaited<ReturnType<typeof runComparison>> extends infer R ? R extends { panels: infer P } ? P extends Array<infer Item> ? Item : never : never : never;

const STARTER_SLOTS: Slot[] = [
  { slot: 0, provider: "xai", model: "grok-4.5", mode: "live", enabled: true },
  { slot: 1, provider: "xai", model: "grok-4.7", mode: "live", enabled: true },
  { slot: 2, provider: "openai", model: "", mode: "live", enabled: false },
  { slot: 3, provider: "anthropic", model: "", mode: "live", enabled: false },
];

export function StudioWorkspace() {
  const [desk, setDesk] = useState<Awaited<ReturnType<typeof getSandbox>> | null>(null);
  const [history, setHistory] = useState<Awaited<ReturnType<typeof getComparisons>>>([]);
  const [tab, setTab] = useState<"compare" | "python" | "javascript" | "snippets" | "history">("compare");
  const [pane, setPane] = useState<"editor" | "results">("editor");
  const [width, setWidth] = useState(52);
  const [system, setSystem] = useState("You are a careful tutor. If the prompt is silent on a fact, say unknown. Do not invent prices.");
  const [prompt, setPrompt] = useState("Role: reviewer.\nOutput: four sentences.\nIf a claim is not in the question, write unknown.");
  const [promptKey, setPromptKey] = useState(0);
  const [slots, setSlots] = useState<Slot[]>(STARTER_SLOTS);
  const [busy, setBusy] = useState(false);
  const [verdict, setVerdict] = useState<string | null>(null);
  const [panels, setPanels] = useState<Panel[]>([]);
  const [activePanel, setActivePanel] = useState(0);
  const [review, setReview] = useState<string | null>(null);
  const [source, setSource] = useState("");
  const [title, setTitle] = useState("Agent approval check");
  const [snippetId, setSnippetId] = useState<number | undefined>(undefined);
  const [editorKey, setEditorKey] = useState(0);
  const [lastJob, setLastJob] = useState<number | null>(null);
  const [runNote, setRunNote] = useState<string | null>(null);
  const [runView, setRunView] = useState<{ status: string; output: string | null; error: string | null; ms: number | null } | null>(null);
  const [query, setQuery] = useState("");
  const checks = useMemo(() => promptStructure(prompt), [prompt]);

  function reload() {
    return Promise.all([getSandbox().then(setDesk), getComparisons().then(setHistory)]);
  }
  useEffect(() => { reload().catch(() => setDesk(null)); }, []);
  useEffect(() => {
    if (!desk) return;
    if (tab === "python" || tab === "javascript") setSource((current) => current || desk.starters[tab]);
  }, [desk, tab]);

  function updateSlot(slot: number, patch: Partial<Slot>) {
    setSlots((current) => current.map((item) => (item.slot === slot ? { ...item, ...patch } : item)));
  }

  function insertSection(label: string) {
    setPrompt((current) => `${current.trim()}\n${label}: `.trim());
    setPromptKey((value) => value + 1);
  }

  async function runSlots(only?: number) {
    const selected = slots.filter((slot) => slot.enabled && (only === undefined || slot.slot === only));
    if (!selected.length) { setVerdict("Turn on at least one panel."); return; }
    setBusy(true);
    setReview(null);
    try {
      const result = await runComparison({ data: { title: "Studio comparison", system, prompt, panels: selected.map(({ slot, provider, model, mode }) => ({ slot, provider, model, mode })) } });
      if (!result.ok) { setVerdict("The comparison did not finish."); return; }
      setVerdict(result.verdict.label);
      setPanels(result.panels);
      setActivePanel(0);
      setPane("results");
      await reload();
    } catch (error) {
      setVerdict(error instanceof Error ? error.message : "The comparison did not finish.");
    } finally {
      setBusy(false);
    }
  }

  async function saveScores(panelId: number | undefined, scores: { accuracy: number; completeness: number; adherence: number; structure: number; note: string }) {
    if (!panelId) return;
    await savePanelScore({ data: { panelId, ...scores } });
    await reload();
  }

  const snippets = (desk?.snippets ?? []).filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <Shell>
      <PageHeader kicker="Practice lab" title="Prompt and code studio" lede="A comparison counts only when two different live models both return. JavaScript runs in QuickJS. Python is stored and not executed. Simulated panels are labeled and are not live." />
      {!desk ? <Skeleton /> : (
        <>
          <p className="mb-3 text-sm text-warn">{desk.executionNote}</p>
          <div className="mb-4 flex gap-2 overflow-x-auto">
            {(["compare", "python", "javascript", "snippets", "history"] as const).map((item) => (
              <Button key={item} variant={tab === item ? "primary" : "ghost"} onClick={() => {
                if ((item === "python" || item === "javascript") && desk && !source) setSource(desk.starters[item]);
                if (item === "python" || item === "javascript") setEditorKey((value) => value + 1);
                setTab(item);
              }}>{item}</Button>
            ))}
          </div>
          {tab === "compare" ? (
            <>
              <div className="mb-3 flex gap-2 md:hidden">
                <Button variant={pane === "editor" ? "primary" : "ghost"} onClick={() => setPane("editor")}>Editor</Button>
                <Button variant={pane === "results" ? "primary" : "ghost"} onClick={() => setPane("results")}>Results</Button>
              </div>
              <label className="mb-3 hidden items-center gap-3 text-sm text-muted md:flex">
                Editor width
                <input type="range" min={36} max={68} value={width} onChange={(event) => setWidth(Number(event.target.value))} />
              </label>
              <div className="grid gap-4 md:grid" style={{ gridTemplateColumns: undefined }}>
                <div className="grid gap-4 md:[grid-template-columns:var(--studio-cols)]" style={{ ["--studio-cols" as string]: `${width}% minmax(0,1fr)` }}>
                  <div className={pane === "results" ? "hidden md:block" : ""}>
                    <Card>
                      <Field label="System instruction"><textarea className={`${inputClass} min-h-20`} value={system} onChange={(event) => setSystem(event.target.value)} /></Field>
                      <p className="mt-3 text-xs text-muted">Prompt editor · section labels are highlighted</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {["Role", "Output", "Constraints"].map((label) => (
                          <Button key={label} variant="quiet" onClick={() => insertSection(label)}>{label}</Button>
                        ))}
                      </div>
                      <div className="mt-2">
                        <CodeEditor key={promptKey} language="academy-prompt" value={prompt} onChange={setPrompt} height={220} />
                      </div>
                      <ul className="mt-3 space-y-1 text-sm">
                        {checks.checks.map((check) => <li key={check.key} className={check.ok ? "text-ok" : "text-muted"}>{check.ok ? "Met" : "Missing"} · {check.label}</li>)}
                      </ul>
                      <p className="mt-2 text-xs text-muted">This checklist is structure only. It is not a model grade.</p>
                    </Card>
                  </div>
                  <div className={pane === "editor" ? "hidden md:block" : "space-y-3"}>
                    {slots.map((slot) => {
                      const catalog = PROVIDERS.find((item) => item.provider === slot.provider);
                      return (
                        <Card key={slot.slot}>
                          <div className="flex flex-wrap items-center gap-2">
                            <label className="flex min-h-11 items-center gap-2 text-sm">
                              <input type="checkbox" checked={slot.enabled} onChange={(event) => updateSlot(slot.slot, { enabled: event.target.checked })} />
                              Panel {slot.slot + 1}
                            </label>
                            <select className={inputClass} value={slot.provider} onChange={(event) => {
                              const next = PROVIDERS.find((item) => item.provider === event.target.value);
                              if (!next) return;
                              updateSlot(slot.slot, { provider: next.provider, model: next.provider === "xai" ? "grok-4.5" : "" });
                            }}>
                              {PROVIDERS.map((item) => <option key={item.provider} value={item.provider}>{item.label}{item.configured ? "" : " · key required"}</option>)}
                            </select>
                            <select className={inputClass} value={slot.mode} onChange={(event) => updateSlot(slot.slot, { mode: event.target.value === "simulated" ? "simulated" : "live" })}>
                              <option value="live">Live</option>
                              <option value="simulated">SIMULATED</option>
                            </select>
                          </div>
                          {slot.provider === "xai" ? (
                            <select className={`${inputClass} mt-2`} value={slot.model} onChange={(event) => updateSlot(slot.slot, { model: event.target.value })}>
                              {XAI_CHAT_MODELS.map((model) => <option key={model} value={model}>{model}</option>)}
                            </select>
                          ) : (
                            <input className={`${inputClass} mt-2`} value={slot.model} placeholder="Model id from that provider. None is guessed." onChange={(event) => updateSlot(slot.slot, { model: event.target.value })} />
                          )}
                          <p className="mt-2 text-xs text-muted">{catalog?.configured ? "A live xAI call uses the server credential. Nothing runs until you press Run." : "No credential for this vendor. A live call is refused and Grok is not substituted."}</p>
                          <Button className="mt-2" variant="ghost" disabled={busy || !slot.enabled} onClick={() => runSlots(slot.slot)}>Run this panel</Button>
                        </Card>
                      );
                    })}
                    <div className="flex flex-wrap gap-2">
                      <Button disabled={busy} onClick={() => runSlots()}>Run enabled panels</Button>
                      <Button variant="ghost" onClick={() => { setPanels([]); setVerdict(null); setReview(null); }}>Clear results</Button>
                      <Button variant="ghost" onClick={() => {
                        const blob = new Blob([JSON.stringify({ verdict, panels }, null, 2)], { type: "application/json" });
                        const url = URL.createObjectURL(blob);
                        const anchor = document.createElement("a");
                        anchor.href = url;
                        anchor.download = "comparison.json";
                        anchor.click();
                        URL.revokeObjectURL(url);
                      }}>Export</Button>
                    </div>
                    {verdict ? <p className="text-sm text-accent">{verdict}</p> : null}
                    {panels.length ? (
                      <>
                        <div className="hidden gap-3 md:grid">
                          {panels.map((panel) => (
                            <ResultCard key={panel.id || panel.slot} panel={panel} onScore={(scores) => saveScores(panel.id, scores)} />
                          ))}
                        </div>
                        <div className="md:hidden">
                          <div className="flex gap-2 overflow-x-auto">
                            {panels.map((panel, index) => (
                              <Button key={panel.id || index} variant={activePanel === index ? "primary" : "ghost"} onClick={() => setActivePanel(index)}>{panel.provider}</Button>
                            ))}
                          </div>
                          <div className="mt-3">
                            <ResultCard panel={panels[activePanel] ?? panels[0]} onScore={(scores) => saveScores((panels[activePanel] ?? panels[0])?.id, scores)} />
                          </div>
                        </div>
                        <Button variant="ghost" onClick={() => {
                          const sessionId = history[0]?.id;
                          if (!sessionId) return;
                          reviewStudio({ data: sessionId }).then((result) => setReview(result.ok ? result.review : result.error));
                        }}>Ask grok-4.5 for an automated comment</Button>
                        {review ? <Card><p className="text-xs tracking-widest text-warn uppercase">Automated review · not a grade</p><pre className="mt-2 whitespace-pre-wrap text-sm">{review}</pre></Card> : null}
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
            </>
          ) : null}
          {tab === "python" || tab === "javascript" ? (
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <Field label="Title"><input className={inputClass} value={title} onChange={(event) => setTitle(event.target.value)} /></Field>
                <div className="mt-3">
                  <CodeEditor key={`${tab}-${editorKey}`} language={tab} value={source} onChange={setSource} height={360} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button onClick={() => runSandbox({ data: { language: tab, source } }).then((result) => {
                    if (result.jobId) setLastJob(result.jobId);
                    setRunView({ status: result.status, output: result.output, error: result.error, ms: result.metrics?.ms ?? null });
                    setRunNote(result.error);
                    return reload();
                  })}>Run</Button>
                  <Button variant="ghost" onClick={() => lastJob ? haltSandbox({ data: lastJob }).then((result) => setRunNote(result.error ?? "Stop did not find a running worker.")) : setRunNote("No job to stop.")}>Stop</Button>
                  <Button variant="ghost" onClick={() => { setSource(""); setEditorKey((value) => value + 1); setRunNote(null); }}>Clear</Button>
                  <Button variant="ghost" onClick={() => saveCodeSnippet({ data: { id: snippetId, title, language: tab, source, visibility: "private" } }).then((result) => { if (result.ok) setSnippetId(result.id); setRunNote(result.ok ? `Saved snippet ${result.id}.` : result.error); return reload(); })}>Save</Button>
                  <Button variant="ghost" onClick={() => { const blob = new Blob([source], { type: "text/plain" }); const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${title || "snippet"}.${tab === "python" ? "py" : "js"}`; anchor.click(); URL.revokeObjectURL(url); }}>Export</Button>
                </div>
              </Card>
              <Card>
                <h2 className="text-lg">Console</h2>
                <p className="mt-2 text-xs tracking-widest text-warn uppercase">Output</p>
                <pre className="mt-1 whitespace-pre-wrap text-sm">{runView?.output || "No output yet."}</pre>
                <p className="mt-3 text-xs tracking-widest text-warn uppercase">Errors</p>
                <p className="mt-1 text-sm">{runView?.error || runNote || "No error."}</p>
                <p className="mt-3 text-xs tracking-widest text-muted uppercase">Metrics</p>
                <p className="mt-1 text-sm text-muted">{runView ? `${runView.status}${runView.ms != null ? ` · ${runView.ms} ms` : ""} · QuickJS does not report memory.` : "Nothing has run in this view."}</p>
              </Card>
            </div>
          ) : null}
          {tab === "snippets" ? (
            <>
              <Field label="Search"><input className={inputClass} value={query} onChange={(event) => setQuery(event.target.value)} /></Field>
              <ul className="mt-3 space-y-2">
                {snippets.length === 0 ? <li className="text-sm text-muted">No matching snippets. They stay private to your account.</li> : snippets.map((item) => (
                  <li key={item.id}>
                    <Card>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-xs text-muted">{item.language} · {item.visibility} · {item.versions} version{item.versions === 1 ? "" : "s"}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Button variant="ghost" onClick={() => openSnippet({ data: item.id }).then((row) => { if (!row) return; setTitle(row.title); setSource(row.source); setSnippetId(row.id); setEditorKey((value) => value + 1); setTab(row.language === "python" ? "python" : "javascript"); })}>Open</Button>
                        <Button variant="ghost" onClick={() => copySnippet({ data: item.id }).then(() => reload())}>Duplicate</Button>
                        <Button variant="danger" onClick={() => removeSnippet({ data: item.id }).then(() => reload())}>Delete</Button>
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {tab === "history" ? (
            <div className="space-y-3">
              {history.length === 0 ? <p className="text-sm text-muted">No saved comparisons yet.</p> : history.map((session) => (
                <Card key={session.id}>
                  <p className="font-medium">{session.title}</p>
                  <p className="text-sm text-muted">{session.verdict}</p>
                  <ul className="mt-2 space-y-1 text-sm">{session.panels.map((panel) => <li key={panel.id}>{panel.provider} · {panel.model} · {panel.mode} · {panel.status}{panel.latency_ms != null ? ` · ${panel.latency_ms} ms` : ""}</li>)}</ul>
                </Card>
              ))}
              <Card>
                <h2 className="text-lg">Code jobs</h2>
                <ul className="mt-2 space-y-2 text-sm">{desk.jobs.length === 0 ? <li className="text-muted">None.</li> : desk.jobs.map((job) => <li key={job.id}>{job.language} · {job.status} · {job.detail}</li>)}</ul>
              </Card>
            </div>
          ) : null}
        </>
      )}
    </Shell>
  );
}

function ResultCard({ panel, onScore }: { panel: Panel | undefined; onScore: (scores: { accuracy: number; completeness: number; adherence: number; structure: number; note: string }) => void }) {
  const [accuracy, setAccuracy] = useState(3);
  const [completeness, setCompleteness] = useState(3);
  const [adherence, setAdherence] = useState(3);
  const [structure, setStructure] = useState(3);
  const [note, setNote] = useState("");
  if (!panel) return null;
  const live = panel.status === "live_ok";
  return (
    <Card glow={live}>
      <p className="text-xs tracking-widest text-accent uppercase">{panel.mode === "simulated" ? "SIMULATED" : panel.status}</p>
      <h2 className="mt-1 text-lg">{panel.provider} · {panel.model}</h2>
      <p className="mt-1 text-sm text-muted">
        {panel.latencyMs != null ? `Latency ${panel.latencyMs} ms measured` : "Latency not measured"}
        {" · "}tokens {panel.promptTokens ?? "not supplied"}/{panel.completionTokens ?? "not supplied"}
        {" · "}{panel.costNote}
      </p>
      {panel.error ? <p className="mt-2 text-sm text-warn">{panel.error}</p> : null}
      {panel.output ? <pre className="mt-3 whitespace-pre-wrap text-sm">{panel.output}</pre> : null}
      {panel.output ? <Button className="mt-3" variant="ghost" onClick={() => navigator.clipboard.writeText(panel.output ?? "")}>Copy output</Button> : null}
      {panel.id ? (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <p className="sm:col-span-2 text-xs text-muted">Your manual scores. These are not an automated grade.</p>
          {([["Accuracy", accuracy, setAccuracy], ["Completeness", completeness, setCompleteness], ["Adherence", adherence, setAdherence], ["Structure", structure, setStructure]] as const).map(([label, value, set]) => (
            <label key={label} className="text-sm text-muted">{label}
              <input className={inputClass} type="number" min={1} max={5} value={value} onChange={(event) => set(Number(event.target.value))} />
            </label>
          ))}
          <label className="sm:col-span-2 text-sm text-muted">Note
            <input className={inputClass} value={note} onChange={(event) => setNote(event.target.value)} />
          </label>
          <Button variant="ghost" onClick={() => onScore({ accuracy, completeness, adherence, structure, note })}>Save my scores</Button>
        </div>
      ) : null}
    </Card>
  );
}
