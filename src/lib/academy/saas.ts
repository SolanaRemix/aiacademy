/** Pure SaaS Factory rules. No database, no network, no payment provider. */

export const SAAS_TEMPLATES = [
  { key: "blank", label: "Blank application", checked: false, note: "A private project with a README. No app is generated." },
  { key: "ai-chat-saas", label: "AI Chat SaaS", checked: true, note: "Source files plus the in-academy runner. Not a separate deployment." },
  { key: "ai-agent-saas", label: "AI Agent SaaS", checked: false, note: "Scaffold only. Not build-verified." },
  { key: "ai-document-saas", label: "AI Document Analysis SaaS", checked: false, note: "Scaffold only. Not build-verified." },
  { key: "ai-knowledge-saas", label: "AI Knowledge Base SaaS", checked: false, note: "Scaffold only. Not build-verified." },
  { key: "ai-support-saas", label: "AI Customer Support SaaS", checked: false, note: "Scaffold only. Not build-verified." },
  { key: "ai-content-saas", label: "AI Content Creation SaaS", checked: false, note: "Scaffold only. Not build-verified." },
  { key: "ai-automation-saas", label: "AI Business Automation SaaS", checked: false, note: "Scaffold only. Not build-verified." },
  { key: "ai-compare-saas", label: "AI Model Comparison SaaS", checked: false, note: "Scaffold only. Not build-verified." },
  { key: "ai-dev-saas", label: "AI Developer Assistant SaaS", checked: false, note: "Scaffold only. Not build-verified." },
  { key: "ai-enterprise-saas", label: "AI Multi-Tenant Enterprise SaaS", checked: false, note: "Scaffold only. Not build-verified." },
] as const;

export const DEPLOY_TARGETS = ["vercel", "netlify", "github", "container"] as const;

const PATH_OK = /^[A-Za-z0-9][A-Za-z0-9._/-]{0,80}$/;

export function templateByKey(key: string) {
  return SAAS_TEMPLATES.find((item) => item.key === key) ?? null;
}

export function safePath(path: string): boolean {
  if (!PATH_OK.test(path) || path.includes("..") || path.startsWith("/") || path.endsWith("/")) return false;
  return true;
}

export function entitlementAllows(used: number, quota: number): { ok: boolean; reason: string } {
  if (!Number.isInteger(used) || used < 0) return { ok: false, reason: "Usage count is not valid." };
  if (!Number.isInteger(quota) || quota < 1) return { ok: false, reason: "Quota is not configured." };
  if (used >= quota) return { ok: false, reason: "Quota reached. No extra request was sent." };
  return { ok: true, reason: "Within the stored quota. This is not a payment." };
}

export function sourceChecked(files: { path: string }[]): boolean {
  const paths = new Set(files.map((file) => file.path));
  return ["README.md", "src/entitlements.ts", "src/schema.sql", "src/chat-contract.md"].every((path) => paths.has(path));
}

export function filesFor(template: string, name: string): { path: string; body: string }[] {
  const title = name.replace(/[^\w .'-]+/g, "").slice(0, 80) || "Untitled";
  if (template === "ai-chat-saas") {
    return [
      {
        path: "README.md",
        body: `# ${title}\n\nThis folder is source for an AI chat SaaS starter. It is not a deployment, not a live URL, and not a payment integration.\n\nThe academy runner stores messages for the signed-in owner and calls xAI only when that person presses Send. Quota is an academy counter, not a charge.\n\nTo run this outside the academy you need your own host, your own database, and your own provider key. None of those are included in this export.\n`,
      },
      {
        path: "src/entitlements.ts",
        body: `export function entitlementAllows(used: number, quota: number): { ok: boolean; reason: string } {\n  if (!Number.isInteger(used) || used < 0) return { ok: false, reason: "Usage count is not valid." };\n  if (!Number.isInteger(quota) || quota < 1) return { ok: false, reason: "Quota is not configured." };\n  if (used >= quota) return { ok: false, reason: "Quota reached. No extra request was sent." };\n  return { ok: true, reason: "Within the stored quota. This is not a payment." };\n}\n`,
      },
      {
        path: "src/schema.sql",
        body: `-- Educational schema for ${title}. The academy does not execute this file.\n-- Apply it yourself on a database you control.\ncreate table if not exists app_messages (\n  id serial primary key,\n  tenant_id text not null,\n  user_id text not null,\n  role text not null,\n  body text not null,\n  created_at timestamptz not null default now()\n);\ncreate index if not exists app_messages_tenant on app_messages (tenant_id, id desc);\n`,
      },
      {
        path: "src/chat-contract.md",
        body: `# Chat contract\n\nPOST /api/chat with the session cookie, not a tenant id from the browser alone.\nThe server checks the owner, counts today's successful calls, then calls the provider.\nToken counts are stored only when the provider returns them.\nA browser success message is not a subscription.\n`,
      },
    ];
  }
  const item = templateByKey(template);
  const label = item?.label ?? "Application";
  return [
    {
      path: "README.md",
      body: `# ${title}\n\nTemplate: ${label}.\n\nThis is a planning scaffold. It was not compiled, not tested as a running app, and not deployed. Do not describe it as a verified product.\n`,
    },
  ];
}

export function validHostname(host: string): boolean {
  return /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(host) && host.length <= 253;
}

export function unsafeIntegrationUrl(raw: string): string | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return "That URL could not be read.";
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return "Only http and https URLs are allowed.";
  if (url.username || url.password) return "Credentials in the URL are refused. The request was not sent.";
  if (/key|token|secret|password/i.test(url.search)) return "The query looks like a secret. The request was not sent.";
  return null;
}

export function priceNote(cents: number | null): string {
  if (cents === null) return "No amount was entered. No provider price was queried.";
  return "You entered this amount. No payment provider returned it, and no card was charged.";
}

export function usageWindow(now = new Date()): { start: string; end: string; label: string } {
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const d = now.getUTCDate();
  return {
    start: new Date(Date.UTC(y, m, d)).toISOString(),
    end: new Date(Date.UTC(y, m, d + 1)).toISOString(),
    label: "Today · UTC",
  };
}

export function sumTokens(rows: { prompt: number | null; completion: number | null }[]): { prompt: number | null; completion: number | null; note: string } {
  let prompt = 0;
  let completion = 0;
  let seen = false;
  for (const row of rows) {
    if (row.prompt === null && row.completion === null) continue;
    seen = true;
    prompt += row.prompt ?? 0;
    completion += row.completion ?? 0;
  }
  if (!seen) return { prompt: null, completion: null, note: "The provider did not return token counts. None were invented." };
  return { prompt, completion, note: "Sum of counts the provider returned. This is not a bill." };
}

export function deployDecision(target: string): { ok: boolean; status: "not_integrated"; detail: string } {
  if (!DEPLOY_TARGETS.includes(target as (typeof DEPLOY_TARGETS)[number])) {
    return { ok: false, status: "not_integrated", detail: "Unknown target. Nothing was deployed." };
  }
  return {
    ok: true,
    status: "not_integrated",
    detail: "No hosting credential is connected for student projects. No build was sent, no URL was issued, and no health check ran.",
  };
}
