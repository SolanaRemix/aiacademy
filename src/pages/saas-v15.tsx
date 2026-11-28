import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Badge, Button, Card, Field, PageHeader, Skeleton, inputClass } from "@/components/ui";
import {
  addSaasSeat,
  createSaasProject,
  exportSaasProject,
  getSaasAnalytics,
  getSaasDesk,
  getSaasHome,
  getSaasProject,
  inviteSaasMember,
  probeSaasIsolation,
  requestSaasCheckout,
  requestSaasDeploy,
  saveSaasDomain,
  saveSaasFile,
  saveSaasIdea,
  saveSaasLaunch,
  saveSaasPlan,
  sendSaasChat,
  snapshotSaasProject,
  suggestSaasIdea,
  testSaasIntegration,
} from "@/lib/academy/fns";
import { XAI_CHAT_MODELS } from "@/lib/academy/visual";
import { V15_CHALLENGES, V15_ROADMAP } from "@/lib/academy/curriculum-v15";

const TABS = ["Idea", "Files", "Runner", "Billing", "Launch", "Metrics"] as const;

function ShellFrame({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <nav className="mb-4 flex gap-2 overflow-x-auto pb-1" aria-label="SaaS factory">
        <Link to="/academy/saas-factory" className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm">School</Link>
        <Link to="/academy/saas-factory/studio" className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm">Factory</Link>
        <Link to="/projects" className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-surface px-3 text-sm">Projects</Link>
      </nav>
      {children}
    </Shell>
  );
}

export function SaasSchoolPage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getSaasHome>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getSaasHome().then(setData).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, []);
  const tracks = ["A", "B", "C", "D", "E", "F"];
  return (
    <ShellFrame>
      <PageHeader kicker="School Q" title="AI SaaS & Digital Entrepreneurship" lede="Build your product record. Launch only what a provider confirms. Scale nothing you have not measured." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data ? (
        <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 space-y-3">
            <Card glow>
              <p className="text-sm text-muted">{data.note}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link to="/academy/saas-factory/studio" className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg">Open the factory</Link>
                <Link to="/courses/$slug" params={{ slug: "saas-foundations" }} className="inline-flex min-h-11 items-center rounded-md bg-surface px-4 text-sm">Start with foundations</Link>
              </div>
            </Card>
            {data.courses.map((course) => (
              <Link key={course.slug} to="/courses/$slug" params={{ slug: course.slug }} className="block">
                <Card className="hover:shadow-lift">
                  <div className="flex flex-wrap items-center gap-2"><Badge tone="accent">{course.tier}</Badge><Badge>{course.difficulty}</Badge></div>
                  <h2 className="mt-2 text-lg">{course.title}</h2>
                  <p className="mt-1 text-sm text-muted">{course.summary}</p>
                  <p className="mt-2 text-xs text-faint">{course.minutes} min · pass 80</p>
                </Card>
              </Link>
            ))}
          </div>
          <aside className="min-w-0 space-y-3">
            <Card>
              <h2 className="text-lg">Checked starter</h2>
              <ul className="mt-2 space-y-2 text-sm">
                {data.templates.map((item) => (
                  <li key={item.key}><Badge tone={item.checked ? "ok" : "warn"}>{item.checked ? "source checked" : "scaffold"}</Badge> {item.label}</li>
                ))}
              </ul>
            </Card>
            <Card>
              <h2 className="text-lg">Seven practicals</h2>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-muted">
                {V15_CHALLENGES.map((item) => <li key={item.slug}>{item.title}</li>)}
              </ul>
              <Link to="/projects" className="mt-2 inline-flex text-sm text-primary">Open projects</Link>
            </Card>
            <details className="glass rounded-lg p-4">
              <summary className="cursor-pointer text-sm">Unpublished roadmap · {V15_ROADMAP.length} titles</summary>
              {tracks.map((track) => (
                <div key={track} className="mt-3">
                  <p className="text-xs text-primary">Track {track}</p>
                  <ul className="mt-1 space-y-1 text-sm text-muted">
                    {V15_ROADMAP.filter((item) => item.track === track).map((item) => <li key={item.code}>{item.code} · {item.title}</li>)}
                  </ul>
                </div>
              ))}
            </details>
          </aside>
        </div>
      ) : null}
    </ShellFrame>
  );
}

