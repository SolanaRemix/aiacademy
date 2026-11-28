import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Badge, Button, Card, Field, PageHeader, Skeleton, inputClass } from "@/components/ui";
import { copyTemplate, executePrompt, getLab, scoreTemplate, storePrompt } from "@/lib/academy/fns";
import { promptStructure } from "@/lib/academy/rules";

const MODES = ["beginner", "professional", "expert", "developer", "agent"] as const;

export function LabPage() {
  return <Gate><Body /></Gate>;
}

function Body() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getLab>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [mode, setMode] = useState<(typeof MODES)[number]>("professional");
  const [role, setRole] = useState("Staff advisor");
  const [objective, setObjective] = useState("");
  const [context, setContext] = useState("");
  const [input, setInput] = useState("");
  const [constraints, setConstraints] = useState("Use only the supplied material. Say unknown when it is silent.");
  const [output, setOutput] = useState("");
  const [examples, setExamples] = useState("");
  const [evaluation, setEvaluation] = useState("");
  const [safety, setSafety] = useState("Do not request secrets. Do not claim this prompt works on every model.");
  const [title, setTitle] = useState("Untitled prompt");
  const [savedId, setSavedId] = useState<number | undefined>(undefined);
  const [note, setNote] = useState<string | null>(null);
  const [run, setRun] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [approachA, setApproachA] = useState("Role: reviewer. Output: a short brief. If a number is not in the source, write unknown.");
  const [approachB, setApproachB] = useState("Write something smart about AI.");
  const scoreA = useMemo(() => promptStructure(approachA), [approachA]);
  const scoreB = useMemo(() => promptStructure(approachB), [approachB]);

  function reload() {
    return getLab().then(setData);
  }
  useEffect(() => {
    reload().catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, []);

  const composed = useMemo(() => {
    return [`Mode: ${mode}`, `Role: ${role}`, `Objective: ${objective}`, `Context: ${context}`, `Input: ${input}`, `Constraints: ${constraints}`, `Required output: ${output}`, examples ? `Examples: ${examples}` : "", evaluation ? `Evaluation: ${evaluation}` : "", `Safety: ${safety}`].filter(Boolean).join("\n");
  }, [mode, role, objective, context, input, constraints, output, examples, evaluation, safety]);

  const categories = ["All", ...new Set(data?.templates.map((template) => template.category) ?? [])];
  const templates = (data?.templates ?? []).filter((template) => (category === "All" || template.category === category) && `${template.name} ${template.purpose}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <Shell>
      <PageHeader kicker="Practice lab" title="Prompt laboratory" lede="Build a prompt, compare two approaches on structure, and run only the configured xAI model. Other providers are listed so you can see they are not simulated." />
      <Card className="mb-4">
        <p className="text-sm">The side-by-side studio runs the same prompt on up to four panels. Only a configured provider returns a live answer.</p>
        <Link to="/sandbox" className="mt-3 inline-flex min-h-11 items-center text-sm text-primary">Open the prompt and code studio</Link>
      </Card>
      <Card className="mb-4">
        <div className="flex flex-wrap items-end gap-3">
          <Field label="Model for a live run">
            <select className={inputClass} value="grok-4.5" onChange={() => undefined}>
              <option value="grok-4.5">grok-4.5 — academy runner</option>
            </select>
          </Field>
          <p className="pb-2 text-sm text-muted">OpenAI, Gemini, Claude, DeepSeek, and Copilot stay in the model center as source links. This lab will not invent their replies.</p>
        </div>
      </Card>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="flex flex-wrap gap-2">
            {MODES.map((item) => (
              <button key={item} type="button" className={`min-h-11 rounded-md px-3 text-sm ${mode === item ? "bg-primary text-primary-fg" : "bg-surface-2 text-muted"}`} onClick={() => setMode(item)}>{item}</button>
            ))}
          </div>
          <div className="mt-4 grid gap-3">
            <Field label="Title"><input className={inputClass} value={title} onChange={(event) => setTitle(event.target.value)} /></Field>
            <Field label="Role"><input className={inputClass} value={role} onChange={(event) => setRole(event.target.value)} /></Field>
            <Field label="Objective"><textarea className={inputClass} value={objective} onChange={(event) => setObjective(event.target.value)} /></Field>
            <Field label="Context"><textarea className={inputClass} value={context} onChange={(event) => setContext(event.target.value)} /></Field>
            <Field label="Input"><textarea className={inputClass} value={input} onChange={(event) => setInput(event.target.value)} /></Field>
            <Field label="Constraints"><textarea className={inputClass} value={constraints} onChange={(event) => setConstraints(event.target.value)} /></Field>
            <Field label="Required output"><textarea className={inputClass} value={output} onChange={(event) => setOutput(event.target.value)} /></Field>
            <Field label="Examples"><textarea className={inputClass} value={examples} onChange={(event) => setExamples(event.target.value)} /></Field>
            <Field label="Evaluation criteria"><textarea className={inputClass} value={evaluation} onChange={(event) => setEvaluation(event.target.value)} /></Field>
            <Field label="Safety rules"><textarea className={inputClass} value={safety} onChange={(event) => setSafety(event.target.value)} /></Field>
          </div>
        </Card>
        <div className="space-y-4">
          <Card>
            <h2 className="text-lg">Composed prompt</h2>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap text-sm text-muted">{composed}</pre>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button disabled={busy || composed.length < 8} onClick={() => {
                setBusy(true);
                storePrompt({ data: { id: savedId, title, body: composed, mode } })
                  .then((result) => { if (result.ok) { setSavedId(result.id); setNote(`Saved as version ${result.version}.`); return reload(); } setNote(result.error); })
                  .catch((reason: unknown) => setNote(reason instanceof Error ? reason.message : "Save failed."))
                  .finally(() => setBusy(false));
              }}>Save private prompt</Button>
              <Button variant="ghost" disabled={busy || composed.length < 8} onClick={() => {
                setBusy(true);
                setRun(null);
                executePrompt({ data: composed }).then((result) => setRun(result.ok ? `xAI · ${result.model}\n\n${result.text}` : result.error)).catch((reason: unknown) => setRun(reason instanceof Error ? reason.message : "Run failed.")).finally(() => setBusy(false));
              }}>Run with Grok</Button>
            </div>
            {note ? <p className="mt-2 text-sm text-muted">{note}</p> : null}
            {run ? <p className="mt-3 text-sm whitespace-pre-wrap">{run}</p> : null}
          </Card>
          <Card>
            <h2 className="text-lg">Recent runs</h2>
            <ul className="mt-2 space-y-2 text-sm text-muted">
              {(data?.runs ?? []).map((item) => <li key={item.id}>{item.provider} · {item.model}: {item.error ?? item.output?.slice(0, 140)}</li>)}
            </ul>
          </Card>
        </div>
      </div>
      <section className="mt-8">
        <h2 className="text-xl">Prompt Battle Arena</h2>
        <p className="mt-1 text-sm text-muted">Same task for both drafts: explain a model limit without inventing a context window. The score is a structural checklist, not a judgment of which answer a model would prefer.</p>
        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          <Card>
            <h3 className="text-lg">Approach A · {scoreA.points}/{scoreA.max}</h3>
            <textarea className={`${inputClass} mt-3 min-h-32`} value={approachA} onChange={(event) => setApproachA(event.target.value)} />
            <ul className="mt-2 space-y-1 text-sm">{scoreA.checks.map((check) => <li key={check.key} className={check.ok ? "text-ok" : "text-warn"}>{check.ok ? "Met" : "Missing"} · {check.label}</li>)}</ul>
          </Card>
          <Card>
            <h3 className="text-lg">Approach B · {scoreB.points}/{scoreB.max}</h3>
            <textarea className={`${inputClass} mt-3 min-h-32`} value={approachB} onChange={(event) => setApproachB(event.target.value)} />
            <ul className="mt-2 space-y-1 text-sm">{scoreB.checks.map((check) => <li key={check.key} className={check.ok ? "text-ok" : "text-warn"}>{check.ok ? "Met" : "Missing"} · {check.label}</li>)}</ul>
          </Card>
        </div>
        <p className="mt-3 text-sm text-muted">{scoreA.points === scoreB.points ? "Structural tie. Neither draft wins." : scoreA.points > scoreB.points ? "Approach A meets more structural checks." : "Approach B meets more structural checks."}</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl">Coding and build assignments</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Link to="/studio/$slug" params={{ slug: "json-result" }}><Card><h3 className="text-lg">Specify a JSON result</h3><p className="mt-1 text-sm text-muted">A practical that requires a validation step. Feedback comes from the server check.</p></Card></Link>
          <Link to="/studio/$slug" params={{ slug: "builder-review" }}><Card><h3 className="text-lg">Builder production review</h3><p className="mt-1 text-sm text-muted">Name one builder and its authorization limits. Requires the professional plan.</p></Card></Link>
        </div>
      </section>
      <section className="mt-8">
        <h2 className="text-xl">Template dictionary</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <input className={`${inputClass} max-w-xs`} placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} />
          {categories.map((item) => <button key={item} type="button" className="min-h-11 rounded-md bg-surface-2 px-3 text-sm" onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {templates.map((template) => (
            <Card key={template.id}>
              <div className="flex flex-wrap gap-2"><Badge>{template.category}</Badge><Badge tone="accent">{template.skill_level}</Badge></div>
              <h3 className="mt-2 text-lg">{template.name}</h3>
              <p className="mt-1 text-sm text-muted">{template.purpose}</p>
              <p className="mt-2 text-sm">{template.instructions}</p>
              <p className="mt-2 text-xs text-faint">Inputs: {template.required_inputs}</p>
              <p className="text-xs text-faint">Output: {template.expected_output}</p>
              <p className="mt-2 text-xs text-muted">Compatible: {template.compatible}</p>
              <p className="mt-1 text-xs text-faint">v{template.version} · {template.author_name} · reviewed {template.reviewed_on ?? "—"} · {template.rating_count ? `${(template.rating_sum / template.rating_count).toFixed(1)} / 5` : "unrated"}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="ghost" onClick={() => { setTitle(template.name); setObjective(template.purpose); setOutput(template.expected_output); setConstraints(template.instructions); }}>Load into builder</Button>
                <Button variant="quiet" onClick={() => copyTemplate({ data: template.id }).then(() => reload())}>Duplicate</Button>
                {[1, 2, 3, 4, 5].map((stars) => (
                  <button key={stars} type="button" className="min-h-11 px-2 text-sm text-muted" onClick={() => scoreTemplate({ data: { id: template.id, stars } }).then(() => reload())}>{stars}</button>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>
    </Shell>
  );
}
