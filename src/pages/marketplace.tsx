import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Badge, Button, Card, Empty, Field, PageHeader, inputClass } from "@/components/ui";
import { getMarketplace, installMarketListing, previewMarketListing, rateMarketListing, reviewMarketListing } from "@/lib/academy/fns";
import { Frame } from "@/pages/engineering";

type Market = Awaited<ReturnType<typeof getMarketplace>>;

export function MarketplacePage() {
  return (
    <Frame>
      <MarketDesk />
    </Frame>
  );
}

function MarketDesk() {
  const navigate = useNavigate();
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [q, setQ] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [paidOnly, setPaidOnly] = useState(false);
  const [data, setData] = useState<Market | null>(null);
  const [preview, setPreview] = useState<Awaited<ReturnType<typeof previewMarketListing>> | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");

  function load(next?: Partial<{ category: string; level: string; q: string; verifiedOnly: boolean; paidOnly: boolean }>) {
    const filter = { category, level, q, verifiedOnly, paidOnly, ...next };
    getMarketplace({ data: filter }).then(setData).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Could not load the marketplace."));
  }

  useEffect(() => { load(); }, []);

  return (
    <>
      <PageHeader kicker="Agent marketplace" title="Install a private copy." lede="Official templates are free and not marked verified. Paid marketplace listings stay off. Plan changes are confirmation orders, not card charges." />
      {message ? <p className="mb-3 text-sm text-muted">{message}</p> : null}
      <Card className="mb-4">
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Search"><input className={inputClass} value={q} onChange={(event) => setQ(event.target.value)} /></Field>
          <Field label="Category"><input className={inputClass} value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Research Agents" /></Field>
          <Field label="Level">
            <select className={inputClass} value={level} onChange={(event) => setLevel(event.target.value)}>
              <option value="">Any</option>
              <option value="beginner">Beginner</option>
              <option value="advanced">Advanced</option>
            </select>
          </Field>
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={verifiedOnly} onChange={(event) => setVerifiedOnly(event.target.checked)} /> Verified only</label>
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={paidOnly} onChange={(event) => setPaidOnly(event.target.checked)} /> Paid only</label>
        </div>
        <Button type="button" className="mt-3" variant="ghost" onClick={() => load()}>Apply filters</Button>
        {data ? <p className="mt-3 text-sm text-muted">{data.paid} {data.ratings}</p> : null}
      </Card>
      {data?.paidOnly ? <Empty title="No paid catalog" body="Marketplace listings stay free. A paid listing is not offered, and no price is invented." /> : null}
      {data && !data.paidOnly && data.listings.length === 0 ? <Empty title="No listings match" body={verifiedOnly ? "No listing is verified yet, so this filter is empty on purpose." : "Try another category or clear the search."} /> : null}
      <div className="grid gap-3 md:grid-cols-2">
        {data?.listings.map((item) => (
          <Card key={item.slug} tone="cyan">
            <div className="flex flex-wrap gap-2">
              <Badge tone="accent">{item.category}</Badge>
              <Badge>{item.level}</Badge>
              <Badge tone={item.verified ? "ok" : "warn"}>{item.verified ? "Verified" : "Not verified"}</Badge>
              <Badge>Free</Badge>
            </div>
            <h2 className="mt-2 text-lg">{item.name}</h2>
            <p className="mt-1 text-sm text-muted">{item.description}</p>
            <p className="mt-2 text-sm">Installs: {item.installs}. {item.reviews > 0 && item.average != null ? `Rating ${item.average.toFixed(1)} from ${item.reviews} review${item.reviews === 1 ? "" : "s"}.` : "No reviews yet."}</p>
            <p className="mt-2 text-sm text-muted">{item.limitations}</p>
            <p className="mt-1 text-xs text-muted">{item.permissions}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button type="button" variant="ghost" onClick={() => previewMarketListing({ data: item.slug }).then((row) => setPreview(row))}>Preview</Button>
              <Button type="button" onClick={() => installMarketListing({ data: item.slug }).then((result) => {
                if (!result.ok) return setMessage(result.error);
                setMessage(result.note);
                navigate({ to: "/academy/ai-agents/visual", search: { flow: result.workflowId } });
              }).catch((reason: unknown) => setMessage(reason instanceof Error ? reason.message : "Sign in to install a private copy."))}>Install</Button>
            </div>
          </Card>
        ))}
      </div>
      {preview ? (
        <Card className="mt-4" tone="violet">
          <h2 className="text-lg">{preview.name}</h2>
          <p className="mt-1 text-sm text-muted">{preview.limitations}</p>
          <p className="mt-2 text-sm">Security: {preview.review.blocked ? "blocked" : "no critical or high findings"}. Verified: {preview.verified ? "yes" : "no"}.</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
            {preview.graph.nodes.map((node) => <li key={node.id}>{node.title} · {node.kind}</li>)}
          </ol>
        </Card>
      ) : null}
      <Card className="mt-4">
          <h2 className="text-lg">Review a listing you installed</h2>
          <p className="mt-1 text-sm text-muted">The server rejects a review until an install row exists for your account.</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <Field label="Slug"><input className={inputClass} id="review-slug" /></Field>
            <Field label="Rating 1–5"><input className={inputClass} type="number" min={1} max={5} value={rating} onChange={(event) => setRating(Number(event.target.value))} /></Field>
            <Field label="What happened"><input className={inputClass} value={body} onChange={(event) => setBody(event.target.value)} /></Field>
          </div>
          <Button type="button" className="mt-3" variant="ghost" onClick={() => {
            const slug = (document.getElementById("review-slug") as HTMLInputElement | null)?.value ?? "";
            rateMarketListing({ data: { slug, rating, body } }).then((result) => {
              setMessage(result.ok ? "Review stored." : result.error);
              if (result.ok) load();
            });
          }}>Save review</Button>
        </Card>
      {data?.pending.length ? (
        <Card className="mt-4" tone="orange">
          <h2 className="text-lg">Pending review</h2>
          <ul className="mt-2 space-y-2 text-sm">
            {data.pending.map((item) => (
              <li key={item.slug} className="flex flex-wrap items-center gap-2">
                <span>{item.name} · {item.slug}</span>
                <Button type="button" onClick={() => reviewMarketListing({ data: { slug: item.slug, decision: "published" } }).then((result) => { setMessage(result.ok ? "Published. It is still not verified." : result.error); load(); })}>Publish</Button>
                <Button type="button" variant="danger" onClick={() => reviewMarketListing({ data: { slug: item.slug, decision: "rejected" } }).then((result) => { setMessage(result.ok ? "Rejected." : result.error); load(); })}>Reject</Button>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}
      {data?.mine.length ? (
        <Card className="mt-4">
          <h2 className="text-lg">Your submissions</h2>
          <ul className="mt-2 text-sm">{data.mine.map((item) => <li key={item.slug}>{item.name} · {item.status}</li>)}</ul>
        </Card>
      ) : null}
    </>
  );
}
