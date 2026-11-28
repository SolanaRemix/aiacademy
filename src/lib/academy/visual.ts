export type Severity = "critical" | "high" | "medium" | "low" | "info";
export type Finding = { severity: Severity; code: string; message: string };
export type VNode = { id: string; kind: string; title: string; x: number; y: number; config: Record<string, string> };
export type VEdge = { id: string; from: string; to: string; port: "out" | "yes" | "no" | "a" | "b" | "done" | "body" };
export type Graph = { nodes: VNode[]; edges: VEdge[] };

export const XAI_CHAT_MODELS = ["grok-4.5", "grok-4.6", "grok-4.7", "grok-4.3", "grok-4.20-0309-reasoning", "grok-4.20-0309-non-reasoning"] as const;
export const XAI_CHAT = new Set<string>(XAI_CHAT_MODELS);

export const RUNNABLE = new Set([
  "chat_input", "grok_agent", "provider_model", "knowledge", "condition", "approval", "memory", "output",
  "http", "email", "web_search", "database", "schedule", "webhook", "loop", "parallel", "code",
  "openai", "gemini", "claude", "deepseek", "mistral",
]);
export const BLOCKED = new Set(["file_input", "api_event", "router", "comparison", "file_process", "connector", "delay"]);

const ID = /^[a-z0-9_-]{1,24}$/i;
const SECRET = /(sk-|api[_-]?key\s*[:=]|bearer\s+[a-z0-9]|xai-|postgres:\/\/|mongodb:\/\/)/i;

export const LIBRARY: { kind: string; title: string; group: string; runnable: boolean; note: string }[] = [
  { kind: "chat_input", title: "Chat input", group: "Input", runnable: true, note: "The text you type when you press Run. A saved schedule or webhook can start the same graph later, and neither fires when you only open the page." },
  { kind: "grok_agent", title: "Grok agent", group: "Model", runnable: true, note: "Calls a live xAI chat model. The default is grok-4.5." },
  { kind: "provider_model", title: "Provider model", group: "Model", runnable: true, note: "xAI models in the checked list run live. Other vendors run only when that server credential exists. No substitute text is stored." },
  { kind: "knowledge", title: "Knowledge retrieval", group: "Data", runnable: true, note: "Cosine rank on local-hash-embed-v1 vectors you own. Not a neural embedding." },
  { kind: "condition", title: "If / else", group: "Logic", runnable: true, note: "Routes on whether the previous text contains a phrase you set." },
  { kind: "approval", title: "Human approval", group: "Logic", runnable: true, note: "Pauses the run until you approve. Later model steps are not called." },
  { kind: "memory", title: "Prompt note", group: "Data", runnable: true, note: "Adds a note to the next prompt. It is not a separate memory database." },
  { kind: "output", title: "Text output", group: "Output", runnable: true, note: "The run result. It does not send email by itself." },
  { kind: "http", title: "HTTP request", group: "Tool", runnable: true, note: "Public https GET or POST only. Private hosts, localhost, and link-local addresses are refused." },
  { kind: "email", title: "Academy message", group: "Tool", runnable: true, note: "Delivers to an academy account with that email. External mail is stored as not delivered unless SMTP is configured." },
  { kind: "web_search", title: "Web search", group: "Tool", runnable: true, note: "One xAI web_search call on grok-4.5. Sources are the URLs the tool returned." },
  { kind: "database", title: "Your records", group: "Tool", runnable: true, note: "Get, put, list, or delete rows in your own record collection. Not raw SQL." },
  { kind: "schedule", title: "Schedule", group: "Input", runnable: true, note: "Stores an hourly-or-slower schedule. It runs when you press Run due. Opening the page does not call a model." },
  { kind: "webhook", title: "Webhook", group: "Input", runnable: true, note: "Creates a secret URL. A POST to it starts this workflow under your daily model cap." },
  { kind: "code", title: "JavaScript", group: "Tool", runnable: true, note: "Runs in QuickJS for at most 1.5 seconds. Python is refused. This is not Node." },
  { kind: "loop", title: "Loop", group: "Logic", runnable: true, note: "Repeats the body node at most 3 times, then follows done." },
  { kind: "parallel", title: "Parallel", group: "Logic", runnable: true, note: "Runs the A and B nodes together, at most two model calls, then follows done." },
  { kind: "openai", title: "OpenAI model", group: "Model", runnable: true, note: "Calls OpenAI only when OPENAI_API_KEY is set. Otherwise the run stops. Grok is not substituted." },
  { kind: "gemini", title: "Gemini model", group: "Model", runnable: true, note: "Calls Gemini only when GEMINI_API_KEY is set. Otherwise the run stops." },
  { kind: "claude", title: "Claude model", group: "Model", runnable: true, note: "Calls Anthropic only when ANTHROPIC_API_KEY is set. Otherwise the run stops." },
  { kind: "deepseek", title: "DeepSeek model", group: "Model", runnable: true, note: "Calls DeepSeek only when DEEPSEEK_API_KEY is set. Otherwise the run stops." },
  { kind: "mistral", title: "Mistral model", group: "Model", runnable: true, note: "Calls Mistral only when MISTRAL_API_KEY is set. Otherwise the run stops." },
];

