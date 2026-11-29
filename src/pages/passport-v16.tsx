import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Shell } from "@/components/shell";
import { Badge, Button, Card, Field, PageHeader, Skeleton, inputClass } from "@/components/ui";
import {
  askCoach,
  getPassportDesk,
  getSkillPaper,
  saveCareerProfile,
  savePortfolioEntry,
  submitSkillCheck,
} from "@/lib/academy/fns";
import { SocialPanel } from "@/pages/v11";

type Desk = Awaited<ReturnType<typeof getPassportDesk>>;
type Tab = "overview" | "skills" | "learning" | "projects" | "credentials" | "activity" | "career" | "privacy";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "skills", label: "Skills" },
  { id: "learning", label: "Learning" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Credentials" },
  { id: "activity", label: "Activity" },
  { id: "career", label: "Career" },
  { id: "privacy", label: "Privacy" },
];

export function PassportPage() {
  const [data, setData] = useState<Desk | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("overview");
  function reload() {
    return getPassportDesk().then((desk) => {
      setData(desk);
      return desk;
    });
  }
  useEffect(() => {
    reload().catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load the passport."));
  }, []);
  return (
    <Shell>
      <PageHeader
        kicker="Skill passport"
        title={data && data.ok ? data.name || "Profile" : "Profile"}
        lede="Levels come from enrollments, exams, practicals, and certificates stored for you. A course completion is Foundation, not Professional."
      />
      {error ? <p className="mb-4 text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data && !data.ok ? <p className="text-sm text-danger">{data.error}</p> : null}
      {data && data.ok ? (
        <>
          <div className="mb-4 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Passport">
            {TABS.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} className={`inline-flex min-h-11 shrink-0 items-center rounded-lg px-3 text-sm ${tab === item.id ? "bg-primary text-primary-fg" : "glass"}`} onClick={() => setTab(item.id)}>{item.label}</button>
            ))}
          </div>
          {tab === "overview" ? <Overview desk={data} /> : null}
          {tab === "skills" ? <Skills desk={data} /> : null}
          {tab === "learning" ? <Learning desk={data} onDone={() => reload()} /> : null}
          {tab === "projects" ? <Projects desk={data} onDone={() => reload()} /> : null}
          {tab === "credentials" ? <Credentials desk={data} /> : null}
          {tab === "activity" ? <Activity desk={data} /> : null}
          {tab === "career" ? <Career desk={data} onDone={() => reload()} /> : null}
          {tab === "privacy" ? <Privacy /> : null}
        </>
      ) : null}
    </Shell>
  );
}

function Overview({ desk }: { desk: Extract<Desk, { ok: true }> }) {
  const open = desk.skills.filter((skill) => skill.level === 0).length;
  return (
    <div className="space-y-4">
      <Card glow>
        <p className="text-sm text-muted">{desk.headline || "No headline yet."}</p>
        <p className="mt-2 text-sm">{desk.plan} plan · {desk.xp} XP · {desk.streak} day visit streak</p>
        <p className="mt-2 text-sm text-muted">{desk.bio || "No bio yet. Edit it under Privacy or Settings."}</p>
        <p className="mt-3 text-sm">{open} skills have no evidence. Empty is shown as Not assessed.</p>
      </Card>
      <Card>
        <p className="text-xs tracking-widest text-accent uppercase">Next action</p>
        {desk.continueLesson ? (
          <>
            <h2 className="mt-2 text-xl">{desk.continueLesson.lesson_title}</h2>
            <p className="mt-1 text-sm text-muted">{desk.continueLesson.course_title}. This lesson is enrolled and not marked complete.</p>
            <Link to="/lessons/$courseSlug/$lessonSlug" params={{ courseSlug: desk.continueLesson.course_slug, lessonSlug: desk.continueLesson.lesson_slug }} className="btn-neon mt-3 inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm text-primary-fg">Resume lesson</Link>
          </>
        ) : desk.next.course ? (
          <>
            <h2 className="mt-2 text-xl">{desk.next.course.title}</h2>
            <p className="mt-1 text-sm text-muted">{desk.next.course.why}</p>
            <Link to="/courses/$slug" params={{ slug: desk.next.course.slug }} className="mt-3 inline-flex min-h-11 items-center text-sm text-primary">Open course</Link>
          </>
        ) : <p className="mt-2 text-sm text-muted">No further published course is open on this plan.</p>}
        {desk.next.exam ? <p className="mt-3 text-sm">Exam: {desk.next.exam.title}. {desk.next.exam.why}</p> : null}
        {desk.next.skill ? <p className="mt-2 text-sm">Skill: {desk.next.skill.name}. {desk.next.skill.why}</p> : null}
      </Card>
      <Tutor />
      <div className="grid gap-2 sm:grid-cols-2">
        <Link to="/academy/saas-factory" className="glass rounded-lg px-4 py-3 text-sm">SaaS Factory</Link>
        <Link to="/academy/ai-agents" className="glass rounded-lg px-4 py-3 text-sm">Agent builder</Link>
        <Link to="/academy/custom-models" className="glass rounded-lg px-4 py-3 text-sm">Custom models</Link>
        <Link to="/sandbox" className="glass rounded-lg px-4 py-3 text-sm">Playground and lab</Link>
      </div>
    </div>
  );
}

