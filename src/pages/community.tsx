import { useEffect, useState } from "react";
import { Shell } from "@/components/shell";
import { Button, Card, Field, PageHeader, Skeleton, inputClass } from "@/components/ui";
import { addPost, blockAuthor, flagPost, getCommunity, moderatePost } from "@/lib/academy/fns";
import { ActivityFeed } from "@/pages/v11";
import { SignedIn } from "@/lib/auth/gates";

export function CommunityPage() {
  const [posts, setPosts] = useState<Awaited<ReturnType<typeof getCommunity>> | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  function reload() { return getCommunity().then(setPosts); }
  useEffect(() => { reload().catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load.")); }, []);
  return (
    <Shell>
      <PageHeader title="Community" lede="Course questions and project notes. Moderators can hide a post. You can report or block." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <SignedIn>
        <Card className="mb-4">
          <div className="grid gap-3">
            <Field label="Title"><input className={inputClass} value={title} onChange={(event) => setTitle(event.target.value)} /></Field>
            <Field label="Note"><textarea className={inputClass} value={body} onChange={(event) => setBody(event.target.value)} /></Field>
            <Button onClick={() => addPost({ data: { title, body } }).then(() => { setTitle(""); setBody(""); return reload(); }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not post."))}>Post</Button>
          </div>
        </Card>
      </SignedIn>
      {!posts ? <Skeleton /> : (
        <ul className="space-y-3">
          {posts.map((post) => (
            <li key={post.id}>
              <Card>
                <h2 className="text-lg">{post.title}</h2>
                <p className="text-xs text-faint">{post.author_name}{post.course_slug ? ` · ${post.course_slug}` : ""}</p>
                <p className="mt-2 text-sm whitespace-pre-wrap">{post.body}</p>
                <SignedIn>
                  <div className="mt-3 flex flex-wrap gap-3 text-sm">
                    <button type="button" className="text-muted" onClick={() => flagPost({ data: { id: post.id, reason: "Needs moderator review" } })}>Report</button>
                    <button type="button" className="text-muted" onClick={() => blockAuthor({ data: post.user_id }).then(() => reload())}>Block</button>
                    <button type="button" className="text-muted" onClick={() => moderatePost({ data: post.id }).then(() => reload()).catch(() => undefined)}>Hide if I moderate</button>
                  </div>
                </SignedIn>
              </Card>
            </li>
          ))}
        </ul>
      )}
      <ActivityFeed />
    </Shell>
  );
}

export function NewsPage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof import("@/lib/academy/fns").getNews>> | null>(null);
  useEffect(() => {
    import("@/lib/academy/fns").then(({ getNews }) => getNews().then(setData));
  }, []);
  return (
    <Shell>
      <PageHeader title="AI news and updates" lede="Editorial notes from the academy, plus documentation excerpts an administrator has published. A fetch is not a curriculum change." />
      {!data ? <Skeleton /> : (
        <div className="space-y-3">
          {data.notes.map((note) => (
            <Card key={note.id}><p className="text-xs text-faint">{note.published_on}</p><h2 className="mt-1 text-lg">{note.title}</h2><p className="mt-2 text-sm text-muted">{note.body}</p></Card>
          ))}
          {data.updates.map((update) => (
            <Card key={update.id}><p className="text-xs text-accent">{update.status} · {update.pipeline}</p><h2 className="mt-1 text-lg">{update.source_url}</h2><p className="mt-2 text-sm text-muted">{update.summary}</p></Card>
          ))}
          {data.health.map((row) => <Card key={row.provider}><p className="text-sm">Provider {row.provider}: {row.status}. {row.detail}</p></Card>)}
        </div>
      )}
    </Shell>
  );
}

export function ModelsPage() {
  const [rows, setRows] = useState<Awaited<ReturnType<typeof import("@/lib/academy/fns").getModels>> | null>(null);
  const [provider, setProvider] = useState("All");
  const [query, setQuery] = useState("");
  useEffect(() => { import("@/lib/academy/fns").then(({ getModels }) => getModels().then(setRows)); }, []);
  const providers = ["All", ...new Set((rows ?? []).map((row) => row.provider))];
  const visible = (rows ?? []).filter((row) => (provider === "All" || row.provider === provider) && `${row.name} ${row.family} ${row.notes}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <Shell>
      <PageHeader kicker="Registry" title="AI model center" lede="Each row has a source URL, a verification status, and a last-reviewed date. Prices and context windows are intentionally not copied here." />
      <input className="mb-3 min-h-11 w-full max-w-sm rounded-md border border-line bg-elev px-3 text-sm" placeholder="Filter" value={query} onChange={(event) => setQuery(event.target.value)} />
      <div className="mb-4 flex flex-wrap gap-2">{providers.map((item) => <button key={item} type="button" className="min-h-11 rounded-md bg-surface-2 px-3 text-sm" onClick={() => setProvider(item)}>{item}</button>)}</div>
      {!rows ? <Skeleton /> : (
        <div className="space-y-3">
          {visible.map((model) => (
            <Card key={model.id}>
              <p className="text-xs tracking-widest text-accent uppercase">{model.provider}</p>
              <h2 className="mt-1 text-lg">{model.name}</h2>
              <p className="text-sm text-muted">Identifier {model.identifier} · {model.family}</p>
              <dl className="mt-3 grid gap-2 text-sm md:grid-cols-2">
                <div><dt className="text-faint">Status</dt><dd>{model.status}</dd></div>
                <div><dt className="text-faint">Verification</dt><dd>{model.verification_status} · {model.last_verified}</dd></div>
                <div><dt className="text-faint">Input / output</dt><dd>{model.input_modalities} → {model.output_modalities}</dd></div>
                <div><dt className="text-faint">Tools / structure</dt><dd>{model.tool_calling}; {model.structured_output}</dd></div>
                <div><dt className="text-faint">API</dt><dd>{model.api_available}</dd></div>
                <div><dt className="text-faint">Context / price</dt><dd>{model.context_note} {model.pricing_note}</dd></div>
              </dl>
              <p className="mt-3 text-sm text-muted">{model.notes}</p>
              <a className="mt-2 inline-block text-sm text-primary" href={model.doc_url}>Official documentation</a>
            </Card>
          ))}
        </div>
      )}
    </Shell>
  );
}