export function SaasStudioPage() {
  return (
    <Gate>
      <ShellFrame>
        <Studio />
      </ShellFrame>
    </Gate>
  );
}

function Studio() {
  const [desk, setDesk] = useState<Awaited<ReturnType<typeof getSaasDesk>> | null>(null);
  const [projectId, setProjectId] = useState<number | null>(null);
  const [detail, setDetail] = useState<Awaited<ReturnType<typeof getSaasProject>> | null>(null);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Idea");
  const [message, setMessage] = useState<string | null>(null);
  const [name, setName] = useState("Northstar Chat");
  const [template, setTemplate] = useState("ai-chat-saas");
  const [path, setPath] = useState("README.md");
  const [body, setBody] = useState("");
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState<string>(XAI_CHAT_MODELS[0]);
  const [width, setWidth] = useState("max-w-3xl");
  const [analytics, setAnalytics] = useState<Awaited<ReturnType<typeof getSaasAnalytics>> | null>(null);

  async function reload(id = projectId) {
    setDesk(await getSaasDesk());
    if (id) setDetail(await getSaasProject({ data: id }));
  }
  useEffect(() => {
    getSaasDesk().then(setDesk).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not load."));
  }, []);
  useEffect(() => {
    if (!detail?.files?.length) return;
    const current = detail.files.find((file) => file.path === path) ?? detail.files[0];
    if (current) {
      setPath(current.path);
      setBody(current.body);
    }
  }, [detail?.project.id]);

  const idea = detail?.idea;
  return (
    <div className="min-w-0">
      <PageHeader kicker="SaaS Factory" title="Build a product you can export" lede="The AI Chat starter runs here when you press Send. Other templates are scaffolds. Prices you type are not charges. Deploys stay not integrated." />
      {message ? <p className="mb-3 text-sm text-muted">{message}</p> : null}
      {!desk ? <Skeleton /> : null}
      {desk ? (
        <Card className="mb-4">
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Project name"><input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} /></Field>
            <Field label="Template">
              <select className={inputClass} value={template} onChange={(event) => setTemplate(event.target.value)}>
                {desk.templates.map((item) => <option key={item.key} value={item.key}>{item.label} · {item.checked ? "source checked" : "scaffold"}</option>)}
              </select>
            </Field>
          </div>
          <Button type="button" className="mt-3" onClick={() => createSaasProject({ data: { name, template, summary: "" } }).then(async (result) => {
            if (!result.ok) return setMessage(result.error);
            setProjectId(result.id);
            setMessage(result.checked ? "Created. Source files checked. Not deployed." : "Created as a scaffold. Not a verified app.");
            await reload(result.id);
          }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not create."))}>Create project</Button>
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {desk.projects.map((item) => (
              <button key={item.id} type="button" className="min-h-11 shrink-0 rounded-md bg-surface px-3 text-sm" onClick={() => {
                setProjectId(item.id);
                getSaasProject({ data: item.id }).then(setDetail).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not open."));
              }}>{item.name}</button>
            ))}
          </div>
        </Card>
      ) : null}
      {detail ? (
        <>
          <div className="mb-3 flex items-center gap-2 overflow-x-auto">
            <Badge tone={detail.project.status === "source_checked" ? "ok" : "warn"}>{detail.project.status}</Badge>
            <span className="text-sm text-muted">{detail.role}</span>
            {TABS.map((item) => (
              <button key={item} type="button" className={`min-h-11 shrink-0 rounded-md px-3 text-sm ${tab === item ? "bg-primary text-primary-fg" : "bg-surface"}`} onClick={() => setTab(item)}>{item}</button>
            ))}
          </div>
          {tab === "Idea" ? (
            <Card className="grid gap-3">
              <Field label="Customers"><textarea className={`${inputClass} min-h-20 py-2`} defaultValue={idea?.customers ?? ""} id="customers" /></Field>
              <Field label="Problem"><textarea className={`${inputClass} min-h-20 py-2`} defaultValue={idea?.problem ?? ""} id="problem" /></Field>
              <Field label="Competitor notes — your observations only"><textarea className={`${inputClass} min-h-16 py-2`} defaultValue={idea?.competitors ?? ""} id="competitors" /></Field>
              <Field label="MVP, stories, acceptance"><textarea className={`${inputClass} min-h-20 py-2`} defaultValue={[idea?.mvp, idea?.stories, idea?.acceptance].filter(Boolean).join("\n\n")} id="mvp" /></Field>
              <Button type="button" onClick={() => {
                const read = (id: string) => (document.getElementById(id) as HTMLTextAreaElement | null)?.value ?? "";
                const mvp = read("mvp");
                saveSaasIdea({ data: { projectId: detail.project.id, customers: read("customers"), problem: read("problem"), competitors: read("competitors"), mvp, stories: mvp, acceptance: mvp, roadmap: "", infraNote: "Not a measured bill." } }).then((result) => setMessage(result.ok ? result.note : result.error));
              }}>Save idea</Button>
              <Button type="button" variant="ghost" onClick={() => suggestSaasIdea({ data: detail.project.id }).then((result) => setMessage(result.ok ? `${result.label} ${result.suggestion}` : result.error ?? "No suggestion."))}>Ask for a suggestion</Button>
              {idea?.suggestion ? <p className="text-sm text-muted">Suggestion from {idea.suggestion_model || "the model"}. Not research. {idea.suggestion}</p> : null}
            </Card>
          ) : null}
          {tab === "Files" ? (
            <div className="grid min-w-0 gap-3 lg:grid-cols-[200px_minmax(0,1fr)]">
              <Card>
                <ul className="space-y-1 text-sm">
                  {detail.files.map((file) => (
                    <li key={file.path}><button type="button" className="w-full truncate rounded-md px-2 py-2 text-left hover:bg-surface-2" onClick={() => { setPath(file.path); setBody(file.body); }}>{file.path}</button></li>
                  ))}
                </ul>
              </Card>
              <Card>
                <Field label="Path"><input className={inputClass} value={path} onChange={(event) => setPath(event.target.value)} /></Field>
                <textarea className={`${inputClass} mt-3 min-h-64 py-2 font-mono text-xs`} value={body} onChange={(event) => setBody(event.target.value)} />
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button type="button" onClick={() => saveSaasFile({ data: { projectId: detail.project.id, path, body } }).then(async (result) => {
                    setMessage(result.ok ? "File saved. Student SQL is not executed." : result.error);
                    if (result.ok) await reload();
                  })}>Save file</Button>
                  <Button type="button" variant="ghost" onClick={() => snapshotSaasProject({ data: { projectId: detail.project.id, note: "manual" } }).then(async (result) => {
                    setMessage(result.ok ? "Snapshot stored." : result.error);
                    if (result.ok) await reload();
                  })}>Snapshot</Button>
                  <Button type="button" variant="ghost" onClick={() => exportSaasProject({ data: detail.project.id }).then((result) => {
                    if (!result.ok) return setMessage(result.error);
                    const blob = new Blob([JSON.stringify({ note: result.note, files: result.files }, null, 2)], { type: "application/json" });
                    const url = URL.createObjectURL(blob);
                    const anchor = document.createElement("a");
                    anchor.href = url;
                    anchor.download = result.filename;
                    anchor.click();
                    URL.revokeObjectURL(url);
                    setMessage(result.note);
                  })}>Export source</Button>
                </div>
                <ul className="mt-3 space-y-1 text-xs text-muted">
                  {detail.versions.map((version) => <li key={version.id}>Version {version.id} · {version.note || "snapshot"} · {version.created_at}</li>)}
                </ul>
              </Card>
            </div>
          ) : null}
          {tab === "Runner" ? (
            <Card className={width}>
              <div className="mb-3 flex flex-wrap gap-2">
                {[["max-w-sm", "Phone"], ["max-w-xl", "Tablet"], ["max-w-3xl", "Desktop"]].map(([value, label]) => (
                  <button key={value} type="button" className="min-h-11 rounded-md bg-surface px-3 text-sm" onClick={() => setWidth(value)}>{label}</button>
                ))}
              </div>
              <p className="text-sm text-muted">Quota {detail.quota.used}/{detail.quota.quota} · {detail.quota.label}. {detail.quota.reason}</p>
              <ul className="mt-3 space-y-2">
                {detail.messages.map((item) => <li key={item.id} className="rounded-md bg-surface px-3 py-2 text-sm"><span className="text-primary">{item.role}.</span> {item.body}</li>)}
              </ul>
              <Field label="Message"><textarea className={`${inputClass} mt-3 min-h-24 py-2`} value={prompt} onChange={(event) => setPrompt(event.target.value)} /></Field>
              <Field label="Model">
                <select className={inputClass} value={model} onChange={(event) => setModel(event.target.value)}>
                  {XAI_CHAT_MODELS.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </Field>
              <Button type="button" className="mt-3" onClick={() => {
                const eventKey = `chat${Date.now()}`;
                sendSaasChat({ data: { projectId: detail.project.id, prompt, model, eventKey } }).then(async (result) => {
                  setMessage(result.ok ? "Reply stored. Not a simulated stand-in." : result.error ?? "The call failed.");
                  setPrompt("");
                  await reload();
                });
              }}>Send</Button>
              <Button type="button" variant="ghost" className="ml-2" onClick={() => probeSaasIsolation({ data: detail.project.id }).then((result) => setMessage(result.detail))}>Check access</Button>
            </Card>
          ) : null}
          {tab === "Billing" ? (
            <Card className="space-y-3">
              <p className="text-sm text-muted">A plan describes a quota. Checkout for this product stays not connected. Test seats are not revenue.</p>
              <PlanForm projectId={detail.project.id} onDone={(text) => { setMessage(text); void reload(); }} />
              <ul className="space-y-2 text-sm">
                {detail.plans.map((plan) => (
                  <li key={plan.id} className="rounded-md bg-surface px-3 py-2">
                    {plan.name} · {plan.interval_key} · quota {plan.chat_quota} {plan.active ? "· active" : ""}
                    <p className="text-xs text-muted">{plan.price_note}</p>
                    <Button type="button" variant="ghost" className="mt-2" onClick={() => requestSaasCheckout({ data: { projectId: detail.project.id, planId: plan.id } }).then((result) => setMessage(result.ok ? result.detail : result.error))}>Request checkout</Button>
                  </li>
                ))}
              </ul>
              <SeatForm projectId={detail.project.id} onDone={(text) => { setMessage(text); void reload(); }} />
              <ul className="text-sm text-muted">{detail.seats.map((seat) => <li key={seat.id}>{seat.label} · {seat.status}. {seat.detail}</li>)}</ul>
            </Card>
          ) : null}
          {tab === "Launch" ? (
            <Card className="space-y-3">
              <Field label="Landing copy — not published"><textarea className={`${inputClass} min-h-20 py-2`} id="landing" defaultValue={detail.launch?.landing ?? ""} /></Field>
              <Button type="button" onClick={() => saveSaasLaunch({ data: { projectId: detail.project.id, landing: (document.getElementById("landing") as HTMLTextAreaElement | null)?.value ?? "", seoNote: "", campaign: "", checklist: "not integrated; unverified" } }).then((result) => setMessage(result.ok ? result.note : result.error))}>Save launch notes</Button>
              <div className="flex flex-wrap gap-2">
                {["vercel", "netlify", "github", "container"].map((target) => (
                  <Button key={target} type="button" variant="ghost" onClick={() => requestSaasDeploy({ data: { projectId: detail.project.id, target } }).then(async (result) => {
                    setMessage(result.ok ? result.detail : result.error);
                    if (result.ok) await reload();
                  })}>{target}</Button>
                ))}
              </div>
              <ul className="text-sm">{detail.deployments.map((item) => <li key={item.id}>{item.target} · {item.status}. {item.url ? item.url : "No URL."}</li>)}</ul>
              <DomainForm projectId={detail.project.id} onDone={(text) => { setMessage(text); void reload(); }} />
              <ul className="text-sm text-muted">{detail.domains.map((item) => <li key={item.id}>{item.hostname} · {item.status}. {item.detail}</li>)}</ul>
              <IntegrationForm projectId={detail.project.id} onDone={setMessage} />
              <Field label="Invite user id"><input className={inputClass} id="member" /></Field>
              <Button type="button" variant="ghost" onClick={() => inviteSaasMember({ data: { projectId: detail.project.id, memberId: (document.getElementById("member") as HTMLInputElement | null)?.value ?? "", role: "viewer" } }).then((result) => setMessage(result.ok ? "Invite stored." : result.error))}>Invite viewer</Button>
            </Card>
          ) : null}
          {tab === "Metrics" ? (
            <Card>
              <Button type="button" onClick={() => getSaasAnalytics({ data: detail.project.id }).then(setAnalytics)}>Load this window</Button>
              {analytics && analytics.ok ? (
                <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  <div><dt className="text-muted">Successful chats</dt><dd>{analytics.successfulChats}</dd></div>
                  <div><dt className="text-muted">Failed chats</dt><dd>{analytics.failedChats}</dd></div>
                  <div><dt className="text-muted">Tokens</dt><dd>{analytics.tokens.note}</dd></div>
                  <div><dt className="text-muted">Test seats</dt><dd>{analytics.testSeatsNotCharged} not charged</dd></div>
                  <div><dt className="text-muted">Revenue</dt><dd>None. {analytics.formula}</dd></div>
                </dl>
              ) : null}
              <p className="mt-3 text-sm text-muted">{detail.revenueNote}</p>
            </Card>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

function PlanForm({ projectId, onDone }: { projectId: number; onDone: (text: string) => void }) {
  const [planName, setPlanName] = useState("Starter");
  const [quota, setQuota] = useState("5");
  return (
    <div className="grid gap-2 md:grid-cols-3">
      <input className={inputClass} value={planName} onChange={(event) => setPlanName(event.target.value)} aria-label="Plan name" />
      <input className={inputClass} value={quota} onChange={(event) => setQuota(event.target.value)} aria-label="Chat quota" inputMode="numeric" />
      <Button type="button" onClick={() => saveSaasPlan({ data: { projectId, name: planName, interval: "month", priceCents: null, features: "Chat quota only.", chatQuota: Number(quota), active: true } }).then((result) => onDone(result.ok ? result.priceNote : result.error))}>Save plan</Button>
    </div>
  );
}

function SeatForm({ projectId, onDone }: { projectId: number; onDone: (text: string) => void }) {
  const [label, setLabel] = useState("Test seat");
  return (
    <div className="flex flex-wrap gap-2">
      <input className={inputClass} value={label} onChange={(event) => setLabel(event.target.value)} aria-label="Seat label" />
      <Button type="button" variant="ghost" onClick={() => addSaasSeat({ data: { projectId, label, planId: null } }).then((result) => onDone(result.ok ? result.detail : result.error))}>Add test seat</Button>
    </div>
  );
}

function DomainForm({ projectId, onDone }: { projectId: number; onDone: (text: string) => void }) {
  const [host, setHost] = useState("");
  return (
    <div className="flex flex-wrap gap-2">
      <input className={inputClass} placeholder="app.example.com" value={host} onChange={(event) => setHost(event.target.value)} aria-label="Hostname" />
      <Button type="button" variant="ghost" onClick={() => saveSaasDomain({ data: { projectId, hostname: host } }).then((result) => onDone(result.ok ? result.detail : result.error))}>Store hostname</Button>
    </div>
  );
}

function IntegrationForm({ projectId, onDone }: { projectId: number; onDone: (text: string) => void }) {
  const [url, setUrl] = useState("https://example.com");
  return (
    <div className="flex flex-wrap gap-2">
      <input className={inputClass} value={url} onChange={(event) => setUrl(event.target.value)} aria-label="Integration URL" />
      <Button type="button" variant="ghost" onClick={() => testSaasIntegration({ data: { projectId, name: "probe", url } }).then((result) => onDone(result.detail ?? result.error ?? "No response."))}>Test GET</Button>
    </div>
  );
}