function node(id: string, kind: string, title: string, y: number, config: Record<string, string> = {}): VNode {
  return { id, kind, title, x: 24, y, config };
}
function edge(id: string, from: string, to: string, port: VEdge["port"] = "out"): VEdge {
  return { id, from, to, port };
}

export function personalGraph(): Graph {
  return {
    nodes: [
      node("in", "chat_input", "Chat input", 16),
      node("agent", "grok_agent", "Personal assistant", 140, { instructions: "Use only the user message. If a fact is missing, say unknown. Do not claim you sent email or spent money." }),
      node("out", "output", "Reply", 280),
    ],
    edges: [edge("e1", "in", "agent"), edge("e2", "agent", "out")],
  };
}

export function researchTeamGraph(): Graph {
  return {
    nodes: [
      node("in", "chat_input", "Task", 16),
      node("research", "grok_agent", "Research", 120, { instructions: "Use only the task. If it is missing, say unknown. Do not invent sources." }),
      node("gate", "approval", "Human approval", 240),
      node("analyst", "grok_agent", "Analyst", 360, { instructions: "Analyze only the previous notes. Do not add facts." }),
      node("out", "output", "Report", 480),
    ],
    edges: [edge("e1", "in", "research"), edge("e2", "research", "gate"), edge("e3", "gate", "analyst"), edge("e4", "analyst", "out")],
  };
}

export function conditionGraph(): Graph {
  return {
    nodes: [
      node("in", "chat_input", "Chat input", 16),
      node("check", "condition", "Contains refund", 120, { contains: "refund" }),
      node("yes", "grok_agent", "Refund draft", 240, { instructions: "The user mentioned a refund. Draft a short reply from their message only. If the policy is not in the message, say unknown." }),
      node("no", "output", "No refund path", 240),
      node("out", "output", "Reply", 380),
    ],
    edges: [edge("e1", "in", "check"), edge("e2", "check", "yes", "yes"), edge("e3", "check", "no", "no"), edge("e4", "yes", "out")],
  };
}

