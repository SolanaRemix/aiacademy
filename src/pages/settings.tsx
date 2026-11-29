import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Button, Card, Field, PageHeader, Skeleton, inputClass } from "@/components/ui";
import { checkoutPlan, foundOrg, getIntegrationBoard, getLearning, getPlans, saveProfile } from "@/lib/academy/fns";
import { authClient } from "@/lib/auth/client";

export function SettingsPage() {
  return <Gate><Body /></Gate>;
}

function Body() {
  const [profile, setProfile] = useState<Awaited<ReturnType<typeof getLearning>> | null>(null);
  const [plans, setPlans] = useState<Awaited<ReturnType<typeof getPlans>>>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [org, setOrg] = useState("");
  useEffect(() => {
    getLearning().then(setProfile).catch(() => setProfile(null));
    getPlans().then(setPlans).catch(() => setPlans([]));
  }, []);
  if (!profile) return <Shell><Skeleton /></Shell>;
  const p = profile.profile;
  return (
    <Shell>
      <PageHeader title="Settings" lede="Preferences, plan, and password. Reset-by-inbox is unavailable because no mail transport is configured. A paid plan request does not charge a card." />
      <Connections />
      <Card>
        <form className="grid gap-3" onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          saveProfile({
            data: {
              displayName: String(form.get("displayName") ?? ""),
              headline: String(form.get("headline") ?? ""),
              bio: String(form.get("bio") ?? ""),
              language: String(form.get("language") ?? "en"),
              theme: String(form.get("theme") ?? "dark"),
              notifyLessons: form.get("notifyLessons") === "on",
              notifyExams: form.get("notifyExams") === "on",
              notifyCerts: form.get("notifyCerts") === "on",
              notifyAchievements: form.get("notifyAchievements") === "on",
              notifyUpdates: form.get("notifyUpdates") === "on",
            },
          }).then(() => {
            const theme = String(form.get("theme") ?? "dark");
            document.documentElement.dataset.theme = theme;
            localStorage.setItem("gaa-theme", theme);
            setMessage("Saved.");
          }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not save."));
        }}>
          <Field label="Display name"><input name="displayName" className={inputClass} defaultValue={p.display_name} /></Field>
          <Field label="Headline"><input name="headline" className={inputClass} defaultValue={p.headline} /></Field>
          <Field label="Bio"><textarea name="bio" className={inputClass} defaultValue={p.bio} /></Field>
          <Field label="Language"><input name="language" className={inputClass} defaultValue={p.language} /></Field>
          <Field label="Theme">
            <select name="theme" className={inputClass} defaultValue={p.theme}><option value="dark">Dark</option><option value="light">Light</option></select>
          </Field>
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="notifyLessons" defaultChecked={p.notify_lessons} /> Lesson notices</label>
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="notifyExams" defaultChecked={p.notify_exams} /> Exam notices</label>
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="notifyCerts" defaultChecked={p.notify_certs} /> Certificate notices</label>
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="notifyAchievements" defaultChecked={p.notify_achievements} /> Achievement notices</label>
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="notifyUpdates" defaultChecked={p.notify_updates} /> Update notices</label>
          <Button type="submit">Save settings</Button>
        </form>
      </Card>
      <h2 className="mt-8 text-xl">Plans</h2>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {plans.map((plan) => (
          <Card key={plan.key}>
            <h3 className="text-lg">{plan.name}{p.plan_key === plan.key ? " · current" : ""}</h3>
            <p className="mt-1 text-sm text-muted">{plan.summary}</p>
            <p className="mt-2 text-xs text-faint">{plan.price_label}</p>
            <Button className="mt-3" variant="ghost" disabled={p.plan_key === plan.key} onClick={() => checkoutPlan({ data: plan.key }).then((result) => setMessage(result.detail || result.error || result.status))}>{p.plan_key === plan.key ? "Current plan" : plan.key === "free" ? "Use free" : "Request plan"}</Button>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <h2 className="text-lg">Organization</h2>
        <p className="mt-1 text-sm text-muted">Available on the enterprise plan only.</p>
        <div className="mt-3 flex gap-2">
          <input className={inputClass} value={org} onChange={(event) => setOrg(event.target.value)} placeholder="Organization name" />
          <Button onClick={() => foundOrg({ data: org }).then((result) => setMessage(result.ok ? "Organization created." : result.error))}>Create</Button>
        </div>
      </Card>
      <Card className="mt-6">
        <h2 className="text-lg">Password</h2>
        <div className="mt-3 grid gap-3">
          <Field label="Current password"><input type="password" className={inputClass} value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} /></Field>
          <Field label="New password"><input type="password" className={inputClass} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} /></Field>
          <Button variant="ghost" onClick={() => {
            void authClient.changePassword({ currentPassword, newPassword, revokeOtherSessions: true }).then((result) => {
              setMessage(result.error ? result.error.message ?? "Could not change password." : "Password updated.");
            });
          }}>Update password</Button>
        </div>
      </Card>
      {message ? <p className="mt-4 text-sm">{message}</p> : null}
    </Shell>
  );
}

function Connections() {
  const [rows, setRows] = useState<Awaited<ReturnType<typeof getIntegrationBoard>>>([]);
  useEffect(() => { getIntegrationBoard().then(setRows).catch(() => setRows([])); }, []);
  return (
    <Card className="mb-6">
      <h2 className="text-lg">Connections</h2>
      <p className="mt-1 text-sm text-muted">Configured means a server secret is present. It does not mean a test call succeeded. Nothing on this list connects an account by itself.</p>
      <ul className="mt-3 space-y-2">
        {rows.map((row) => (
          <li key={row.id} className="rounded-md bg-surface px-3 py-2 text-sm">
            <span className="text-xs tracking-widest text-muted uppercase">{row.group}</span>
            <span className="mt-1 block">{row.name} · {row.status}</span>
            <span className="mt-1 block text-muted">{row.note}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
