import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Button, Card, PageHeader, Skeleton, inputClass } from "@/components/ui";
import {
  decideCertificate,
  decideSubmission,
  decideUpdate,
  getAdminCourse,
  getAdminCourses,
  getAdminHome,
  getPassportOps,
  getAdminUsers,
  getAudit,
  getCertificateAdmin,
  getReviewQueue,
  getUpdates,
  pingProvider,
  saveCourse,
  saveLesson,
  saveUserAccess,
  syncSource,
  confirmPlanOrder,
} from "@/lib/academy/fns";

const LINKS = [
  ["Overview", "/admin"],
  ["Users", "/admin/users"],
  ["Courses", "/admin/courses"],
  ["Reviews", "/admin/reviews"],
  ["Certificates", "/admin/certificates"],
  ["Updates", "/admin/updates"],
  ["Audit", "/admin/audit"],
  ["XP", "/admin/xp"],
  ["Engineering", "/admin/engineering"],
] as const;

export function AdminFrame({ children }: { children: React.ReactNode }) {
  return (
    <Gate>
      <Shell>
        <nav className="glass mb-4 flex gap-2 overflow-x-auto rounded-lg p-2 text-sm" aria-label="Administration">
          {LINKS.map(([label, to]) => (
            <Link key={to} to={to} className="inline-flex min-h-11 items-center rounded-md bg-elev px-3 whitespace-nowrap">{label}</Link>
          ))}
        </nav>
        {children}
      </Shell>
    </Gate>
  );
}

export function AdminHomePage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getAdminHome>> | null>(null);
  const [passport, setPassport] = useState<Awaited<ReturnType<typeof getPassportOps>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getAdminHome().then(setData).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Not allowed."));
    getPassportOps().then(setPassport).catch(() => setPassport(null));
  }, []);
  return (
    <AdminFrame>
      <PageHeader title="Administration" lede="Operational counts. AI currency cost is not invented. A paid plan stays unchanged until an administrator confirms the order. No card is collected here." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data ? (
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {([
            ["Registered users", data.users],
            ["Active in 7 days", data.activeWeek],
            ["Enrollments", data.enrollments],
            ["Exam passes", data.examPasses],
            ["Certificates", data.certificates],
            ["AI calls logged", data.aiCalls],
            ["Failed jobs", data.failedJobs],
            ["Updates awaiting review", data.pendingUpdates],
          ] as const).map(([label, value]) => (
            <Card key={label}><dt className="text-sm text-muted">{label}</dt><dd className="font-display text-3xl tabular-nums">{value}</dd></Card>
          ))}
          <Card className="sm:col-span-2"><dt className="text-sm text-muted">Payments</dt><dd className="text-sm">{data.payment}. {data.costNote}</dd></Card>
          {passport ? (
            <>
              <Card><dt className="text-sm text-muted">Skill checks stored</dt><dd className="font-display text-3xl tabular-nums">{passport.skillChecks}</dd></Card>
              <Card><dt className="text-sm text-muted">Career profiles</dt><dd className="font-display text-3xl tabular-nums">{passport.careerProfiles}</dd></Card>
              <Card><dt className="text-sm text-muted">Portfolio entries</dt><dd className="font-display text-3xl tabular-nums">{passport.portfolioEntries}</dd></Card>
              <Card className="sm:col-span-2"><dt className="text-sm text-muted">Passport</dt><dd className="text-sm">{passport.publicEntries} public entries. {passport.note}</dd></Card>
            </>
          ) : null}
        </dl>
      ) : null}
      {data?.pendingOrders?.length ? (
        <ul className="mt-4 space-y-2">
          {data.pendingOrders.map((order) => (
            <li key={order.id}>
              <Card>
                <p className="text-sm">Order {order.id} · {order.plan_key} · {order.user_id}</p>
                <Button className="mt-2" variant="ghost" onClick={() => confirmPlanOrder({ data: order.id }).then(() => getAdminHome().then(setData)).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not confirm."))}>Confirm plan</Button>
              </Card>
            </li>
          ))}
        </ul>
      ) : null}
    </AdminFrame>
  );
}

