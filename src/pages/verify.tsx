import { useEffect, useState } from "react";
import { Shell } from "@/components/shell";
import { Badge, Card, PageHeader, Skeleton } from "@/components/ui";
import { lookupCertificate } from "@/lib/academy/fns";

export function VerifyPage({ number }: { number: string }) {
  const [data, setData] = useState<Awaited<ReturnType<typeof lookupCertificate>> | null>(null);
  useEffect(() => { lookupCertificate({ data: number }).then(setData).catch(() => setData({ found: false })); }, [number]);
  return (
    <Shell>
      <PageHeader kicker="Public verification" title="Certificate check" lede="This page confirms whether a number was issued by GODS AI Academy and has not been revoked." />
      {!data ? <Skeleton /> : !data.found ? (
        <Card><p>No certificate matches {number}.</p></Card>
      ) : (
        <Card>
          <Badge tone={data.authentic ? "ok" : "warn"}>{data.authentic ? "Authentic" : data.status}</Badge>
          <h2 className="mt-3 text-2xl">{data.title}</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div><dt className="text-faint">Holder</dt><dd>{data.holder}</dd></div>
            <div><dt className="text-faint">Number</dt><dd className="tabular-nums">{data.number}</dd></div>
            <div><dt className="text-faint">Issued</dt><dd>{data.issuedAt}</dd></div>
            <div><dt className="text-faint">Level</dt><dd>{data.level}</dd></div>
            <div><dt className="text-faint">Curriculum / assessment</dt><dd>{data.curriculum} / {data.assessment}</dd></div>
            <div><dt className="text-faint">Issuer</dt><dd>{data.issuer}</dd></div>
          </dl>
          <p className="mt-4 text-sm text-muted">{data.notice}</p>
        </Card>
      )}
    </Shell>
  );
}