function Skills({ desk }: { desk: Extract<Desk, { ok: true }> }) {
  return (
    <div className="space-y-3">
      {desk.skills.map((skill) => (
        <Card key={skill.id}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg">{skill.name}</h2>
            <Badge tone={skill.level >= 3 ? "ok" : "warn"}>{skill.levelLabel}</Badge>
          </div>
          <p className="mt-1 text-xs tracking-widest text-muted uppercase">{skill.category}</p>
          <p className="mt-2 text-sm text-muted">{skill.description}</p>
          <p className="mt-2 text-sm">Evidence items: {skill.evidenceCount}. Confidence: {skill.confidence}. Course completion alone cannot reach Professional.</p>
          <p className="mt-1 text-xs text-faint">
            Learned {skill.stages.learned ? "yes" : "no"} · Practiced {skill.stages.practiced ? "yes" : "no"} · Assessed {skill.stages.assessed ? "yes" : "no"} · Demonstrated {skill.stages.demonstrated ? "yes" : "no"} · Verified {skill.stages.verified ? "yes" : "no"}
          </p>
          <p className="mt-2 text-sm">{skill.next}</p>
        </Card>
      ))}
    </div>
  );
}

function Learning({ desk, onDone }: { desk: Extract<Desk, { ok: true }>; onDone: () => Promise<unknown> }) {
  const [key, setKey] = useState(desk.checks[0]?.key ?? "fundamentals");
  const [paper, setPaper] = useState<Awaited<ReturnType<typeof getSkillPaper>>>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<string | null>(null);
  useEffect(() => {
    setAnswers([]);
    setResult(null);
    getSkillPaper({ data: key }).then(setPaper).catch(() => setPaper(null));
  }, [key]);
  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-lg">Skill check</h2>
        <p className="mt-1 text-sm text-muted">Scored on the server after you submit. Passing marks the skill assessed. It does not issue a certificate or a professional level.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {desk.checks.map((item) => (
            <Button key={item.key} variant={key === item.key ? "primary" : "ghost"} onClick={() => setKey(item.key)}>{item.title}</Button>
          ))}
        </div>
        {paper ? (
          <form className="mt-4 space-y-4" onSubmit={(event) => {
            event.preventDefault();
            if (answers.length !== paper.questions.length || answers.some((value) => value === undefined)) {
              setResult("Answer every question.");
              return;
            }
            submitSkillCheck({ data: { key, answers } }).then((scored) => {
              if (!scored.ok) { setResult(scored.error); return; }
              const lines = scored.detail.map((item, index) => `${index + 1}. ${item.right ? "Correct" : "Incorrect"}. ${item.explanation}`);
              setResult(`${scored.note} Score ${scored.score}. ${scored.correct}/${scored.total}.\n${lines.join("\n")}`);
              return onDone();
            }).catch((reason: unknown) => setResult(reason instanceof Error ? reason.message : "Could not score."));
          }}>
            {paper.questions.map((question, index) => (
              <fieldset key={question.prompt} className="space-y-2">
                <legend className="text-sm">{index + 1}. {question.prompt}</legend>
                {question.choices.map((choice, choiceIndex) => (
                  <label key={choice} className="flex min-h-11 items-start gap-2 text-sm">
                    <input type="radio" name={`q-${index}`} className="mt-1" checked={answers[index] === choiceIndex} onChange={() => setAnswers((current) => {
                      const next = [...current];
                      next[index] = choiceIndex;
                      return next;
                    })} />
                    <span>{choice}</span>
                  </label>
                ))}
              </fieldset>
            ))}
            <Button type="submit">Submit check</Button>
          </form>
        ) : <Skeleton />}
        {result ? <p className="mt-3 whitespace-pre-wrap text-sm">{result}</p> : null}
      </Card>
      <Card>
        <h2 className="text-lg">Recent checks</h2>
        {desk.attempts.length === 0 ? <p className="mt-2 text-sm text-muted">No check is stored yet.</p> : (
          <ul className="mt-2 space-y-1 text-sm">{desk.attempts.map((item) => <li key={`${item.assessment_key}-${item.created_at}`}>{item.assessment_key} · {item.score} · {item.passed ? "passed" : "not passed"}</li>)}</ul>
        )}
      </Card>
    </div>
  );
}