export function AdminUsersPage() {
  const [rows, setRows] = useState<Awaited<ReturnType<typeof getAdminUsers>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  function reload() { return getAdminUsers().then(setRows); }
  useEffect(() => { reload().catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Not allowed.")); }, []);
  return (
    <AdminFrame>
      <PageHeader title="Users" lede="Roles are stored on the server. The browser cannot grant itself access." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <ul className="space-y-3">
        {(rows ?? []).map((user) => (
          <li key={user.id}>
            <Card>
              <p className="text-sm">{user.name} · {user.email}</p>
              <p className="text-xs text-faint">{user.role ?? "no profile"} · {user.plan_key ?? "—"} · {user.xp ?? 0} XP</p>
              <form className="mt-2 flex flex-wrap gap-2" onSubmit={(event) => {
                event.preventDefault();
                const form = new FormData(event.currentTarget);
                saveUserAccess({ data: { id: user.id, role: String(form.get("role")), plan: String(form.get("plan")) } }).then(() => reload()).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not save."));
              }}>
                <select name="role" defaultValue={user.role ?? "student"} className={inputClass}><option>student</option><option>instructor</option><option>editor</option><option>moderator</option><option>admin</option><option>superadmin</option></select>
                <select name="plan" defaultValue={user.plan_key ?? "free"} className={inputClass}><option>free</option><option>pro</option><option>professional</option><option>enterprise</option></select>
                <Button type="submit" variant="ghost">Save access</Button>
              </form>
            </Card>
          </li>
        ))}
      </ul>
    </AdminFrame>
  );
}

export function AdminCoursesPage() {
  const [rows, setRows] = useState<Awaited<ReturnType<typeof getAdminCourses>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { getAdminCourses().then(setRows).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Not allowed.")); }, []);
  return (
    <AdminFrame>
      <PageHeader title="Courses" lede="Editors and administrators can open a course to revise lesson text." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <ul className="space-y-2">{(rows ?? []).map((course) => <li key={course.slug}><Link to="/admin/courses/$slug" params={{ slug: course.slug }} className="block rounded-lg bg-surface px-4 py-3 text-sm shadow-card">{course.title} · {course.published ? "published" : "hidden"} · {course.tier}</Link></li>)}</ul>
    </AdminFrame>
  );
}

export function AdminCoursePage({ slug }: { slug: string }) {
  const [data, setData] = useState<Awaited<ReturnType<typeof getAdminCourse>> | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => { getAdminCourse({ data: slug }).then(setData).catch(() => setData(null)); }, [slug]);
  if (!data?.course) return <AdminFrame><Skeleton /></AdminFrame>;
  const course = data.course;
  return (
    <AdminFrame>
      <PageHeader title={course.title} />
      <form className="grid gap-3" onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        saveCourse({ data: { slug, title: String(form.get("title")), summary: String(form.get("summary")), published: form.get("published") === "on", confirm: String(form.get("confirm") ?? "") } }).then((result) => setMessage(result.ok ? "Course saved." : result.error));
      }}>
        <input name="title" className={inputClass} defaultValue={course.title} />
        <textarea name="summary" className={inputClass} defaultValue={course.summary} />
        <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={course.published} /> Published</label>
        <input name="confirm" className={inputClass} placeholder="Type the slug to unpublish" />
        <Button type="submit" variant="ghost">Save course</Button>
      </form>
      {message ? <p className="mt-2 text-sm">{message}</p> : null}
      <div className="mt-6 space-y-4">
        {data.lessons.map((lesson) => (
          <form key={lesson.id} className="grid gap-2 rounded-lg bg-surface p-4" onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            saveLesson({ data: { id: lesson.id, title: String(form.get("title")), body: String(form.get("body")), videoUrl: String(form.get("video") ?? "") } }).then((result) => setMessage(result.ok ? `Saved ${lesson.slug}. Video: ${result.media}.` : result.error));
          }}>
            <input name="title" className={inputClass} defaultValue={lesson.title} />
            <input name="video" className={inputClass} defaultValue={lesson.video_url} placeholder="https video link, or leave empty" />
            <textarea name="body" className={`${inputClass} min-h-40`} defaultValue={lesson.body} />
            <Button type="submit" variant="quiet">Save lesson</Button>
          </form>
        ))}
      </div>
    </AdminFrame>
  );
}