export const TEMPLATES: { slug: string; name: string; category: string; description: string; limitations: string; permissions: string; graph: Graph }[] = [
  { slug: "personal-assistant", name: "Personal AI Assistant", category: "Personal Assistants", description: "One grok-4.5 agent that drafts from the chat input.", limitations: "No email, calendar, or tools. Cost is not supplied.", permissions: "Live model call to grok-4.5 when you press Run.", graph: personalGraph() },
  { slug: "web-research", name: "Web Research Assistant", category: "Research Agents", description: "A research instruction. It does not browse the web.", limitations: "No web search provider. It can only use the text you paste.", permissions: "One grok-4.5 call.", graph: personalGraph() },
  { slug: "coding-assistant", name: "Coding Assistant", category: "Coding Agents", description: "Drafts a plan. It does not execute code.", limitations: "The agent does not run code. JavaScript runs in the sandbox or a JavaScript node via QuickJS. Python is not bundled.", permissions: "One grok-4.5 call.", graph: { ...personalGraph(), nodes: personalGraph().nodes.map((item) => item.id === "agent" ? { ...item, title: "Coding assistant", config: { instructions: "Propose a plan. Do not claim code ran. If a command output is missing, say unknown." } } : item) } },
  { slug: "document-analyst", name: "Document Analyst", category: "Data Analysis", description: "Hash-vector retrieval on a collection you own, then a grok answer.", limitations: "local-hash-embed-v1 only. Not a neural embedding. You must set a collection id you own before Run.", permissions: "Reads your collection and may call grok-4.5.", graph: { nodes: [node("in", "chat_input", "Question", 16), node("notes", "knowledge", "Your notes", 120, { collectionId: "" }), node("agent", "grok_agent", "Analyst", 240, { instructions: "Answer only from the notes. If they are silent, say so." }), node("out", "output", "Answer", 360)], edges: [edge("e1", "in", "notes"), edge("e2", "notes", "agent"), edge("e3", "agent", "out")] } },
  { slug: "business-strategy", name: "Business Strategy Assistant", category: "Business Agents", description: "Drafts from the brief you type. It does not read your books.", limitations: "Not financial advice. No private data is attached.", permissions: "One grok-4.5 call.", graph: personalGraph() },
  { slug: "support-agent", name: "Customer Support Agent", category: "Customer Support", description: "Drafts a reply. A person must approve before a later step.", limitations: "It cannot send the reply.", permissions: "One model call, then a human pause.", graph: { nodes: [node("in", "chat_input", "Ticket", 16), node("agent", "grok_agent", "Support draft", 140, { instructions: "Draft a reply from the ticket only. If the policy is missing, say you must escalate. Do not claim the message was sent." }), node("gate", "approval", "Approve before any further step", 260), node("out", "output", "Draft", 380)], edges: [edge("e1", "in", "agent"), edge("e2", "agent", "gate"), edge("e3", "gate", "out")] } },
  { slug: "marketing-agent", name: "Marketing Content Agent", category: "Marketing Agents", description: "Drafts copy from your brief.", limitations: "No social network is connected.", permissions: "One grok-4.5 call.", graph: personalGraph() },
  { slug: "data-analysis", name: "Data Analysis Agent", category: "Data Analysis", description: "Comments on numbers you paste. It does not query a warehouse.", limitations: "No database connector.", permissions: "One grok-4.5 call.", graph: personalGraph() },
  { slug: "knowledge-base", name: "Knowledge Base Assistant", category: "Education", description: "Ranks a collection you own with local-hash-embed-v1.", limitations: "Not a neural embedding. You must set a collection id you own.", permissions: "Your collection. No model call on this template.", graph: { nodes: [node("in", "chat_input", "Question", 16), node("notes", "knowledge", "Your notes", 120, { collectionId: "" }), node("out", "output", "Notes or silence", 240)], edges: [edge("e1", "in", "notes"), edge("e2", "notes", "out")] } },
  { slug: "research-team", name: "Multi-Agent Research Team", category: "Multi-Agent Systems", description: "Research, then a required approval, then an analyst.", limitations: "Sequential. The second model call does not run until you approve. Budget is 4 model calls.", permissions: "Up to two grok-4.5 calls.", graph: researchTeamGraph() },
  { slug: "software-team", name: "Software Development Team", category: "Developer Tools", description: "A planner and a reviewer with a human gate.", limitations: "Does not run student code or open a pull request.", permissions: "Up to two grok-4.5 calls after approval.", graph: researchTeamGraph() },
  { slug: "automation-team", name: "AI Business Automation Team", category: "Productivity", description: "A text team. It is not n8n, Make, Zapier, or Power Automate.", limitations: "No external automation product is connected.", permissions: "Model calls only after approval.", graph: researchTeamGraph() },
];

