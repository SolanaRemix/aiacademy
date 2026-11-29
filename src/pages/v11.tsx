import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { SignedIn } from "@/lib/auth/gates";
import { StudioWorkspace } from "@/pages/studio-workspace";
import { Shell } from "@/components/shell";
import { Badge, Button, Card, Field, PageHeader, Skeleton, inputClass } from "@/components/ui";
import {
  blockAuthor,
  commentActivity,
  copySnippet,
  decideBattle,
  getActivity,
  getBattle,
  getGamificationAdmin,
  getLeaderboard,
  getMySocial,
  getPublicProfile,
  getPublicPortfolio,
  getSandbox,
  grantXp,
  haltSandbox,
  hideActivityEvent,
  openSnippet,
  reactActivity,
  removeSnippet,
  reportActivityEvent,
  reportStudent,
  runPlayground,
  runSandbox,
  saveCodeSnippet,
  saveSocialProfile,
  saveXpPolicy,
  sendBattle,
} from "@/lib/academy/fns";

function Avatar({ name, url }: { name: string; url?: string }) {
  if (url) return <img src={url} alt="" className="size-12 rounded-full object-cover" />;
  const letters = name.trim().slice(0, 2).toUpperCase() || "ST";
  return <span className="inline-flex size-12 items-center justify-center rounded-full bg-surface-2 font-display text-sm">{letters}</span>;
}