export function AdminReviewsPage() {
  const [rows, setRows] = useState<Awaited<ReturnType<typeof getReviewQueue>> | null>(null);
  function reload() { return getReviewQueue().then(setRows); }
  useEffect(() => { reload().catch(() => setRows([])); }, []);
  return (
    <AdminFrame>
      <PageHeader title="Submission review" lede="Practicals that missed the automated phrase check wait here." />
      <ul className="space-y-3">{(rows ?? []).map((row) => (
        <li key={row.id}><Card><p className="text-sm">{row.challenge_slug}</p><p className="mt-2 text-sm whitespace-pre-wrap">{row.body}</p><div className="mt-3 flex gap-2"><Button onClick={() => decideSubmission({ data: { id: row.id, approve: true } }).then(() => reload())}>Approve</Button><Button variant="danger" onClick={() => decideSubmission({ data: { id: row.id, approve: false } }).then(() => reload())}>Return</Button></div></Card></li>
      ))}</ul>
    </AdminFrame>
  );
}

export function AdminCertificatesPage() {
  const [rows, setRows] = useState<Awaited<ReturnType<typeof getCertificateAdmin>> | null>(null);
  function reload() { return getCertificateAdmin().then(setRows); }
  useEffect(() => { reload().catch(() => setRows([])); }, []);
  return (
    <AdminFrame>
      <PageHeader title="Certificates" lede="Issue a pending master certificate or revoke one. Revocation is recorded." />
      <ul className="space-y-2">{(rows ?? []).map((row) => (
        <li key={row.id} className="rounded-lg bg-surface px-4 py-3 text-sm">
          <p>{row.display_name} · {row.title} · {row.status} · {row.number}</p>
          <div className="mt-2 flex gap-2">
            <Button variant="ghost" onClick={() => decideCertificate({ data: { id: row.id, status: "issued" } }).then(() => reload())}>Issue</Button>
            <Button variant="danger" onClick={() => { if (confirm(`Revoke ${row.number}?`)) return decideCertificate({ data: { id: row.id, status: "revoked" } }).then(() => reload()); }}>Revoke</Button>
          </div>
        </li>
      ))}</ul>
    </AdminFrame>
  );
}

export function AdminUpdatesPage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getUpdates>> | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  function reload() { return getUpdates().then(setData); }
  useEffect(() => { reload().catch(() => setData(null)); }, []);
  return (
    <AdminFrame>
      <PageHeader title="Update engine" lede="Fetches one allow-listed documentation URL, stores an excerpt, and waits. It never rewrites a course by itself." />
      <div className="mb-4 flex flex-wrap gap-2">
        <Button variant="ghost" onClick={() => pingProvider().then((result) => setMessage(`xAI health: ${result.status}`))}>Check xAI health</Button>
        {(data?.presets ?? []).map((preset) => <Button key={preset.key} variant="quiet" onClick={() => syncSource({ data: preset.key }).then((result) => { setMessage(result.ok ? result.note : result.error); return reload(); })}>Fetch {preset.label}</Button>)}
      </div>
      {message ? <p className="mb-3 text-sm">{message}</p> : null}
      <ul className="space-y-3">{(data?.updates ?? []).map((update) => (
        <li key={update.id}><Card><p className="text-xs text-accent">{update.status}</p><p className="text-sm">{update.source_url}</p><p className="mt-2 text-sm text-muted">{update.summary}</p>{update.status === "needs_review" ? <div className="mt-2 flex gap-2"><Button onClick={() => decideUpdate({ data: { id: update.id, publish: true } }).then(() => reload())}>Publish note</Button><Button variant="ghost" onClick={() => decideUpdate({ data: { id: update.id, publish: false } }).then(() => reload())}>Reject</Button></div> : null}</Card></li>
      ))}</ul>
    </AdminFrame>
  );
}

export function AdminAuditPage() {
  const [rows, setRows] = useState<Awaited<ReturnType<typeof getAudit>> | null>(null);
  useEffect(() => { getAudit().then(setRows).catch(() => setRows([])); }, []);
  return (
    <AdminFrame>
      <PageHeader title="Audit log" />
      <ul className="space-y-2 text-sm">{(rows ?? []).map((row) => <li key={row.id} className="rounded-md bg-surface px-3 py-2">{row.created_at} · {row.action} · {row.target} · {row.detail}</li>)}</ul>
    </AdminFrame>
  );
}
