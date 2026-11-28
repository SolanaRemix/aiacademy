import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Badge, Button, Card, PageHeader, Skeleton } from "@/components/ui";
import { downloadCertificate, getAchievements, getCertificates, getPassport, getProjects, requestCertificate } from "@/lib/academy/fns";
import { SocialPanel } from "@/pages/v11";

export function AchievementsPage() {
  return <Gate><Achievements /></Gate>;
}

function Achievements() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getAchievements>> | null>(null);
  useEffect(() => { getAchievements().then(setData).catch(() => setData(null)); }, []);
  return (
    <Shell>
      <PageHeader kicker={data?.level.title} title="Achievements" lede="Awarded only from server-side events. Refreshing the page cannot add points." />
      {!data ? <Skeleton /> : (
        <>
          <p className="mb-4 text-sm text-muted tabular-nums">{data.profile.xp} XP {data.level.nextAt ? `· next level at ${data.level.nextAt}` : "· highest level"}</p>
          <div className="grid gap-3 md:grid-cols-2">
            {data.achievements.map((item) => (
              <Card key={item.key}>
                <div className="flex items-center justify-between"><h2 className="text-lg">{item.title}</h2>{item.awardedAt ? <Badge tone="ok">Earned</Badge> : <Badge>Locked</Badge>}</div>
                <p className="mt-2 text-sm text-muted">{item.summary}</p>
              </Card>
            ))}
          </div>
          <h2 className="mt-8 text-xl">Lifetime board</h2>
          <p className="mt-1 text-sm text-muted">This is the profile balance for public students. Period ranks are on the leaderboard. Movement is not shown.</p>
          <ol className="mt-3 space-y-2">
            {data.leaders.map((leader) => (
              <li key={leader.username} className="flex items-center justify-between rounded-md bg-surface px-3 py-2 text-sm"><Link to="/profile/$username" params={{ username: leader.username }}>{leader.name}</Link><span className="tabular-nums text-muted">{leader.xp} · {leader.level}</span></li>
            ))}
          </ol>
        </>
      )}
    </Shell>
  );
}

export function CertificatesPage() {
  return <Gate><Certificates /></Gate>;
}

function Certificates() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getCertificates>> | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  function reload() { return getCertificates().then(setData); }
  useEffect(() => { reload().catch(() => setData(null)); }, []);
  return (
    <Shell>
      <PageHeader title="Certificates" lede="Issued only after the server confirms lessons, the practical, the exam, and the plan. Master certification waits for an administrator." />
      {!data ? <Skeleton /> : (
        <div className="space-y-3">
          {data.items.map((item) => (
            <Card key={item.key}>
              <h2 className="text-lg">{item.title}</h2>
              <p className="mt-1 text-sm text-muted">Minimum plan: {item.minPlan}{item.needsApproval ? " · administrator approval" : ""}</p>
              {item.record ? <p className="mt-2 text-sm">Status {item.record.status} · {item.record.number}</p> : null}
              {item.gaps.length && item.record?.status !== "issued" ? <ul className="mt-2 list-disc pl-5 text-sm text-muted">{item.gaps.map((gap) => <li key={gap}>{gap}</li>)}</ul> : null}
              {item.record?.status !== "issued" ? (
                <Button className="mt-3" variant="ghost" onClick={() => requestCertificate({ data: item.key }).then((result) => { setMessage(result.ok ? `${result.status} ${result.number}` : result.error); return reload(); })}>Request certificate</Button>
              ) : (
                <button type="button" className="mt-3 text-sm text-primary" onClick={() => downloadCertificate({ data: item.record?.number ?? "" }).then((file) => {
                  if (!file.ok) { setMessage(file.error); return; }
                  const bytes = Uint8Array.from(atob(file.base64), (char) => char.charCodeAt(0));
                  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
                  const anchor = document.createElement("a");
                  anchor.href = url;
                  anchor.download = file.filename;
                  anchor.click();
                  URL.revokeObjectURL(url);
                })}>Download PDF</button>
              )}
              {item.record ? <p className="mt-2 text-sm"><Link to="/verify/$number" params={{ number: item.record.number }} className="text-primary">Verification page</Link></p> : null}
            </Card>
          ))}
          {message ? <p className="text-sm">{message}</p> : null}
        </div>
      )}
    </Shell>
  );
}