export function SocialPanel() {
  type Social = Awaited<ReturnType<typeof getMySocial>>;
  const [form, setForm] = useState<Social | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => { getMySocial().then(setForm).catch(() => setForm(null)); }, []);
  if (!form) return <Skeleton />;
  function set<K extends keyof Social>(key: K, value: Social[K]) {
    setForm((current) => (current ? { ...current, [key]: value } : current));
  }
  return (
    <Card>
      <h2 className="text-lg">Public identity</h2>
      <p className="mt-1 text-sm text-muted">Username {form.username}. Learning streak {form.learningStreak} days (longest {form.longestStreak}). Visit streak {form.visitStreak} is separate and does not rank.</p>
      <div className="mt-3 grid gap-3">
        <Field label="Display name"><input className={inputClass} value={form.displayName} onChange={(event) => set("displayName", event.target.value)} /></Field>
        <Field label="Username"><input className={inputClass} value={form.username} onChange={(event) => set("username", event.target.value.toLowerCase())} /></Field>
        <Field label="Bio"><textarea className={inputClass} value={form.bio} onChange={(event) => set("bio", event.target.value)} /></Field>
        <Field label="Country, optional"><input className={inputClass} value={form.country} onChange={(event) => set("country", event.target.value)} /></Field>
        <Field label="AI specialization"><input className={inputClass} value={form.specialization} onChange={(event) => set("specialization", event.target.value)} /></Field>
        <Field label="Avatar URL (https only)"><input className={inputClass} value={form.avatarUrl} onChange={(event) => set("avatarUrl", event.target.value)} placeholder="Leave blank for initials" /></Field>
        <Field label="Visibility">
          <select className={inputClass} value={form.visibility} onChange={(event) => set("visibility", event.target.value)}>
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>
        </Field>
        {([
          ["showBadges", "Show badges"],
          ["showCertificates", "Show certificates"],
          ["showProjects", "Show published projects"],
          ["showActivity", "Show learning activity"],
          ["showLeaderboard", "Appear on leaderboards"],
        ] as const).map(([key, label]) => (
          <label key={key} className="flex min-h-11 items-center gap-2 text-sm">
            <input type="checkbox" checked={Boolean(form[key])} onChange={(event) => set(key, event.target.checked)} />
            {label}
          </label>
        ))}
        <Button onClick={() => saveSocialProfile({ data: {
          displayName: form.displayName,
          bio: form.bio,
          username: form.username,
          country: form.country,
          specialization: form.specialization,
          avatarUrl: form.avatarUrl,
          visibility: form.visibility,
          showBadges: form.showBadges,
          showCertificates: form.showCertificates,
          showProjects: form.showProjects,
          showActivity: form.showActivity,
          showLeaderboard: form.showLeaderboard,
        } }).then((result) => {
          if (!result.ok) { setMessage(result.error); return; }
          setForm(result.profile);
          setMessage("Saved. The public page reads this record back.");
        }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not save."))}>Save public profile</Button>
        {form.visibility === "public" ? <Link to="/profile/$username" params={{ username: form.username }} className="text-sm text-primary">Open /profile/{form.username}</Link> : <p className="text-sm text-muted">Private profiles do not publish activity or rankings.</p>}
        {message ? <p className="text-sm">{message}</p> : null}
        <h3 className="text-base">XP ledger</h3>
        <ul className="space-y-1 text-sm">{form.history.length === 0 ? <li className="text-muted">No ledger rows yet. Older XP remains in the balance but is not rewritten.</li> : form.history.map((row) => <li key={row.id} className="flex justify-between gap-3"><span>{row.title}</span><span className="tabular-nums text-muted">{row.xp} · {row.activity}</span></li>)}</ul>
        <h3 className="text-base">Qualifying days · {form.timezone}</h3>
        <ul className="flex flex-wrap gap-2 text-xs">{form.calendar.length === 0 ? <li className="text-muted">No qualifying day yet.</li> : form.calendar.map((day) => <li key={day.day} className="rounded-sm bg-surface-2 px-2 py-1 tabular-nums">{day.day} · {day.xp}</li>)}</ul>
      </div>
    </Card>
  );
}

export function PublicProfilePage({ username }: { username: string }) {
  const [data, setData] = useState<Awaited<ReturnType<typeof getPublicProfile>> | null>(null);
  const [portfolio, setPortfolio] = useState<Awaited<ReturnType<typeof getPublicPortfolio>>>([]);
  const [note, setNote] = useState<string | null>(null);
  useEffect(() => {
    getPublicProfile({ data: username }).then(setData).catch(() => setData({ found: false }));
    getPublicPortfolio({ data: username }).then(setPortfolio).catch(() => setPortfolio([]));
  }, [username]);
  return (
    <Shell>
      <PageHeader kicker="Student" title={username} lede="Certificates on this page are academy records, not degrees or licenses." />
      {!data ? <Skeleton /> : null}
      {data && !data.found ? <Card><p>No public profile uses that username.</p></Card> : null}
      {data && data.found && data.kind === "blocked" ? <Card><p>This profile is hidden because one of you blocked the other.</p></Card> : null}
      {data && data.found && data.kind === "private" ? <Card><p>{data.displayName} keeps this profile private.</p></Card> : null}
      {data && data.found && data.kind === "full" ? (
        <div className="space-y-4">
          <Card glow>
            <div className="flex items-center gap-3">
              <Avatar name={data.displayName} url={data.avatarUrl} />
              <div>
                <h2 className="text-2xl">{data.displayName}</h2>
                <p className="text-sm text-muted">@{data.username}{data.country ? ` · ${data.country}` : ""}{data.specialization ? ` · ${data.specialization}` : ""}</p>
              </div>
            </div>
            <p className="mt-3 text-sm">{data.headline || data.bio || "No bio yet."}</p>
            <p className="mt-2 text-sm tabular-nums">{data.levelTitle} · {data.xp} lifetime XP · {data.learningStreak}-day learning streak · longest {data.longestStreak}</p>
            <p className="mt-1 text-sm text-muted">{data.coursesCompleted} courses fully checked. Joined {data.joined ? data.joined.slice(0, 10) : "—"}. Times are {data.timezone}.</p>
          </Card>
          <Card>
            <h2 className="text-lg">Achievements</h2>
            <div className="mt-2 flex flex-wrap gap-2">{data.badges.length === 0 ? <p className="text-sm text-muted">Hidden or none yet.</p> : data.badges.map((badge) => <Badge key={badge.achievement_key} tone="ok">{badge.title}</Badge>)}</div>
          </Card>
          <Card>
            <h2 className="text-lg">Certificates</h2>
            <ul className="mt-2 space-y-1 text-sm">{data.certificates.length === 0 ? <li className="text-muted">None issued, or hidden.</li> : data.certificates.map((item) => <li key={item.number}><Link to="/verify/$number" params={{ number: item.number }} className="text-primary">{item.title} · {item.number}</Link></li>)}</ul>
          </Card>
          <Card>
            <h2 className="text-lg">Learning history</h2>
            <ul className="mt-2 space-y-1 text-sm">{data.history.map((item, index) => <li key={`${item.created_at}-${index}`}>{item.title} · {item.activity}</li>)}</ul>
          </Card>
          <Card>
            <h2 className="text-lg">Projects</h2>
            <ul className="mt-2 space-y-1 text-sm">{data.projects.length === 0 ? <li className="text-muted">No published practicals.</li> : data.projects.map((item) => <li key={item.id}>{item.challenge_slug}</li>)}</ul>
          </Card>
          <Card>
            <h2 className="text-lg">Public portfolio</h2>
            <ul className="mt-2 space-y-2 text-sm">{portfolio.length === 0 ? <li className="text-muted">No public portfolio entry. Private work stays off this page.</li> : portfolio.map((item) => <li key={item.title}>{item.title} · {item.status}{item.license ? ` · ${item.license}` : ""}<span className="mt-1 block text-muted">{item.summary}</span></li>)}</ul>
          </Card>
          <Card>
            <h2 className="text-lg">Activity</h2>
            <ul className="mt-2 space-y-1 text-sm">{data.activity.length === 0 ? <li className="text-muted">No public activity.</li> : data.activity.map((item) => <li key={item.id}>{item.title}</li>)}</ul>
            <SignedIn>
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                <button type="button" className="text-muted" onClick={() => blockAuthor({ data: data.userId }).then(() => setNote("Blocked."))}>Block</button>
                <button type="button" className="text-muted" onClick={() => reportStudent({ data: { username: data.username, reason: "Needs moderator review" } }).then(() => setNote("Report stored."))}>Report</button>
              </div>
            </SignedIn>
            {note ? <p className="mt-2 text-sm text-muted">{note}</p> : null}
          </Card>
        </div>
      ) : null}
    </Shell>
  );
}

export function LeaderboardPage() {
  const [period, setPeriod] = useState<"day" | "week" | "month" | "all">("week");
  const [school, setSchool] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<Awaited<ReturnType<typeof getLeaderboard>> | null>(null);
  useEffect(() => {
    getLeaderboard({ data: { period, school, page, query } }).then(setData).catch(() => setData(null));
  }, [period, school, page, query]);
  return (
    <Shell>
      <PageHeader kicker="Rankings" title="Leaderboard" lede="Ranks come from stored XP. Nothing on this page is simulated movement." />
      <div className="mb-4 flex flex-wrap gap-2">
        {(["day", "week", "month", "all"] as const).map((item) => (
          <Button key={item} variant={period === item ? "primary" : "ghost"} onClick={() => { setPeriod(item); setPage(1); }}>{item}</Button>
        ))}
      </div>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <Field label="School">
          <select className={inputClass} value={school} onChange={(event) => { setSchool(event.target.value); setPage(1); }}>
            <option value="">Global</option>
            {data?.schools.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
          </select>
        </Field>
        <Field label="Search this board"><input className={inputClass} value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Name or username" /></Field>
      </div>
      {!data ? <Skeleton /> : (
        <>
          <p className="mb-2 text-sm text-muted">{data.label}. {data.note}</p>
          <p className="mb-4 text-sm text-muted">{data.liveNote} {data.movementNote}</p>
          {data.me ? <p className="mb-4 text-sm">Your rank on this board: {data.me.rank} · {data.me.xp} XP</p> : <p className="mb-4 text-sm text-muted">You are not on this board. Private profiles and zero XP in the window stay off it.</p>}
          {page === 1 && !query ? (
            <div className="mb-4 grid gap-3 sm:grid-cols-3">
              {data.podium.map((row) => (
                <Card key={row.username} glow={row.rank === 1}>
                  <p className="text-xs tracking-widest text-accent uppercase">{row.rank === 1 ? "First" : row.rank === 2 ? "Second" : "Third"}</p>
                  <p className="mt-1 font-display text-xl">{row.displayName}</p>
                  <p className="text-sm text-muted">@{row.username} · {row.xp} XP</p>
                  <Link to="/profile/$username" params={{ username: row.username }} className="mt-2 inline-flex text-sm text-primary">Profile</Link>
                </Card>
              ))}
            </div>
          ) : null}
          <ol className="space-y-2">
            {data.rows.map((row) => (
              <li key={row.username}>
                <Card>
                  <div className="flex items-center gap-3">
                    <span className="w-8 font-display text-lg tabular-nums">{row.rank}</span>
                    <Avatar name={row.displayName} url={row.avatarUrl} />
                    <div className="min-w-0 flex-1">
                      <Link to="/profile/$username" params={{ username: row.username }} className="font-medium">{row.displayName}</Link>
                      <p className="text-xs text-muted">@{row.username} · streak {row.streak} · {row.courses} courses · {row.badges} badges</p>
                    </div>
                    <span className="tabular-nums">{row.xp}</span>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex gap-2">
            <Button variant="ghost" disabled={page <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>Previous</Button>
            <Button variant="ghost" disabled={page * data.pageSize >= data.total} onClick={() => setPage((value) => value + 1)}>Next</Button>
          </div>
        </>
      )}
    </Shell>
  );
}

export function SandboxPage() {
  return <Gate><StudioWorkspace /></Gate>;
}


export function BattlePage() {
  return <Gate><Battle /></Gate>;
}

function Battle() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getBattle>> | null>(null);
  const [prompt, setPrompt] = useState("");
  const [note, setNote] = useState<string | null>(null);
  function reload() { return getBattle().then(setData); }
  useEffect(() => { reload().catch(() => setData(null)); }, []);
  const challenge = data?.challenges[0];
  return (
    <Shell>
      <PageHeader kicker="Arena" title="Prompt battle" lede="Everyone sees the same brief. Structural checks are not a grade. XP is awarded only after an instructor approves." />
      {!data || !challenge ? <Skeleton /> : (
        <div className="space-y-4">
          <Card glow>
            <h2 className="text-xl">{challenge.title}</h2>
            <p className="mt-2 text-sm">{challenge.brief}</p>
            <p className="mt-2 text-sm text-muted">Rubric {data.rubricVersion}. Checks: length, role, output, and an admitted limit. Approval XP is {data.xpOnApproval}, taken from policy at award time. {data.note}</p>
            <textarea className={`${inputClass} mt-3 min-h-36`} value={prompt} onChange={(event) => setPrompt(event.target.value)} />
            <Button className="mt-3" onClick={() => sendBattle({ data: { key: challenge.key, prompt } }).then((result) => { setNote(result.ok ? `${result.status}: ${result.points}/${result.max}. ${result.feedback}` : result.error); return reload(); })}>Submit for review</Button>
            {note ? <p className="mt-3 text-sm">{note}</p> : null}
          </Card>
          <Card>
            <h2 className="text-lg">Your submissions</h2>
            <ul className="mt-2 space-y-2 text-sm">{data.mine.length === 0 ? <li className="text-muted">None yet.</li> : data.mine.map((item) => <li key={item.id}>{item.status} · structural {item.points}/{item.max_points} · {item.feedback}</li>)}</ul>
          </Card>
        </div>
      )}
    </Shell>
  );
}

export function ActivityFeed() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<Awaited<ReturnType<typeof getActivity>> | null>(null);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  function reload(next = page) { return getActivity({ data: next }).then(setData); }
  useEffect(() => { reload(page).catch(() => setData(null)); }, [page]);
  return (
    <section className="mt-8">
      <h2 className="text-xl">Learning activity</h2>
      <p className="mt-1 text-sm text-muted">Only public profiles that allow activity appear. Private assignments are not posted.</p>
      {!data ? <Skeleton /> : (
        <ul className="mt-3 space-y-3">
          {data.events.length === 0 ? <li className="text-sm text-muted">No public events yet.</li> : data.events.map((event) => (
            <li key={event.id}>
              <Card>
                <div className="flex items-center gap-2">
                  <Avatar name={event.displayName} url={event.avatarUrl} />
                  <div>
                    <Link to="/profile/$username" params={{ username: event.username }} className="font-medium">{event.displayName}</Link>
                    <p className="text-xs text-muted">{event.activity} · {event.createdAt.slice(0, 16).replace("T", " ")} UTC</p>
                  </div>
                </div>
                <p className="mt-2 text-sm">{event.title}</p>
                {event.description ? <p className="mt-1 text-sm text-muted">{event.description}</p> : null}
                <SignedIn>
                  <div className="mt-3 flex flex-wrap gap-3 text-sm">
                    <button type="button" className="text-primary" onClick={() => reactActivity({ data: { id: event.id, kind: "like" } }).then(() => reload())}>Like {event.likes}</button>
                    <button type="button" className="text-primary" onClick={() => reactActivity({ data: { id: event.id, kind: "congratulate" } }).then(() => reload())}>Congratulate {event.congratulations}</button>
                    <button type="button" className="text-muted" onClick={() => reportActivityEvent({ data: { id: event.id, reason: "Needs moderator review" } })}>Report</button>
                    <button type="button" className="text-muted" onClick={() => navigator.clipboard.writeText(`${window.location.origin}/profile/${event.username}`)}>Copy profile link</button>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <input className={inputClass} value={drafts[event.id] ?? ""} onChange={(change) => setDrafts({ ...drafts, [event.id]: change.target.value })} placeholder="Comment" />
                    <Button variant="ghost" onClick={() => commentActivity({ data: { id: event.id, body: drafts[event.id] ?? "" } }).then(() => { setDrafts({ ...drafts, [event.id]: "" }); return reload(); })}>Send</Button>
                  </div>
                </SignedIn>
                <ul className="mt-2 space-y-1 text-sm">{event.comments.map((comment) => <li key={comment.id}><span className="text-muted">{comment.author}: </span>{comment.body}</li>)}</ul>
              </Card>
            </li>
          ))}
        </ul>
      )}
      {data && data.total > page * 15 ? <Button className="mt-3" variant="ghost" onClick={() => setPage((value) => value + 1)}>More</Button> : null}
    </section>
  );
}

export function AdminXpPage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getGamificationAdmin>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activity, setActivity] = useState("knowledge_check");
  const [xp, setXp] = useState("30");
  const [target, setTarget] = useState("");
  const [amount, setAmount] = useState("10");
  const [reason, setReason] = useState("");
  const [note, setNote] = useState<string | null>(null);
  function reload() { return getGamificationAdmin().then(setData); }
  useEffect(() => { reload().catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Not allowed.")); }, []);
  return (
    <>
      <PageHeader title="XP and moderation" lede="Policy changes affect future awards only. Past ledger rows stay as written." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data ? (
        <div className="space-y-4">
          <Card>
            <p className="text-sm text-muted">Execution worker: {data.worker}. Realtime push: {data.realtime}. Blocked sandbox jobs: {data.blockedJobs}.</p>
            <ul className="mt-3 space-y-1 text-sm">{data.policy.map((row) => <li key={row.activity} className="flex justify-between"><span>{row.activity}</span><span className="tabular-nums">{row.xp}</span></li>)}</ul>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <input className={inputClass} value={activity} onChange={(event) => setActivity(event.target.value)} />
              <input className={inputClass} value={xp} onChange={(event) => setXp(event.target.value)} />
              <Button onClick={() => saveXpPolicy({ data: { activity, xp: Number(xp) } }).then((result) => { setNote(result.ok ? "Policy saved." : result.error); return reload(); })}>Save policy</Button>
            </div>
          </Card>
          <Card>
            <h2 className="text-lg">Manual adjustment</h2>
            <div className="mt-3 grid gap-2">
              <input className={inputClass} value={target} onChange={(event) => setTarget(event.target.value)} placeholder="Student user id" />
              <input className={inputClass} value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Amount" />
              <input className={inputClass} value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Reason, stored on the ledger" />
              <Button onClick={() => grantXp({ data: { userId: target, amount: Number(amount), reason } }).then((result) => { setNote(result.ok ? "Adjustment written." : result.error); return reload(); })}>Adjust XP</Button>
            </div>
            <ul className="mt-3 space-y-1 text-sm">{data.adjustments.map((row) => <li key={row.id}>{row.user_id} · {row.xp} · {row.title}</li>)}</ul>
          </Card>
          <Card>
            <h2 className="text-lg">Prompt battles awaiting review</h2>
            <ul className="mt-2 space-y-3 text-sm">{data.battles.length === 0 ? <li className="text-muted">None.</li> : data.battles.map((row) => (
              <li key={row.id}>
                <p>Structural {row.points}/{row.max_points}. Not a grade.</p>
                <pre className="mt-1 whitespace-pre-wrap text-xs">{row.prompt}</pre>
                <div className="mt-2 flex gap-2">
                  <Button onClick={() => decideBattle({ data: { id: row.id, approve: true } }).then(() => reload())}>Approve</Button>
                  <Button variant="ghost" onClick={() => decideBattle({ data: { id: row.id, approve: false } }).then(() => reload())}>Reject</Button>
                </div>
              </li>
            ))}</ul>
          </Card>
          <Card>
            <h2 className="text-lg">Reports</h2>
            <ul className="mt-2 space-y-2 text-sm">
              {data.activityReports.map((row) => <li key={`a${row.id}`}>Activity {row.event_id}: {row.reason} <button type="button" className="text-primary" onClick={() => hideActivityEvent({ data: row.event_id }).then(() => reload())}>Hide</button></li>)}
              {data.profileReports.map((row) => <li key={`p${row.id}`}>Profile {row.target_user_id}: {row.reason}</li>)}
            </ul>
          </Card>
          {note ? <p className="text-sm">{note}</p> : null}
        </div>
      ) : null}
    </>
  );
}