export function parseClientGraph(value: unknown): Graph {
  if (!value || typeof value !== "object") throw new Error("Invalid input");
  const raw = value as { nodes?: unknown; edges?: unknown };
  if (!Array.isArray(raw.nodes) || !Array.isArray(raw.edges)) throw new Error("Invalid input");
  if (raw.nodes.length > 12 || raw.edges.length > 24) throw new Error("Invalid input");
  const nodes: VNode[] = raw.nodes.map((item) => {
    const row = item as Partial<VNode>;
    if (typeof row.id !== "string" || typeof row.kind !== "string" || typeof row.title !== "string") throw new Error("Invalid input");
    const config: Record<string, string> = {};
    if (row.config && typeof row.config === "object") {
      for (const [key, entry] of Object.entries(row.config)) {
        if (typeof entry !== "string" || key.length > 40 || entry.length > 4000) throw new Error("Invalid input");
        config[key] = entry;
      }
    }
    const x = Number(row.x);
    const y = Number(row.y);
    return {
      id: row.id.slice(0, 24),
      kind: row.kind.slice(0, 40),
      title: row.title.slice(0, 80),
      x: Number.isFinite(x) ? Math.max(-2000, Math.min(4000, x)) : 24,
      y: Number.isFinite(y) ? Math.max(-2000, Math.min(4000, y)) : 24,
      config,
    };
  });
  const edges: VEdge[] = raw.edges.map((item) => {
    const row = item as Partial<VEdge>;
    if (typeof row.id !== "string" || typeof row.from !== "string" || typeof row.to !== "string") throw new Error("Invalid input");
    const port = row.port === "yes" || row.port === "no" || row.port === "a" || row.port === "b" || row.port === "done" || row.port === "body" ? row.port : "out";
    return { id: row.id.slice(0, 24), from: row.from.slice(0, 24), to: row.to.slice(0, 24), port };
  });
  return { nodes, edges };
}

