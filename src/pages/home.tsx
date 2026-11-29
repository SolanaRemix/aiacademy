import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Shell } from "@/components/shell";
import { Badge, Card, PageHeader, Skeleton } from "@/components/ui";
import { getDesk, getPassportDesk, openSession } from "@/lib/academy/fns";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

type Desk = Awaited<ReturnType<typeof getDesk>>;

export function HomePage() {
  const { user } = useCurrentUserState();
  const [data, setData] = useState<Desk | null>(null);
  const [passport, setPassport] = useState<Awaited<ReturnType<typeof getPassportDesk>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      if (user?.id) await openSession({ data: user.displayName ?? "" }).catch(() => undefined);
      const desk = await getDesk();
      if (!cancelled) setData(desk);
      if (user?.id) {
        const card = await getPassportDesk().catch(() => null);
        if (!cancelled) setPassport(card);
      }
    };
    load().catch((reason: unknown) => {
      if (!cancelled) setError(reason instanceof Error ? reason.message : "Could not load the academy.");
    });
    return () => {
      cancelled = true;
    };
  }, [user?.id, user?.displayName]);

  const viewer = data?.viewer ?? null;
  return (
    <Shell>
      <PageHeader
        kicker={viewer ? viewer.level.title : "Enterprise AI university · V1"}
        title={viewer ? `Welcome back, ${viewer.name || "student"}.` : "Learn AI. Master AI. Build the future."}
        lede={viewer ? "Continue from the last unfinished lesson. Counts below are your saved records, not estimates." : "A working academy: real courses, server-graded checks, practical submissions, and certificates you can verify."}
      />
      {error ? <p className="mb-4 text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {viewer ? (
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Card tone="cyan"><p className="text-xs text-muted">Level</p><p className="font-display text-xl">{viewer.level.title}</p><p className="text-xs text-faint">{viewer.level.nextAt ? `Next at ${viewer.level.nextAt} XP` : "Highest level"}</p></Card>
          <Card tone="violet"><p className="text-xs text-muted">XP</p><p className="font-display text-xl tabular-nums">{viewer.xp}</p></Card>
          <Card tone="green"><p className="text-xs text-muted">Learning streak</p><p className="font-display text-xl tabular-nums">{viewer.learningStreak} days</p><p className="text-xs text-faint">Qualifying work · UTC. Visits {viewer.streak}</p></Card>
          <Card tone="orange"><p className="text-xs text-muted">Badges</p><p className="font-display text-xl tabular-nums">{viewer.earned}/{viewer.badgeTotal}</p></Card>
        </div>
      ) : null}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <Card glow>
          {viewer?.continueLearning ? (
            <>
              <p className="text-xs tracking-widest text-accent uppercase">Continue learning</p>
              <h2 className="mt-2 text-2xl">{viewer.continueLearning.lesson_title}</h2>
              <p className="mt-2 text-sm text-muted">{viewer.continueLearning.course_title} · {viewer.continueLearning.done}/{viewer.continueLearning.lessons} lessons complete</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2"><div className="progress-fill h-1.5 rounded-full bg-primary" style={{ width: `${viewer.continueLearning.lessons ? Math.round((viewer.continueLearning.done / viewer.continueLearning.lessons) * 100) : 0}%` }} /></div>
              <Link to="/lessons/$courseSlug/$lessonSlug" params={{ courseSlug: viewer.continueLearning.course_slug, lessonSlug: viewer.continueLearning.lesson_slug }} className="btn-neon mt-4 inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-fg">Resume lesson</Link>
            </>
          ) : (
            <>
              <p className="text-xs tracking-widest text-accent uppercase">Start here</p>
              <h2 className="mt-2 text-2xl">School A is on the free plan</h2>
              <p className="mt-2 text-sm text-muted">{viewer ? "You have no unfinished enrolled lesson. Open Foundations, or pick a recommendation." : "Enroll, pass the knowledge check on the server, then sit the examination."}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to="/courses/$slug" params={{ slug: "ai-foundations" }} className="btn-neon inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-fg">Open Foundations</Link>
                <Link to="/universities" className="inline-flex min-h-11 items-center rounded-lg bg-surface-2 px-4 text-sm">Browse schools</Link>
              </div>
            </>
          )}
        </Card>
        <Card>
          <p className="text-xs tracking-widest text-muted uppercase">Catalog on record</p>
          {data ? (
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div><dt className="text-sm text-muted">Schools</dt><dd className="font-display text-3xl tabular-nums">{data.schools.length}</dd></div>
              <div><dt className="text-sm text-muted">Courses</dt><dd className="font-display text-3xl tabular-nums">{data.courseCount}</dd></div>
              <div><dt className="text-sm text-muted">Lessons</dt><dd className="font-display text-3xl tabular-nums">{data.lessonCount}</dd></div>
              <div><dt className="text-sm text-muted">Plan</dt><dd className="text-sm">{viewer ? viewer.plan : "Sign in to track yours"}</dd></div>
            </dl>
          ) : null}
        </Card>
      </div>
      {viewer ? (
        <section className="mt-8">
          <h2 className="text-xl">Recommended for your plan</h2>
          <p className="mt-1 text-sm text-muted">Courses you have not enrolled in, and that your current plan allows. Locked courses are not listed as if you could start them.</p>
          {viewer.recommended.length === 0 ? <p className="mt-3 text-sm text-muted">Nothing else is open on the {viewer.plan} plan.</p> : (
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {viewer.recommended.map((course) => (
                <Link key={course.slug} to="/courses/$slug" params={{ slug: course.slug }}>
                  <Card className="h-full">
                    <Badge>{course.tier}</Badge>
                    <h3 className="mt-2 text-lg">{course.title}</h3>
                    <p className="mt-1 text-sm text-muted">{course.summary}</p>
                  </Card>
                </Link>
              ))}
            </div>
          )}
          {viewer.assessment ? (
            <p className="mt-3 text-sm text-muted">Skill assessment points at <Link to="/courses/$slug" params={{ slug: viewer.assessment.course_slug }} className="text-primary">{viewer.assessment.course_slug}</Link>. {viewer.assessment.reason}</p>
          ) : (
            <p className="mt-3 text-sm"><Link to="/learn" className="text-primary">Take the skill assessment</Link> to store a recommendation on your account.</p>
          )}
        </section>
      ) : null}
      {viewer ? (
        <section className="mt-8">
          <h2 className="text-xl">Skill passport</h2>
          <p className="mt-1 text-sm text-muted">The next line is computed from your enrollments and results. It is not a generated study plan.</p>
          {passport && passport.ok ? (
            <Card className="mt-3">
              <p className="text-sm">{passport.next.course ? passport.next.course.why : "No further course is open on this plan."}</p>
              {passport.next.skill ? <p className="mt-2 text-sm text-muted">{passport.next.skill.name}: {passport.next.skill.why}</p> : null}
              <p className="mt-2 text-sm tabular-nums">{passport.skills.filter((skill) => skill.level === 0).length} skills not assessed.</p>
              <Link to="/profile" className="mt-3 inline-flex min-h-11 items-center text-sm text-primary">Open the passport</Link>
            </Card>
          ) : <p className="mt-3 text-sm"><Link to="/profile" className="text-primary">Open the passport</Link></p>}
        </section>
      ) : null}
      {data ? (
      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card tone="orange">
          <p className="text-xs tracking-widest text-warn uppercase">Daily challenge</p>
          {data.daily ? (
            <>
              <h2 className="mt-2 text-xl">{data.daily.title}</h2>
              <p className="mt-2 text-sm text-muted">{data.daily.summary}</p>
              <div className="mt-3"><Badge>{data.daily.tier}</Badge></div>
              <Link to="/studio/$slug" params={{ slug: data.daily.slug }} className="mt-3 block text-sm text-primary">Open in the practice studio</Link>
            </>
          ) : <p className="mt-2 text-sm text-muted">No practical is in the catalog.</p>}
          <p className="mt-3 text-xs text-faint">The same UTC day selects the same practical for everyone. Completion is counted only after you submit.</p>
        </Card>
        <Card tone="violet">
          <p className="text-xs tracking-widest text-accent uppercase">AI Knowledge Radar</p>
          <ul className="mt-3 space-y-3">
            {data.notes.map((note) => (
              <li key={note.id}>
                <p className="text-xs text-faint">{note.published_on}</p>
                <p className="text-sm">{note.title}</p>
              </li>
            ))}
            {data.updates.map((update) => (
              <li key={update.id}>
                <Badge tone="ok">{update.status}</Badge>
                <p className="mt-1 text-sm">{update.summary}</p>
              </li>
            ))}
          </ul>
          <Link to="/news" className="mt-3 inline-block text-sm text-primary">Open the radar</Link>
        </Card>
      </section>
      ) : null}
      {viewer ? (
        <section className="mt-8">
          <h2 className="text-xl">Certificate progress</h2>
          <p className="mt-1 text-sm text-muted">A gap count is the number of unmet requirements. It is not a class average.</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {viewer.certificates.map((item) => (
              <Card key={item.key}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base">{item.title}</h3>
                  {item.issued ? <Badge tone="ok">Issued</Badge> : <Badge tone="warn">{item.gaps} gaps</Badge>}
                </div>
              </Card>
            ))}
          </div>
          <Link to="/certificates" className="mt-3 inline-block text-sm text-primary">Review eligibility</Link>
        </section>
      ) : null}
      <section className="mt-8 space-y-6">
        <h2 className="text-xl">Colleges</h2>
        {(data?.colleges ?? []).map((college, index) => (
          <div key={college.key}>
            <p className="text-xs tracking-widest text-accent uppercase">College {index + 1}</p>
            <h3 className="mt-1 text-lg">{college.title}</h3>
            <p className="mt-1 text-sm text-muted">{college.summary}</p>
            <div className="mt-3 grid gap-2">
              {college.schools.map((school) => (
                <Link key={school.slug} to="/universities/$slug" params={{ slug: school.slug }} className="glass flex items-start gap-3 rounded-lg px-4 py-3">
                  <span className="font-display text-accent">{school.code}</span>
                  <span>
                    <span className="block">{school.title}</span>
                    <span className="mt-1 block text-sm text-muted">{school.summary}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </Shell>
  );
}
