import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Shell } from "@/components/shell";
import { Badge, Card, Empty, PageHeader, Skeleton } from "@/components/ui";
import { enrollCourse, getCatalog, getCourse, getSchool } from "@/lib/academy/fns";
import { SignedIn, SignedOut } from "@/lib/auth/gates";

export function UniversitiesPage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getCatalog>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getCatalog().then(setData).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, []);
  return (
    <Shell>
          <PageHeader kicker="Curriculum" title={data ? `${data.schools.length} schools` : "Schools"} lede="Schools are grouped into colleges. School O is AI Agents and Model Engineering. Every published course has its own lessons, checks, and examination. Nothing here is a completion statistic." />
          <div className="mb-8 grid gap-3 md:grid-cols-2">
            <Card><p className="text-xs tracking-widest text-accent uppercase">College 1</p><h2 className="mt-2 text-lg">Foundations and prompting</h2><p className="mt-2 text-sm text-muted">Schools A and B. Foundations is free.</p></Card>
            <Card><p className="text-xs tracking-widest text-accent uppercase">College 2</p><h2 className="mt-2 text-lg">Models and tools</h2><p className="mt-2 text-sm text-muted">Schools C through I. Each product stays separate.</p></Card>
            <Card><p className="text-xs tracking-widest text-accent uppercase">College 3</p><h2 className="mt-2 text-lg">Applications and agents</h2><p className="mt-2 text-sm text-muted">Schools J through N, including a first AI service.</p></Card>
            <Card><p className="text-xs tracking-widest text-accent uppercase">College 4</p><h2 className="mt-2 text-lg">Agents and model engineering</h2><p className="mt-2 text-sm text-muted">School O. Live calls use only a configured provider.</p></Card>
          </div>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      <div className="space-y-8">
        {data?.schools.map((school) => (
          <section key={school.slug}>
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="text-xl"><span className="text-accent">{school.code}</span> {school.title}</h2>
              <Link to="/universities/$slug" params={{ slug: school.slug }} className="text-sm text-primary">School page</Link>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {data.courses.filter((course) => course.school_slug === school.slug && course.published).map((course) => (
                <Link key={course.slug} to="/courses/$slug" params={{ slug: course.slug }}>
                  <Card className="h-full hover:shadow-lift">
                    <div className="flex flex-wrap gap-2"><Badge>{course.tier}</Badge><Badge tone="accent">{course.difficulty}</Badge></div>
                    <h3 className="mt-3 text-lg">{course.title}</h3>
                    <p className="mt-2 text-sm text-muted">{course.summary}</p>
                    <p className="mt-3 text-xs text-faint tabular-nums">{course.minutes} minutes</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Shell>
  );
}

export function SchoolPage({ slug }: { slug: string }) {
  const [data, setData] = useState<Awaited<ReturnType<typeof getSchool>> | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getSchool({ data: slug }).then(setData).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, [slug]);
  return (
    <Shell>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data === null ? <Empty title="School not found" body="That school is not in the catalog." /> : null}
      {data ? (
        <>
          <PageHeader kicker={`School ${data.school.code}`} title={data.school.title} lede={data.school.summary} />
          <div className="grid gap-3">
            {data.courses.map((course) => (
              <Link key={course.slug} to="/courses/$slug" params={{ slug: course.slug }}>
                <Card className="hover:shadow-lift">
                  <div className="flex flex-wrap gap-2"><Badge>{course.tier}</Badge><Badge>{course.difficulty}</Badge></div>
                  <h2 className="mt-2 text-lg">{course.title}</h2>
                  <p className="mt-1 text-sm text-muted">{course.summary}</p>
                </Card>
              </Link>
            ))}
          </div>
        </>
      ) : null}
    </Shell>
  );
}

export function CoursePage({ slug }: { slug: string }) {
  const [data, setData] = useState<Awaited<ReturnType<typeof getCourse>> | undefined>(undefined);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getCourse({ data: slug }).then(setData).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, [slug]);
  return (
    <Shell>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data === null ? <Empty title="Course unavailable" body="This course is unpublished or does not exist." /> : null}
      {data ? (
        <>
          <PageHeader kicker={data.course.difficulty} title={data.course.title} lede={data.course.summary} />
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge>{data.course.tier} plan</Badge>
            <Badge tone="accent">{data.course.minutes} min</Badge>
            <Badge>Pass {data.course.pass_percent}%</Badge>
            <Badge>Curriculum {data.course.version}</Badge>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <h2 className="text-lg">Objectives</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{data.course.objectives}</p>
              <h2 className="mt-4 text-lg">Prerequisites</h2>
              <p className="mt-2 text-sm text-muted">{data.course.prerequisites}</p>
            </Card>
            <Card>
              <p className="text-sm text-muted">{data.allowed ? "Your plan includes this course." : "This course needs a higher plan. Request it in Settings. That request does not charge a card."}</p>
              <SignedIn>
                <button
                  type="button"
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg"
                  onClick={() => {
                    enrollCourse({ data: slug }).then((result) => {
                      setMessage(result.ok ? "Enrolled." : result.error);
                      if (result.ok) return getCourse({ data: slug }).then(setData);
                    }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not enroll."));
                  }}
                >
                  {data.enrolled ? "Enrolled" : "Enroll"}
                </button>
              </SignedIn>
              <SignedOut>
                <Link to="/login" className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-fg">Sign in to enroll</Link>
              </SignedOut>
              {message ? <p className="mt-2 text-sm text-muted">{message}</p> : null}
              <Link to="/exams/$slug" params={{ slug }} className="mt-3 block text-sm text-primary">Examination</Link>
            </Card>
          </div>
          <h2 className="mt-6 text-xl">Learning modules</h2>
          {data.enrolled ? (
            <p className="mt-1 text-sm text-muted tabular-nums">{data.lessons.filter((lesson) => lesson.complete).length}/{data.lessons.length} lessons complete on your account</p>
          ) : null}
          <ol className="mt-3 space-y-2">
            {data.lessons.map((lesson, index) => (
              <li key={lesson.id}>
                <Link to="/lessons/$courseSlug/$lessonSlug" params={{ courseSlug: slug, lessonSlug: lesson.slug }} className="glass flex items-center justify-between gap-3 rounded-lg px-4 py-3">
                  <span><span className="mr-3 text-faint tabular-nums">{String(index + 1).padStart(2, "0")}</span>{lesson.title}</span>
                  <span className="text-xs text-muted">{lesson.complete ? "Complete" : `${lesson.minutes} min`}</span>
                </Link>
              </li>
            ))}
          </ol>
        </>
      ) : null}
    </Shell>
  );
}