export function reviewGraph(graph: Graph): { blocked: boolean; findings: Finding[] } {
  const findings: Finding[] = [];
  if (!graph.nodes.length) findings.push({ severity: "high", code: "empty", message: "The graph has no nodes." });
  if (graph.nodes.length > 12) findings.push({ severity: "high", code: "size", message: "Use at most 12 nodes." });
  const ids = new Set<string>();
  for (const item of graph.nodes) {
    if (!ID.test(item.id) || ids.has(item.id)) findings.push({ severity: "high", code: "id", message: `Node id “${item.id}” is missing or duplicated.` });
    ids.add(item.id);
    if (BLOCKED.has(item.kind)) findings.push({ severity: "critical", code: "not_integrated", message: `${item.title || item.kind} is not integrated. Remove it before run or publish.` });
    else if (!RUNNABLE.has(item.kind)) findings.push({ severity: "critical", code: "unknown", message: `Unknown node type ${item.kind}.` });
    for (const value of Object.values(item.config)) {
      if (SECRET.test(value)) findings.push({ severity: "critical", code: "secret", message: "A node config looks like a secret. Remove it. Keys are not stored in the graph." });
    }
    if (item.kind === "grok_agent" && !(item.config.instructions || "").trim()) findings.push({ severity: "high", code: "instructions", message: `${item.title || "Agent"} has no instructions.` });
    if (item.kind === "knowledge" && !(item.config.collectionId || "").trim()) findings.push({ severity: "medium", code: "collection", message: "Knowledge retrieval needs a collection id you own before it can retrieve." });
    if (item.kind === "condition" && !(item.config.contains || "").trim()) findings.push({ severity: "high", code: "condition", message: "The condition needs a phrase to look for." });
  }
  const inputs = graph.nodes.filter((item) => item.kind === "chat_input");
  const outputs = graph.nodes.filter((item) => item.kind === "output");
  if (inputs.length !== 1) findings.push({ severity: "high", code: "input", message: "The graph needs exactly one chat input." });
  if (outputs.length < 1) findings.push({ severity: "high", code: "output", message: "The graph needs a text output." });
  for (const link of graph.edges) {
    if (!ids.has(link.from) || !ids.has(link.to)) findings.push({ severity: "high", code: "edge", message: "An edge points at a missing node." });
    if (link.from === link.to) findings.push({ severity: "critical", code: "cycle", message: "A node cannot connect to itself." });
  }
  const outs = new Map<string, number>();
  for (const link of graph.edges) outs.set(`${link.from}:${link.port}`, (outs.get(`${link.from}:${link.port}`) ?? 0) + 1);
  for (const [key, count] of outs) if (count > 1) findings.push({ severity: "high", code: "fanout", message: `${key} already has an edge. Each port can connect once. Parallel uses A and B.` });
  findings.push({ severity: "info", code: "budget", message: "A run may call a live model at most 4 times. Cost is not invented." });
  if (hasCycle(graph)) findings.push({ severity: "critical", code: "cycle", message: "The graph has a cycle. Use a loop node, which is capped at 3 passes." });
  for (const item of graph.nodes) {
    if (item.kind === "loop" && !graph.edges.some((link) => link.from === item.id && (link.port === "body" || link.port === "out"))) {
      findings.push({ severity: "high", code: "loop", message: "A loop needs a body connection." });
    }
    if (item.kind === "parallel" && (!graph.edges.some((link) => link.from === item.id && link.port === "a") || !graph.edges.some((link) => link.from === item.id && link.port === "b"))) {
      findings.push({ severity: "high", code: "parallel", message: "Parallel needs both an A and a B connection." });
    }
    if (item.kind === "http" && !(item.config.url || "").trim()) findings.push({ severity: "medium", code: "url", message: "HTTP needs a public URL before it can run." });
    if (["openai", "gemini", "claude", "deepseek", "mistral"].includes(item.kind) && !(item.config.model || "").trim()) {
      findings.push({ severity: "medium", code: "model", message: `${item.title} needs a model id from that provider. None will be guessed.` });
    }
  }
  const rank: Record<Severity, number> = { critical: 0, high: 1, medium: 2, low: 3, info: 4 };
  const blocked = findings.some((item) => rank[item.severity] <= 1);
  return { blocked, findings };
}

function hasCycle(graph: Graph): boolean {
  const next = new Map<string, string[]>();
  for (const link of graph.edges) {
    const list = next.get(link.from) ?? [];
    list.push(link.to);
    next.set(link.from, list);
  }
  const state = new Map<string, number>();
  function walk(id: string): boolean {
    const mark = state.get(id) ?? 0;
    if (mark === 1) return true;
    if (mark === 2) return false;
    state.set(id, 1);
    for (const target of next.get(id) ?? []) if (walk(target)) return true;
    state.set(id, 2);
    return false;
  }
  return graph.nodes.some((item) => walk(item.id));
}

export type Step =
  | { action: "call"; nodeId: string; system: string; prompt: string; provider: string; model: string }
  | { action: "pause"; nodeId: string }
  | { action: "finish"; nodeId: string; output: string }
  | { action: "pass"; nodeId: string; output: string; status: string }
  | { action: "tool"; nodeId: string; tool: string }
  | { action: "loop"; nodeId: string; times: number }
  | { action: "parallel"; nodeId: string }
  | { action: "fail"; nodeId: string; error: string };