function Projects({ desk, onDone }: { desk: Extract<Desk, { ok: true }>; onDone: () => Promise<unknown> }) {
  const [message, setMessage] = useState<string | null>(null);
  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-lg">Factory projects</h2>
        <p className="mt-1 text-sm text-muted">Titles only. Source files stay in the factory and are not copied onto a public page.</p>
        {desk.projects.length === 0 ? <p className="mt-2 text-sm text-muted">No factory project yet.</p> : (
          <ul className="mt-2 space-y-2 text-sm">
            {desk.projects.map((project) => (
              <li key={project.id} className="flex flex-wrap items-center justify-between gap-2">
                <span>{project.name} · {project.template_key} · {project.status}</span>
                <Button variant="ghost" onClick={() => savePortfolioEntry({ data: {
                  title: project.name,
                  summary: "Linked from the SaaS Factory. Not a deployment.",
                  category: "saas",
                  requested: "in_progress",
                  visibility: "private",
                  sourceKind: "saas",
                  sourceRef: String(project.id),
                  license: "",
                } }).then((result) => {
                  setMessage(result.ok ? "Added as a private portfolio entry." : result.error);
                  return onDone();
                })}>Add private entry</Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
      <Card>
        <h2 className="text-lg">Portfolio</h2>
        <p className="mt-1 text-sm text-muted">Private until you confirm a public listing. Verified is refused unless a passed practical is the source.</p>
        <form className="mt-3 grid gap-3" onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          savePortfolioEntry({ data: {
            title: String(data.get("title") ?? ""),
            summary: String(data.get("summary") ?? ""),
            category: String(data.get("category") ?? ""),
            requested: String(data.get("requested") ?? "idea"),
            visibility: data.get("confirmPublic") === "on" ? "public" : "private",
            confirmPublic: data.get("confirmPublic") === "on",
            sourceKind: "independent",
            license: String(data.get("license") ?? ""),
          } }).then((result) => {
            setMessage(result.ok ? `Saved ${result.status}, ${result.visibility}.` : result.error);
            if (result.ok) form.reset();
            return onDone();
          }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not save."));
        }}>
          <Field label="Title"><input name="title" className={inputClass} required /></Field>
          <Field label="What it demonstrates"><textarea name="summary" className={inputClass} /></Field>
          <Field label="Category"><input name="category" className={inputClass} placeholder="agent, saas, course practical" /></Field>
          <Field label="Status">
            <select name="requested" className={inputClass} defaultValue="idea">
              <option value="idea">Idea</option>
              <option value="in_progress">In progress</option>
              <option value="completed">Completed</option>
            </select>
          </Field>
          <Field label="License, optional"><input name="license" className={inputClass} /></Field>
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="confirmPublic" /> I confirm this text is safe to show publicly. No keys or private source.</label>
          <Button type="submit">Save entry</Button>
        </form>
        {message ? <p className="mt-2 text-sm">{message}</p> : null}
        <ul className="mt-4 space-y-2 text-sm">
          {desk.portfolio.length === 0 ? <li className="text-muted">No portfolio entry yet.</li> : desk.portfolio.map((item) => (
            <li key={item.id} className="rounded-md bg-surface px-3 py-2">{item.title} · {item.status} · {item.visibility}{item.source_kind !== "independent" ? ` · ${item.source_kind}` : ""}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Credentials({ desk }: { desk: Extract<Desk, { ok: true }> }) {
  return (
    <Card>
      <h2 className="text-lg">Academy credentials</h2>
      <p className="mt-1 text-sm text-muted">Issued by this academy after its own checks. Not a degree, license, or blockchain credential.</p>
      <ul className="mt-3 space-y-2 text-sm">
        {desk.certificates.length === 0 ? <li className="text-muted">No certificate row yet. Eligibility stays on the certificate page.</li> : desk.certificates.map((item) => (
          <li key={item.number}><Link to="/verify/$number" params={{ number: item.number }} className="text-primary">{item.title}</Link> · {item.status} · {item.number}</li>
        ))}
      </ul>
      <Link to="/certificates" className="mt-3 inline-flex min-h-11 items-center text-sm text-primary">Review eligibility</Link>
    </Card>
  );
}

function Activity({ desk }: { desk: Extract<Desk, { ok: true }> }) {
  return (
    <Card>
      <h2 className="text-lg">Activity</h2>
      {desk.activity.length === 0 ? <p className="mt-2 text-sm text-muted">No activity event is stored.</p> : (
        <ul className="mt-2 space-y-1 text-sm">{desk.activity.map((item) => <li key={`${item.created_at}-${item.title}`}>{item.title} · {item.activity}</li>)}</ul>
      )}
    </Card>
  );
}

function Career({ desk, onDone }: { desk: Extract<Desk, { ok: true }>; onDone: () => Promise<unknown> }) {
  const [message, setMessage] = useState<string | null>(null);
  const career = desk.career;
  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-lg">Career profile</h2>
        <p className="mt-1 text-sm text-muted">A roadmap uses courses that exist. The readiness percent is the formula below. It does not predict employment.</p>
        <form className="mt-3 grid gap-3" onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          saveCareerProfile({ data: {
            objective: String(form.get("objective") ?? ""),
            industry: String(form.get("industry") ?? ""),
            roleKey: String(form.get("roleKey") ?? ""),
            experience: String(form.get("experience") ?? ""),
            interests: String(form.get("interests") ?? ""),
            workType: String(form.get("workType") ?? ""),
          } }).then((result) => {
            setMessage(result.ok ? "Saved. The roadmap reads this role back." : result.error);
            return onDone();
          }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not save."));
        }}>
          <Field label="Role">
            <select name="roleKey" className={inputClass} defaultValue={career?.role_key ?? ""}>
              <option value="">No role yet</option>
              {desk.tracks.map((track) => <option key={track} value={track}>{track}</option>)}
            </select>
          </Field>
          <Field label="Objective"><input name="objective" className={inputClass} defaultValue={career?.objective ?? ""} /></Field>
          <Field label="Industry"><input name="industry" className={inputClass} defaultValue={career?.industry ?? ""} /></Field>
          <Field label="Experience you will stand behind"><textarea name="experience" className={inputClass} defaultValue={career?.experience ?? ""} /></Field>
          <Field label="Interests"><input name="interests" className={inputClass} defaultValue={career?.interests ?? ""} /></Field>
          <Field label="Work type"><input name="workType" className={inputClass} defaultValue={career?.work_type ?? ""} placeholder="study, freelance, employed" /></Field>
          <Button type="submit">Save career profile</Button>
        </form>
        {message ? <p className="mt-2 text-sm">{message}</p> : null}
      </Card>
      <Card>
        {desk.roadmap.ok ? (
          <>
            <h2 className="text-lg">{desk.roadmap.title}</h2>
            <p className="mt-2 font-display text-3xl tabular-nums">{desk.roadmap.percent}</p>
            <p className="text-sm text-muted">{desk.roadmap.met} of {desk.roadmap.total} shares. {desk.roadmap.workload}</p>
            <p className="mt-2 text-sm">{desk.roadmap.formula}</p>
            <ul className="mt-3 space-y-1 text-sm">{desk.roadmap.shares.map((item) => <li key={item.label}>{item.met ? "Met" : "Missing"} · {item.label}</li>)}</ul>
          </>
        ) : <p className="text-sm text-muted">{desk.roadmap.error}</p>}
      </Card>
    </div>
  );
}

function Privacy() {
  return (
    <div className="space-y-4">
      <Card>
        <p className="text-sm">Portfolio entries stay private unless you check the public confirmation. A public profile still hides private entries. Settings stores the display name and the plan.</p>
        <Link to="/settings" className="mt-3 inline-flex min-h-11 items-center text-sm text-primary">Open settings and connections</Link>
      </Card>
      <SocialPanel />
    </div>
  );
}

function Tutor() {
  const [mode, setMode] = useState("learn");
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  return (
    <Card tone="violet">
      <p className="text-xs tracking-widest text-accent uppercase">Tutor</p>
      <p className="mt-1 text-sm text-muted">Nothing is sent until you press Ask. The reply is the provider text, or the error if the provider is not configured. Hints on a practical do not include the answer.</p>
      <div className="mt-3 grid gap-3">
        <Field label="Mode">
          <select className={inputClass} value={mode} onChange={(event) => setMode(event.target.value)}>
            {["learn", "explain", "practice", "debug", "build", "challenge", "career"].map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </Field>
        <Field label="Question"><textarea className={inputClass} value={question} onChange={(event) => setQuestion(event.target.value)} /></Field>
        <Button disabled={pending || question.trim().length < 3} onClick={() => {
          setPending(true);
          askCoach({ data: { mode, question } }).then((result) => {
            setReply(result.ok ? result.text : result.error);
          }).catch((reason: unknown) => setReply(reason instanceof Error ? reason.message : "Could not ask.")).finally(() => setPending(false));
        }}>{pending ? "Waiting" : "Ask"}</Button>
        {reply ? <p className="whitespace-pre-wrap text-sm">{reply}</p> : null}
      </div>
    </Card>
  );
}
