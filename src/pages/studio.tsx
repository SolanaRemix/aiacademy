import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Badge, Button, Card, Empty, PageHeader, Skeleton } from "@/components/ui";
import { getChallenge, getStudio, publishWork, sendChallenge } from "@/lib/academy/fns";

export function StudioPage() {
  return <Gate><List /></Gate>;
}

function List() {
  const [rows, setRows] = useState<Awaited<ReturnType<typeof getStudio>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getStudio().then(setRows).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, []);
  return (
    <Shell>
      <PageHeader kicker="Practice" title="AI practice studio" lede="Submit work. Automated checks look for required substance. They are not a human grade of originality. Instructors can approve submissions that miss the phrase check." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!rows && !error ? <Skeleton /> : null}
      <div className="grid gap-3">
        {(rows ?? []).map((row) => (
          <Link key={row.slug} to="/studio/$slug" params={{ slug: row.slug }}>
            <Card className="hover:shadow-lift">
              <div className="flex flex-wrap gap-2"><Badge>{row.tier}</Badge>{row.passed ? <Badge tone="ok">Passed</Badge> : null}{!row.allowed ? <Badge tone="warn">Plan locked</Badge> : null}</div>
              <h2 className="mt-2 text-lg">{row.title}</h2>
              <p className="mt-1 text-sm text-muted">{row.summary}</p>
            </Card>
          </Link>
        ))}
      </div>
    </Shell>
  );
}

export function ChallengePage({ slug }: { slug: string }) {
  return <Gate><Body slug={slug} /></Gate>;
}

function Body({ slug }: { slug: string }) {
  const [data, setData] = useState<Awaited<ReturnType<typeof getChallenge>> | undefined>(undefined);
  const [body, setBody] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  function reload() {
    return getChallenge({ data: slug }).then(setData);
  }
  useEffect(() => {
    reload().catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, [slug]);
  return (
    <Shell>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data === null ? <Empty title="Challenge not found" body="That practical is not in the studio." /> : null}
      {data && !data.allowed ? <Empty title="Plan required" body={`This practical is on the ${data.challenge.tier} plan.`} /> : null}
      {data && data.allowed ? (
        <>
          <PageHeader title={data.challenge.title} lede={data.challenge.summary} />
          <Card>
            <h2 className="text-lg">Instructions</h2>
            <p className="mt-2 text-sm leading-relaxed">{data.challenge.instructions}</p>
            <h2 className="mt-4 text-lg">Deliverable</h2>
            <p className="mt-2 text-sm text-muted">{data.challenge.deliverable}</p>
            <h2 className="mt-4 text-lg">Rubric</h2>
            <p className="mt-2 text-sm text-muted">{data.challenge.rubric}</p>
          </Card>
          <Card className="mt-4">
            <textarea value={body} onChange={(event) => setBody(event.target.value)} className="min-h-40 w-full rounded-md border border-line bg-elev p-3 text-sm" placeholder="Your submission" />
            <Button className="mt-3" disabled={body.trim().length < 20} onClick={() => sendChallenge({ data: { slug, body } }).then((result) => { setMessage(result.ok ? `${result.status}: ${result.feedback}` : result.error); return reload(); })}>Submit</Button>
            {message ? <p className="mt-2 text-sm">{message}</p> : null}
          </Card>
          <ul className="mt-4 space-y-2">
            {data.submissions.map((item) => (
              <li key={item.id} className="glass rounded-lg p-4 text-sm">
                <p>{item.status} · {item.feedback}</p>
                {(item.status === "auto_pass" || item.status === "approved") ? (
                  <button type="button" className="mt-2 text-primary" onClick={() => publishWork({ data: { id: item.id, published: !item.published } }).then(() => reload())}>{item.published ? "Unpublish from showcase" : "Publish to showcase"}</button>
                ) : null}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </Shell>
  );
}