export function portsFor(kind: string): VEdge["port"][] {
  if (kind === "condition") return ["yes", "no"];
  if (kind === "parallel") return ["a", "b", "done"];
  if (kind === "loop") return ["body", "done"];
  return ["out"];
}

export function firstNode(graph: Graph): VNode | null {
  return graph.nodes.find((item) => item.kind === "chat_input") ?? null;
}

export function successor(graph: Graph, id: string, port: VEdge["port"]): VNode | null {
  const link = graph.edges.find((item) => item.from === id && item.port === port);
  if (!link) return null;
  return graph.nodes.find((item) => item.id === link.to) ?? null;
}

export function stepNode(graph: Graph, current: VNode, text: string, approved: string[], calls: number): Step {
  if (BLOCKED.has(current.kind) || !RUNNABLE.has(current.kind)) return { action: "fail", nodeId: current.id, error: `${current.kind} is not integrated. The run stopped.` };
  if (current.kind === "chat_input" || current.kind === "memory") {
    const output = current.kind === "memory" && current.config.note ? `${text}\n\nNote:\n${current.config.note}` : text;
    const next = successor(graph, current.id, "out");
    if (!next) return { action: "fail", nodeId: current.id, error: "This node has no outgoing connection." };
    return { action: "pass", nodeId: current.id, output, status: "finished" };
  }
  if (current.kind === "condition") {
    const phrase = (current.config.contains || "").toLowerCase();
    const port = text.toLowerCase().includes(phrase) ? "yes" : "no";
    const next = successor(graph, current.id, port);
    if (!next) return { action: "fail", nodeId: current.id, error: `No ${port} connection.` };
    return { action: "pass", nodeId: current.id, output: text, status: port };
  }
  if (current.kind === "approval") {
    if (!approved.includes(current.id)) return { action: "pause", nodeId: current.id };
    return { action: "pass", nodeId: current.id, output: text, status: "finished" };
  }
  if (current.kind === "knowledge") {
    return { action: "pass", nodeId: current.id, output: text, status: "retrieve" };
  }
  if (current.kind === "output") return { action: "finish", nodeId: current.id, output: text };
  if (["http", "email", "web_search", "database", "schedule", "webhook", "code"].includes(current.kind)) {
    return { action: "tool", nodeId: current.id, tool: current.kind };
  }
  if (current.kind === "loop") {
    const times = Math.min(3, Math.max(1, Number(current.config.times) || 1));
    return { action: "loop", nodeId: current.id, times };
  }
  if (current.kind === "parallel") return { action: "parallel", nodeId: current.id };
  if (calls >= 4) return { action: "fail", nodeId: current.id, error: "Model step budget is 4. This step was not called." };
  return modelCall(current, text);
}

const BRAND: Record<string, string> = { openai: "openai", gemini: "google", claude: "anthropic", deepseek: "deepseek", mistral: "mistral" };

function modelCall(current: VNode, text: string): Step {
  const branded = BRAND[current.kind];
  const provider = current.kind === "grok_agent" ? "xai" : branded || current.config.provider || "xai";
  const model = current.kind === "grok_agent" ? (current.config.model || "grok-4.5") : (current.config.model || (provider === "xai" ? "grok-4.5" : ""));
  if (provider === "xai" && !XAI_CHAT.has(model)) return { action: "fail", nodeId: current.id, error: `${model || "That model"} is not in the live xAI chat list. No substitute was generated.` };
  if (provider !== "xai" && !model.trim()) return { action: "fail", nodeId: current.id, error: "Set a model id from that provider's documentation. No name was guessed, and Grok was not substituted." };
  const system = current.config.instructions || "Use only the user text. If it is missing, say unknown.";
  return { action: "call", nodeId: current.id, system, prompt: text, provider, model };
}

export function advance(graph: Graph, nodeId: string, port: VEdge["port"] = "out"): VNode | null {
  return successor(graph, nodeId, port);
}