export function ProjectsPage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getProjects>> | null>(null);
  useEffect(() => { getProjects().then(setData).catch(() => setData(null)); }, []);
  return (
    <Shell>
      <PageHeader title="AI projects" lede="Your submissions stay private until you publish one that passed. The showcase shows only those." />
      <Card className="mb-6" glow>
        <p className="text-xs tracking-widest text-accent uppercase">Build your first AI business</p>
        <h2 className="mt-2 text-xl">A guided service, not a fake company</h2>
        <p className="mt-2 text-sm text-muted">School M teaches disclosure, pricing, and what you must not promise. The workflow practical requires a human approval before an irreversible step. The professional plan is required for that school.</p>
        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          <Link to="/courses/$slug" params={{ slug: "ai-business" }} className="text-primary">Open the business course</Link>
          <Link to="/studio/$slug" params={{ slug: "workflow-design" }} className="text-primary">Open the approval practical</Link>
        </div>
      </Card>
      {!data ? <Skeleton /> : (
        <div className="grid gap-6 lg:grid-cols-2">
          <section>
            <h2 className="text-lg">Mine</h2>
            <ul className="mt-2 space-y-2 text-sm">{data.mine.length === 0 ? <li className="text-muted">Sign in and submit a practical to see it here.</li> : data.mine.map((item) => <li key={item.id} className="rounded-md bg-surface px-3 py-2">{item.challenge_slug} · {item.status}{item.published ? " · public" : ""}</li>)}</ul>
          </section>
          <section>
            <h2 className="text-lg">Showcase</h2>
            <ul className="mt-2 space-y-2 text-sm">{data.showcase.map((item) => <li key={item.id} className="rounded-md bg-surface px-3 py-2">{item.author} · {item.challenge_slug}</li>)}</ul>
          </section>
        </div>
      )}
    </Shell>
  );
}

export function ProfilePage() {
  return <Gate><Profile /></Gate>;
}

function Profile() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getPassport>> | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  useEffect(() => { getPassport().then(setData).catch(() => setData(null)); }, []);
  const share = data ? [`${data.name || "Student"} · ${data.level.title}`, `${data.xp} XP · ${data.streak} day streak · ${data.lessons} lessons completed`, data.earned.length ? `Badges: ${data.earned.map((item) => item.title).join(", ")}` : "Badges: none yet", data.certs.length ? `Certificates: ${data.certs.map((item) => item.number).join(", ")}` : "Certificates: none issued", "GODS AI Academy record. Not an accredited degree."].join("\n") : "";
  return (
    <Shell>
      <PageHeader kicker="AI Career Passport" title={data?.name || "Profile"} lede={data?.headline || "Set a headline in Settings. This page shows only records stored for you."} />
      {!data ? <Skeleton /> : (
        <div className="space-y-4">
          <Card glow>
            <p className="text-sm text-muted">{data.bio || "No bio yet."}</p>
            <p className="mt-3 text-sm">{data.level.title} · {data.plan} plan · {data.xp} lifetime XP · {data.streak} day visit streak</p>
            <p className="mt-2 text-sm tabular-nums">{data.lessons} lessons marked complete</p>
            <div className="mt-3 flex flex-wrap gap-2">{data.earned.length === 0 ? <Badge>No badges yet</Badge> : data.earned.map((item) => <Badge key={item.achievement_key} tone="ok">{item.title}</Badge>)}</div>
            <div className="mt-3 space-y-1 text-sm">{data.certs.length === 0 ? <p className="text-muted">No issued certificate yet.</p> : data.certs.map((item) => <p key={item.number}><Link to="/verify/$number" params={{ number: item.number }} className="text-primary">{item.title} · {item.number}</Link></p>)}</div>
            {data.assessment ? <p className="mt-3 text-sm text-muted">Assessment recommendation: {data.assessment.course_slug}. {data.assessment.reason}</p> : null}
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="ghost" onClick={() => { navigator.clipboard.writeText(share).then(() => setCopied("Copied a text passport. It contains no email address.")).catch(() => setCopied("Copy was blocked by the browser.")); }}>Copy share text</Button>
              <Link to="/settings" className="inline-flex min-h-11 items-center text-sm text-primary">Edit profile</Link>
            </div>
            {copied ? <p className="mt-2 text-sm text-muted">{copied}</p> : null}
          </Card>
          <SocialPanel />
        </div>
      )}
    </Shell>
  );
}
