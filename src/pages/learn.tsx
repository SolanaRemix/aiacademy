import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Badge, Button, Card, Empty, PageHeader, Skeleton } from "@/components/ui";
import { becomeFounder, getLearning, readNotification, saveAssessment } from "@/lib/academy/fns";
import { JOURNEY } from "@/lib/academy/learning";

export function LearnPage() {
  return <Gate><Body /></Gate>;
}

function Body() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getLearning>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [founder, setFounder] = useState<string | null>(null);
  const [assessment, setAssessment] = useState<string | null>(null);
  useEffect(() => {
    getLearning().then(setData).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, []);
  return (
    <Shell>
      <PageHeader kicker="Progress" title="My learning" lede="Start, read, practice, then take the exam. The next lesson is the first unfinished one on your newest enrollment." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data ? (
        <>
          <Card glow className="mb-4">
            <p className="text-xs tracking-widest text-accent uppercase">Start here</p>
            {data.continueLearning ? (
              <>
                <h2 className="mt-2 text-2xl">{data.continueLearning.lesson_title}</h2>
                <p className="mt-2 text-sm text-muted">{data.continueLearning.course_title}. Finish the lesson, then the flashcard and the knowledge check.</p>
                <Link to="/lessons/$courseSlug/$lessonSlug" params={{ courseSlug: data.continueLearning.course_slug, lessonSlug: data.continueLearning.lesson_slug }} className="btn-neon mt-4 inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-fg">Continue learning</Link>
              </>
            ) : (
              <>
                <h2 className="mt-2 text-2xl">Enroll to get a next lesson</h2>
                <p className="mt-2 text-sm text-muted">There is no unfinished lesson on an enrollment. Open Foundations, or you have finished every enrolled lesson.</p>
                <Link to="/courses/$slug" params={{ slug: "ai-foundations" }} className="mt-4 inline-flex min-h-11 items-center text-sm text-primary">Open Foundations</Link>
              </>
            )}
            <ol className="mt-4 grid gap-2 sm:grid-cols-2">
              {JOURNEY.map((step, index) => (
                <li key={step.key} className="rounded-lg bg-elev px-3 py-2 text-sm">
                  <span className="text-xs text-accent">{index + 1}. {step.label}</span>
                  <span className="mt-1 block text-muted">{step.detail}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-muted">Cards due for review: {data.cardsDue}. A missed day does not remove XP or course progress.</p>
          </Card>
          <div className="mb-4 grid gap-3 sm:grid-cols-3">
            <Card><p className="text-xs text-muted">Level</p><p className="font-display text-xl">{data.level.title}</p></Card>
            <Card><p className="text-xs text-muted">XP</p><p className="font-display text-xl tabular-nums">{data.profile.xp}</p></Card>
            <Card><p className="text-xs text-muted">Learning streak</p><p className="font-display text-xl tabular-nums">{data.learningStreak} days</p><p className="text-xs text-faint">Visit streak {data.profile.streak_days}</p></Card>
          </div>
          <Card className="mb-4">
            <h2 className="text-lg">AI skill assessment</h2>
            <p className="mt-1 text-sm text-muted">Four yes or no answers. The server stores them and returns one real course. It does not invent a score.</p>
            <form className="mt-3 space-y-2 text-sm" onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              saveAssessment({
                data: {
                  usedChat: form.get("usedChat") === "on",
                  knowsLimits: form.get("knowsLimits") === "on",
                  calledApi: form.get("calledApi") === "on",
                  wantsBusiness: form.get("wantsBusiness") === "on",
                },
              }).then((result) => {
                if (!result.saved) { setAssessment("The assessment was not stored."); return; }
                setAssessment(`${result.saved.course_slug} — ${result.saved.reason}`);
                return getLearning().then(setData);
              }).catch((reason: unknown) => setAssessment(reason instanceof Error ? reason.message : "Could not save."));
            }}>
              <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="usedChat" /> I have used a chat model for real work.</label>
              <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="knowsLimits" /> I can explain why a fluent answer is not proof.</label>
              <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="calledApi" /> I have called a model API from software.</label>
              <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="wantsBusiness" /> I want to design a service before I write more code.</label>
              <Button type="submit">Save assessment</Button>
            </form>
            {assessment ? <p className="mt-3 text-sm">{assessment}</p> : null}
            {data.assessment ? <p className="mt-3 text-sm text-muted">Saved recommendation: {data.assessment.course_slug}. {data.assessment.reason}</p> : null}
          </Card>
          {data.profile.role === "student" ? (
            <Card className="mb-4">
              <p className="text-sm text-muted">If no administrator exists yet, the first signed-in person can claim the founding super administrator role. This is recorded in the audit log.</p>
              <Button className="mt-3" variant="ghost" onClick={() => becomeFounder().then((result) => setFounder(result.ok ? "You are now the founding super administrator. Reload to see Administration." : result.error)).catch((reason: unknown) => setFounder(reason instanceof Error ? reason.message : "Could not claim."))}>Claim founding admin</Button>
              {founder ? <p className="mt-2 text-sm">{founder}</p> : null}
            </Card>
          ) : <Badge tone="accent">{data.profile.role}</Badge>}
          {data.courses.length === 0 ? <div className="mt-4"><Empty title="No enrollments yet" body="Open AI Foundations and enroll." /></div> : (
            <ul className="mt-4 space-y-2">
              {data.courses.map((course) => (
                <li key={course.slug}>
                  <Link to="/courses/$slug" params={{ slug: course.slug }} className="glass block rounded-lg px-4 py-3">
                    <div className="flex items-center justify-between gap-3"><span>{course.title}</span><span className="text-sm tabular-nums text-muted">{course.done}/{course.lessons}</span></div>
                    <div className="mt-2 h-1.5 rounded-full bg-surface-2"><div className="h-1.5 rounded-full bg-primary" style={{ width: `${course.lessons ? Math.round((course.done / course.lessons) * 100) : 0}%` }} /></div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <h2 className="mt-8 text-xl">Notices</h2>
          <ul className="mt-3 space-y-2">
            {data.notifications.length === 0 ? <li className="text-sm text-muted">No notices yet.</li> : data.notifications.map((note) => (
              <li key={note.id}>
                <button type="button" className="glass w-full rounded-lg px-4 py-3 text-left" onClick={() => readNotification({ data: note.id })}>
                  <span className="block text-sm">{note.title}</span>
                  <span className="mt-1 block text-sm text-muted">{note.body}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </Shell>
  );
}
