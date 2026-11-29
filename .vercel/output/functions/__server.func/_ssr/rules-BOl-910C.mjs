import { r as __exportAll } from "../_runtime.mjs";
import { c as __exportAll$1 } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rules-BOl-910C.js
var rules_BOl_910C_exports = /* @__PURE__ */ __exportAll({
	A: () => usernameFrom,
	B: () => personalGraph,
	C: () => nextStreak,
	D: () => promptStructure,
	E: () => planAllows,
	F: () => XAI_CHAT,
	H: () => reviewGraph,
	I: () => XAI_CHAT_MODELS,
	L: () => advance,
	M: () => utcDay,
	N: () => LIBRARY,
	O: () => recommendPath,
	P: () => TEMPLATES,
	R: () => firstNode,
	S: () => levelForXp,
	T: () => periodBounds,
	U: () => stepNode,
	V: () => portsFor,
	_: () => dailyPick,
	a: () => COLLEGES,
	b: () => gradeAnswers,
	c: () => STAFF_ROLES,
	d: () => canPerform,
	f: () => certificateNumber,
	g: () => completionAward,
	h: () => comparisonVerdict,
	i: () => CHALLENGE_SCHOOL,
	j: () => usernameOk,
	k: () => rules_exports,
	l: () => STREAK_MILESTONES,
	m: () => checkSubmission,
	n: () => BATTLES,
	o: () => QUALIFYING_ACTIVITIES,
	p: () => certificateStudentAction,
	r: () => CERTS,
	s: () => RUBRIC_VERSION,
	t: () => ACHIEVEMENTS,
	u: () => XP_POLICY,
	v: () => eligibilityGaps,
	w: () => passedScore,
	x: () => ledgerKey,
	y: () => examWindowClosed,
	z: () => parseClientGraph
});
var XAI_CHAT_MODELS = [
	"grok-4.5",
	"grok-4.6",
	"grok-4.7",
	"grok-4.3",
	"grok-4.20-0309-reasoning",
	"grok-4.20-0309-non-reasoning"
];
var XAI_CHAT = new Set(XAI_CHAT_MODELS);
var RUNNABLE = /* @__PURE__ */ new Set([
	"chat_input",
	"grok_agent",
	"provider_model",
	"knowledge",
	"condition",
	"approval",
	"memory",
	"output",
	"http",
	"email",
	"web_search",
	"database",
	"schedule",
	"webhook",
	"loop",
	"parallel",
	"code",
	"openai",
	"gemini",
	"claude",
	"deepseek",
	"mistral"
]);
var BLOCKED = /* @__PURE__ */ new Set([
	"file_input",
	"api_event",
	"router",
	"comparison",
	"file_process",
	"connector",
	"delay"
]);
var ID = /^[a-z0-9_-]{1,24}$/i;
var SECRET = /(sk-|api[_-]?key\s*[:=]|bearer\s+[a-z0-9]|xai-|postgres:\/\/|mongodb:\/\/)/i;
var LIBRARY = [
	{
		kind: "chat_input",
		title: "Chat input",
		group: "Input",
		runnable: true,
		note: "The text you type when you press Run. A saved schedule or webhook can start the same graph later, and neither fires when you only open the page."
	},
	{
		kind: "grok_agent",
		title: "Grok agent",
		group: "Model",
		runnable: true,
		note: "Calls a live xAI chat model. The default is grok-4.5."
	},
	{
		kind: "provider_model",
		title: "Provider model",
		group: "Model",
		runnable: true,
		note: "xAI models in the checked list run live. Other vendors run only when that server credential exists. No substitute text is stored."
	},
	{
		kind: "knowledge",
		title: "Knowledge retrieval",
		group: "Data",
		runnable: true,
		note: "Cosine rank on local-hash-embed-v1 vectors you own. Not a neural embedding."
	},
	{
		kind: "condition",
		title: "If / else",
		group: "Logic",
		runnable: true,
		note: "Routes on whether the previous text contains a phrase you set."
	},
	{
		kind: "approval",
		title: "Human approval",
		group: "Logic",
		runnable: true,
		note: "Pauses the run until you approve. Later model steps are not called."
	},
	{
		kind: "memory",
		title: "Prompt note",
		group: "Data",
		runnable: true,
		note: "Adds a note to the next prompt. It is not a separate memory database."
	},
	{
		kind: "output",
		title: "Text output",
		group: "Output",
		runnable: true,
		note: "The run result. It does not send email by itself."
	},
	{
		kind: "http",
		title: "HTTP request",
		group: "Tool",
		runnable: true,
		note: "Public https GET or POST only. Private hosts, localhost, and link-local addresses are refused."
	},
	{
		kind: "email",
		title: "Academy message",
		group: "Tool",
		runnable: true,
		note: "Delivers to an academy account with that email. External mail is stored as not delivered unless SMTP is configured."
	},
	{
		kind: "web_search",
		title: "Web search",
		group: "Tool",
		runnable: true,
		note: "One xAI web_search call on grok-4.5. Sources are the URLs the tool returned."
	},
	{
		kind: "database",
		title: "Your records",
		group: "Tool",
		runnable: true,
		note: "Get, put, list, or delete rows in your own record collection. Not raw SQL."
	},
	{
		kind: "schedule",
		title: "Schedule",
		group: "Input",
		runnable: true,
		note: "Stores an hourly-or-slower schedule. It runs when you press Run due. Opening the page does not call a model."
	},
	{
		kind: "webhook",
		title: "Webhook",
		group: "Input",
		runnable: true,
		note: "Creates a secret URL. A POST to it starts this workflow under your daily model cap."
	},
	{
		kind: "code",
		title: "JavaScript",
		group: "Tool",
		runnable: true,
		note: "Runs in QuickJS for at most 1.5 seconds. Python is refused. This is not Node."
	},
	{
		kind: "loop",
		title: "Loop",
		group: "Logic",
		runnable: true,
		note: "Repeats the body node at most 3 times, then follows done."
	},
	{
		kind: "parallel",
		title: "Parallel",
		group: "Logic",
		runnable: true,
		note: "Runs the A and B nodes together, at most two model calls, then follows done."
	},
	{
		kind: "openai",
		title: "OpenAI model",
		group: "Model",
		runnable: true,
		note: "Calls OpenAI only when OPENAI_API_KEY is set. Otherwise the run stops. Grok is not substituted."
	},
	{
		kind: "gemini",
		title: "Gemini model",
		group: "Model",
		runnable: true,
		note: "Calls Gemini only when GEMINI_API_KEY is set. Otherwise the run stops."
	},
	{
		kind: "claude",
		title: "Claude model",
		group: "Model",
		runnable: true,
		note: "Calls Anthropic only when ANTHROPIC_API_KEY is set. Otherwise the run stops."
	},
	{
		kind: "deepseek",
		title: "DeepSeek model",
		group: "Model",
		runnable: true,
		note: "Calls DeepSeek only when DEEPSEEK_API_KEY is set. Otherwise the run stops."
	},
	{
		kind: "mistral",
		title: "Mistral model",
		group: "Model",
		runnable: true,
		note: "Calls Mistral only when MISTRAL_API_KEY is set. Otherwise the run stops."
	}
];
function node(id, kind, title, y, config = {}) {
	return {
		id,
		kind,
		title,
		x: 24,
		y,
		config
	};
}
function edge(id, from, to, port = "out") {
	return {
		id,
		from,
		to,
		port
	};
}
function personalGraph() {
	return {
		nodes: [
			node("in", "chat_input", "Chat input", 16),
			node("agent", "grok_agent", "Personal assistant", 140, { instructions: "Use only the user message. If a fact is missing, say unknown. Do not claim you sent email or spent money." }),
			node("out", "output", "Reply", 280)
		],
		edges: [edge("e1", "in", "agent"), edge("e2", "agent", "out")]
	};
}
function researchTeamGraph() {
	return {
		nodes: [
			node("in", "chat_input", "Task", 16),
			node("research", "grok_agent", "Research", 120, { instructions: "Use only the task. If it is missing, say unknown. Do not invent sources." }),
			node("gate", "approval", "Human approval", 240),
			node("analyst", "grok_agent", "Analyst", 360, { instructions: "Analyze only the previous notes. Do not add facts." }),
			node("out", "output", "Report", 480)
		],
		edges: [
			edge("e1", "in", "research"),
			edge("e2", "research", "gate"),
			edge("e3", "gate", "analyst"),
			edge("e4", "analyst", "out")
		]
	};
}
var TEMPLATES = [
	{
		slug: "personal-assistant",
		name: "Personal AI Assistant",
		category: "Personal Assistants",
		description: "One grok-4.5 agent that drafts from the chat input.",
		limitations: "No email, calendar, or tools. Cost is not supplied.",
		permissions: "Live model call to grok-4.5 when you press Run.",
		graph: personalGraph()
	},
	{
		slug: "web-research",
		name: "Web Research Assistant",
		category: "Research Agents",
		description: "A research instruction. It does not browse the web.",
		limitations: "No web search provider. It can only use the text you paste.",
		permissions: "One grok-4.5 call.",
		graph: personalGraph()
	},
	{
		slug: "coding-assistant",
		name: "Coding Assistant",
		category: "Coding Agents",
		description: "Drafts a plan. It does not execute code.",
		limitations: "The agent does not run code. JavaScript runs in the sandbox or a JavaScript node via QuickJS. Python is not bundled.",
		permissions: "One grok-4.5 call.",
		graph: {
			...personalGraph(),
			nodes: personalGraph().nodes.map((item) => item.id === "agent" ? {
				...item,
				title: "Coding assistant",
				config: { instructions: "Propose a plan. Do not claim code ran. If a command output is missing, say unknown." }
			} : item)
		}
	},
	{
		slug: "document-analyst",
		name: "Document Analyst",
		category: "Data Analysis",
		description: "Hash-vector retrieval on a collection you own, then a grok answer.",
		limitations: "local-hash-embed-v1 only. Not a neural embedding. You must set a collection id you own before Run.",
		permissions: "Reads your collection and may call grok-4.5.",
		graph: {
			nodes: [
				node("in", "chat_input", "Question", 16),
				node("notes", "knowledge", "Your notes", 120, { collectionId: "" }),
				node("agent", "grok_agent", "Analyst", 240, { instructions: "Answer only from the notes. If they are silent, say so." }),
				node("out", "output", "Answer", 360)
			],
			edges: [
				edge("e1", "in", "notes"),
				edge("e2", "notes", "agent"),
				edge("e3", "agent", "out")
			]
		}
	},
	{
		slug: "business-strategy",
		name: "Business Strategy Assistant",
		category: "Business Agents",
		description: "Drafts from the brief you type. It does not read your books.",
		limitations: "Not financial advice. No private data is attached.",
		permissions: "One grok-4.5 call.",
		graph: personalGraph()
	},
	{
		slug: "support-agent",
		name: "Customer Support Agent",
		category: "Customer Support",
		description: "Drafts a reply. A person must approve before a later step.",
		limitations: "It cannot send the reply.",
		permissions: "One model call, then a human pause.",
		graph: {
			nodes: [
				node("in", "chat_input", "Ticket", 16),
				node("agent", "grok_agent", "Support draft", 140, { instructions: "Draft a reply from the ticket only. If the policy is missing, say you must escalate. Do not claim the message was sent." }),
				node("gate", "approval", "Approve before any further step", 260),
				node("out", "output", "Draft", 380)
			],
			edges: [
				edge("e1", "in", "agent"),
				edge("e2", "agent", "gate"),
				edge("e3", "gate", "out")
			]
		}
	},
	{
		slug: "marketing-agent",
		name: "Marketing Content Agent",
		category: "Marketing Agents",
		description: "Drafts copy from your brief.",
		limitations: "No social network is connected.",
		permissions: "One grok-4.5 call.",
		graph: personalGraph()
	},
	{
		slug: "data-analysis",
		name: "Data Analysis Agent",
		category: "Data Analysis",
		description: "Comments on numbers you paste. It does not query a warehouse.",
		limitations: "No database connector.",
		permissions: "One grok-4.5 call.",
		graph: personalGraph()
	},
	{
		slug: "knowledge-base",
		name: "Knowledge Base Assistant",
		category: "Education",
		description: "Ranks a collection you own with local-hash-embed-v1.",
		limitations: "Not a neural embedding. You must set a collection id you own.",
		permissions: "Your collection. No model call on this template.",
		graph: {
			nodes: [
				node("in", "chat_input", "Question", 16),
				node("notes", "knowledge", "Your notes", 120, { collectionId: "" }),
				node("out", "output", "Notes or silence", 240)
			],
			edges: [edge("e1", "in", "notes"), edge("e2", "notes", "out")]
		}
	},
	{
		slug: "research-team",
		name: "Multi-Agent Research Team",
		category: "Multi-Agent Systems",
		description: "Research, then a required approval, then an analyst.",
		limitations: "Sequential. The second model call does not run until you approve. Budget is 4 model calls.",
		permissions: "Up to two grok-4.5 calls.",
		graph: researchTeamGraph()
	},
	{
		slug: "software-team",
		name: "Software Development Team",
		category: "Developer Tools",
		description: "A planner and a reviewer with a human gate.",
		limitations: "Does not run student code or open a pull request.",
		permissions: "Up to two grok-4.5 calls after approval.",
		graph: researchTeamGraph()
	},
	{
		slug: "automation-team",
		name: "AI Business Automation Team",
		category: "Productivity",
		description: "A text team. It is not n8n, Make, Zapier, or Power Automate.",
		limitations: "No external automation product is connected.",
		permissions: "Model calls only after approval.",
		graph: researchTeamGraph()
	}
];
function parseClientGraph(value) {
	if (!value || typeof value !== "object") throw new Error("Invalid input");
	const raw = value;
	if (!Array.isArray(raw.nodes) || !Array.isArray(raw.edges)) throw new Error("Invalid input");
	if (raw.nodes.length > 12 || raw.edges.length > 24) throw new Error("Invalid input");
	return {
		nodes: raw.nodes.map((item) => {
			const row = item;
			if (typeof row.id !== "string" || typeof row.kind !== "string" || typeof row.title !== "string") throw new Error("Invalid input");
			const config = {};
			if (row.config && typeof row.config === "object") for (const [key, entry] of Object.entries(row.config)) {
				if (typeof entry !== "string" || key.length > 40 || entry.length > 4e3) throw new Error("Invalid input");
				config[key] = entry;
			}
			const x = Number(row.x);
			const y = Number(row.y);
			return {
				id: row.id.slice(0, 24),
				kind: row.kind.slice(0, 40),
				title: row.title.slice(0, 80),
				x: Number.isFinite(x) ? Math.max(-2e3, Math.min(4e3, x)) : 24,
				y: Number.isFinite(y) ? Math.max(-2e3, Math.min(4e3, y)) : 24,
				config
			};
		}),
		edges: raw.edges.map((item) => {
			const row = item;
			if (typeof row.id !== "string" || typeof row.from !== "string" || typeof row.to !== "string") throw new Error("Invalid input");
			const port = row.port === "yes" || row.port === "no" || row.port === "a" || row.port === "b" || row.port === "done" || row.port === "body" ? row.port : "out";
			return {
				id: row.id.slice(0, 24),
				from: row.from.slice(0, 24),
				to: row.to.slice(0, 24),
				port
			};
		})
	};
}
function reviewGraph(graph) {
	const findings = [];
	if (!graph.nodes.length) findings.push({
		severity: "high",
		code: "empty",
		message: "The graph has no nodes."
	});
	if (graph.nodes.length > 12) findings.push({
		severity: "high",
		code: "size",
		message: "Use at most 12 nodes."
	});
	const ids = /* @__PURE__ */ new Set();
	for (const item of graph.nodes) {
		if (!ID.test(item.id) || ids.has(item.id)) findings.push({
			severity: "high",
			code: "id",
			message: `Node id “${item.id}” is missing or duplicated.`
		});
		ids.add(item.id);
		if (BLOCKED.has(item.kind)) findings.push({
			severity: "critical",
			code: "not_integrated",
			message: `${item.title || item.kind} is not integrated. Remove it before run or publish.`
		});
		else if (!RUNNABLE.has(item.kind)) findings.push({
			severity: "critical",
			code: "unknown",
			message: `Unknown node type ${item.kind}.`
		});
		for (const value of Object.values(item.config)) if (SECRET.test(value)) findings.push({
			severity: "critical",
			code: "secret",
			message: "A node config looks like a secret. Remove it. Keys are not stored in the graph."
		});
		if (item.kind === "grok_agent" && !(item.config.instructions || "").trim()) findings.push({
			severity: "high",
			code: "instructions",
			message: `${item.title || "Agent"} has no instructions.`
		});
		if (item.kind === "knowledge" && !(item.config.collectionId || "").trim()) findings.push({
			severity: "medium",
			code: "collection",
			message: "Knowledge retrieval needs a collection id you own before it can retrieve."
		});
		if (item.kind === "condition" && !(item.config.contains || "").trim()) findings.push({
			severity: "high",
			code: "condition",
			message: "The condition needs a phrase to look for."
		});
	}
	const inputs = graph.nodes.filter((item) => item.kind === "chat_input");
	const outputs = graph.nodes.filter((item) => item.kind === "output");
	if (inputs.length !== 1) findings.push({
		severity: "high",
		code: "input",
		message: "The graph needs exactly one chat input."
	});
	if (outputs.length < 1) findings.push({
		severity: "high",
		code: "output",
		message: "The graph needs a text output."
	});
	for (const link of graph.edges) {
		if (!ids.has(link.from) || !ids.has(link.to)) findings.push({
			severity: "high",
			code: "edge",
			message: "An edge points at a missing node."
		});
		if (link.from === link.to) findings.push({
			severity: "critical",
			code: "cycle",
			message: "A node cannot connect to itself."
		});
	}
	const outs = /* @__PURE__ */ new Map();
	for (const link of graph.edges) outs.set(`${link.from}:${link.port}`, (outs.get(`${link.from}:${link.port}`) ?? 0) + 1);
	for (const [key, count] of outs) if (count > 1) findings.push({
		severity: "high",
		code: "fanout",
		message: `${key} already has an edge. Each port can connect once. Parallel uses A and B.`
	});
	findings.push({
		severity: "info",
		code: "budget",
		message: "A run may call a live model at most 4 times. Cost is not invented."
	});
	if (hasCycle(graph)) findings.push({
		severity: "critical",
		code: "cycle",
		message: "The graph has a cycle. Use a loop node, which is capped at 3 passes."
	});
	for (const item of graph.nodes) {
		if (item.kind === "loop" && !graph.edges.some((link) => link.from === item.id && (link.port === "body" || link.port === "out"))) findings.push({
			severity: "high",
			code: "loop",
			message: "A loop needs a body connection."
		});
		if (item.kind === "parallel" && (!graph.edges.some((link) => link.from === item.id && link.port === "a") || !graph.edges.some((link) => link.from === item.id && link.port === "b"))) findings.push({
			severity: "high",
			code: "parallel",
			message: "Parallel needs both an A and a B connection."
		});
		if (item.kind === "http" && !(item.config.url || "").trim()) findings.push({
			severity: "medium",
			code: "url",
			message: "HTTP needs a public URL before it can run."
		});
		if ([
			"openai",
			"gemini",
			"claude",
			"deepseek",
			"mistral"
		].includes(item.kind) && !(item.config.model || "").trim()) findings.push({
			severity: "medium",
			code: "model",
			message: `${item.title} needs a model id from that provider. None will be guessed.`
		});
	}
	const rank = {
		critical: 0,
		high: 1,
		medium: 2,
		low: 3,
		info: 4
	};
	return {
		blocked: findings.some((item) => rank[item.severity] <= 1),
		findings
	};
}
function hasCycle(graph) {
	const next = /* @__PURE__ */ new Map();
	for (const link of graph.edges) {
		const list = next.get(link.from) ?? [];
		list.push(link.to);
		next.set(link.from, list);
	}
	const state = /* @__PURE__ */ new Map();
	function walk(id) {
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
function portsFor(kind) {
	if (kind === "condition") return ["yes", "no"];
	if (kind === "parallel") return [
		"a",
		"b",
		"done"
	];
	if (kind === "loop") return ["body", "done"];
	return ["out"];
}
function firstNode(graph) {
	return graph.nodes.find((item) => item.kind === "chat_input") ?? null;
}
function successor(graph, id, port) {
	const link = graph.edges.find((item) => item.from === id && item.port === port);
	if (!link) return null;
	return graph.nodes.find((item) => item.id === link.to) ?? null;
}
function stepNode(graph, current, text, approved, calls) {
	if (BLOCKED.has(current.kind) || !RUNNABLE.has(current.kind)) return {
		action: "fail",
		nodeId: current.id,
		error: `${current.kind} is not integrated. The run stopped.`
	};
	if (current.kind === "chat_input" || current.kind === "memory") {
		const output = current.kind === "memory" && current.config.note ? `${text}\n\nNote:\n${current.config.note}` : text;
		if (!successor(graph, current.id, "out")) return {
			action: "fail",
			nodeId: current.id,
			error: "This node has no outgoing connection."
		};
		return {
			action: "pass",
			nodeId: current.id,
			output,
			status: "finished"
		};
	}
	if (current.kind === "condition") {
		const phrase = (current.config.contains || "").toLowerCase();
		const port = text.toLowerCase().includes(phrase) ? "yes" : "no";
		if (!successor(graph, current.id, port)) return {
			action: "fail",
			nodeId: current.id,
			error: `No ${port} connection.`
		};
		return {
			action: "pass",
			nodeId: current.id,
			output: text,
			status: port
		};
	}
	if (current.kind === "approval") {
		if (!approved.includes(current.id)) return {
			action: "pause",
			nodeId: current.id
		};
		return {
			action: "pass",
			nodeId: current.id,
			output: text,
			status: "finished"
		};
	}
	if (current.kind === "knowledge") return {
		action: "pass",
		nodeId: current.id,
		output: text,
		status: "retrieve"
	};
	if (current.kind === "output") return {
		action: "finish",
		nodeId: current.id,
		output: text
	};
	if ([
		"http",
		"email",
		"web_search",
		"database",
		"schedule",
		"webhook",
		"code"
	].includes(current.kind)) return {
		action: "tool",
		nodeId: current.id,
		tool: current.kind
	};
	if (current.kind === "loop") {
		const times = Math.min(3, Math.max(1, Number(current.config.times) || 1));
		return {
			action: "loop",
			nodeId: current.id,
			times
		};
	}
	if (current.kind === "parallel") return {
		action: "parallel",
		nodeId: current.id
	};
	if (calls >= 4) return {
		action: "fail",
		nodeId: current.id,
		error: "Model step budget is 4. This step was not called."
	};
	return modelCall(current, text);
}
var BRAND = {
	openai: "openai",
	gemini: "google",
	claude: "anthropic",
	deepseek: "deepseek",
	mistral: "mistral"
};
function modelCall(current, text) {
	const branded = BRAND[current.kind];
	const provider = current.kind === "grok_agent" ? "xai" : branded || current.config.provider || "xai";
	const model = current.kind === "grok_agent" ? current.config.model || "grok-4.5" : current.config.model || (provider === "xai" ? "grok-4.5" : "");
	if (provider === "xai" && !XAI_CHAT.has(model)) return {
		action: "fail",
		nodeId: current.id,
		error: `${model || "That model"} is not in the live xAI chat list. No substitute was generated.`
	};
	if (provider !== "xai" && !model.trim()) return {
		action: "fail",
		nodeId: current.id,
		error: "Set a model id from that provider's documentation. No name was guessed, and Grok was not substituted."
	};
	const system = current.config.instructions || "Use only the user text. If it is missing, say unknown.";
	return {
		action: "call",
		nodeId: current.id,
		system,
		prompt: text,
		provider,
		model
	};
}
function advance(graph, nodeId, port = "out") {
	return successor(graph, nodeId, port);
}
var rules_exports = /* @__PURE__ */ __exportAll$1({
	ACADEMY_TIMEZONE: () => "UTC",
	ACHIEVEMENTS: () => ACHIEVEMENTS,
	BATTLES: () => BATTLES,
	CERTS: () => CERTS,
	CHALLENGE_SCHOOL: () => CHALLENGE_SCHOOL,
	COLLEGES: () => COLLEGES,
	LEVELS: () => LEVELS,
	PLAN_RANK: () => PLAN_RANK,
	QUALIFYING_ACTIVITIES: () => QUALIFYING_ACTIVITIES,
	RUBRIC_VERSION: () => RUBRIC_VERSION,
	STAFF_ROLES: () => STAFF_ROLES,
	STREAK_MILESTONES: () => STREAK_MILESTONES,
	XP_POLICY: () => XP_POLICY,
	canPerform: () => canPerform,
	certificateNumber: () => certificateNumber,
	certificateStudentAction: () => certificateStudentAction,
	checkSubmission: () => checkSubmission,
	comparisonVerdict: () => comparisonVerdict,
	completionAward: () => completionAward,
	dailyPick: () => dailyPick,
	eligibilityGaps: () => eligibilityGaps,
	examWindowClosed: () => examWindowClosed,
	gradeAnswers: () => gradeAnswers,
	ledgerKey: () => ledgerKey,
	levelForXp: () => levelForXp,
	nextStreak: () => nextStreak,
	passedScore: () => passedScore,
	periodBounds: () => periodBounds,
	planAllows: () => planAllows,
	promptStructure: () => promptStructure,
	recommendPath: () => recommendPath,
	usernameFrom: () => usernameFrom,
	usernameOk: () => usernameOk,
	utcDay: () => utcDay
});
/** Pure academy rules. No database, no secrets. Tested in rules.test.ts. */
var PLAN_RANK = {
	free: 0,
	pro: 1,
	professional: 2,
	enterprise: 3
};
var LEVELS = [
	{
		key: "explorer",
		title: "AI Explorer",
		min: 0
	},
	{
		key: "beginner",
		title: "AI Beginner",
		min: 50
	},
	{
		key: "practitioner",
		title: "AI Practitioner",
		min: 150
	},
	{
		key: "specialist",
		title: "AI Specialist",
		min: 300
	},
	{
		key: "professional",
		title: "AI Professional",
		min: 500
	},
	{
		key: "expert",
		title: "AI Expert",
		min: 800
	},
	{
		key: "master",
		title: "AI Master",
		min: 1200
	}
];
var ACHIEVEMENTS = [
	{
		key: "first-lesson",
		title: "First Lesson",
		summary: "Complete a lesson knowledge check.",
		xp: 10
	},
	{
		key: "prompt-creator",
		title: "Prompt Creator",
		summary: "Save a prompt in the laboratory.",
		xp: 10
	},
	{
		key: "prompt-engineer",
		title: "Prompt Engineer",
		summary: "Pass the prompt engineering examination.",
		xp: 40
	},
	{
		key: "model-explorer",
		title: "Model Explorer",
		summary: "Pass the model-selection lesson in Foundations.",
		xp: 15
	},
	{
		key: "ai-researcher",
		title: "AI Researcher",
		summary: "Pass the AI Foundations examination.",
		xp: 40
	},
	{
		key: "ai-builder",
		title: "AI Builder",
		summary: "Pass the builder production-readiness challenge.",
		xp: 30
	},
	{
		key: "agent-developer",
		title: "Agent Developer",
		summary: "Pass the agents examination.",
		xp: 40
	},
	{
		key: "automation-specialist",
		title: "Automation Specialist",
		summary: "Pass the workflow design challenge.",
		xp: 30
	},
	{
		key: "ai-developer",
		title: "AI Developer",
		summary: "Pass the AI software engineering examination.",
		xp: 40
	},
	{
		key: "certification-graduate",
		title: "Certification Graduate",
		summary: "Earn a verified certificate.",
		xp: 50
	}
];
var CERTS = [
	{
		key: "foundations",
		title: "AI Foundations Certificate",
		courses: ["ai-foundations"],
		challenge: "limits-brief",
		minPlan: "free",
		needsApproval: false
	},
	{
		key: "prompt",
		title: "Professional Prompt Engineering Certificate",
		courses: ["prompt-engineering"],
		challenge: "business-prompt",
		minPlan: "pro",
		needsApproval: false
	},
	{
		key: "model-specialist",
		title: "AI Model Specialist Certificate",
		courses: [
			"ai-foundations",
			"chatgpt-openai",
			"google-gemini",
			"xai-grok"
		],
		challenge: "model-comparison",
		minPlan: "pro",
		needsApproval: false
	},
	{
		key: "builder",
		title: "AI Application Builder Certificate",
		courses: ["ai-builders"],
		challenge: "builder-review",
		minPlan: "professional",
		needsApproval: false
	},
	{
		key: "automation",
		title: "AI Automation Specialist Certificate",
		courses: ["ai-business"],
		challenge: "workflow-design",
		minPlan: "professional",
		needsApproval: false
	},
	{
		key: "agent",
		title: "AI Agent Developer Certificate",
		courses: ["ai-agents"],
		challenge: "agent-spec",
		minPlan: "professional",
		needsApproval: false
	},
	{
		key: "advanced",
		title: "Advanced AI Professional Certificate",
		courses: ["advanced-ai"],
		challenge: "production-review",
		minPlan: "professional",
		needsApproval: false
	},
	{
		key: "master",
		title: "GODS AI ACADEMY Master Certification",
		courses: [
			"ai-foundations",
			"prompt-engineering",
			"chatgpt-openai",
			"google-gemini",
			"google-ai-studio",
			"anthropic-claude",
			"xai-grok",
			"deepseek",
			"microsoft-copilot",
			"ai-builders",
			"ai-software-engineering",
			"ai-agents",
			"ai-business",
			"advanced-ai"
		],
		challenge: null,
		minPlan: "professional",
		needsApproval: true
	},
	{
		key: "agent-foundation",
		title: "AI Agent Builder — Foundation",
		courses: ["agent-development"],
		challenge: "personal-assistant-brief",
		minPlan: "pro",
		needsApproval: false
	},
	{
		key: "agent-engineer",
		title: "AI Agent Engineer — Professional",
		courses: ["agent-development", "multi-agent-systems"],
		challenge: "research-agent-spec",
		minPlan: "professional",
		needsApproval: false
	},
	{
		key: "multi-agent",
		title: "Multi-Agent Systems — Advanced",
		courses: ["multi-agent-systems"],
		challenge: "five-agent-team",
		minPlan: "professional",
		needsApproval: false
	},
	{
		key: "model-engineering",
		title: "AI Model Engineering — Professional",
		courses: ["model-provider-engineering", "rag-and-models"],
		challenge: "rag-assistant-design",
		minPlan: "professional",
		needsApproval: false
	},
	{
		key: "production-architect",
		title: "Production AI Architect — Expert",
		courses: ["production-ai-business"],
		challenge: "production-saas-review",
		minPlan: "professional",
		needsApproval: true
	},
	{
		key: "custom-model-foundation",
		title: "Custom AI Model Engineer — Foundation",
		courses: ["cm-foundations"],
		challenge: "cm-dataset-project",
		minPlan: "free",
		needsApproval: false
	},
	{
		key: "dataset-engineer",
		title: "Dataset Engineering — Professional",
		courses: ["cm-datasets"],
		challenge: "cm-instruction-dataset",
		minPlan: "pro",
		needsApproval: false
	},
	{
		key: "finetune-engineer",
		title: "AI Fine-Tuning Engineer — Professional",
		courses: ["cm-customization"],
		challenge: "cm-lora-plan",
		minPlan: "professional",
		needsApproval: true
	},
	{
		key: "eval-specialist",
		title: "Model Evaluation Specialist — Advanced",
		courses: ["cm-evaluation"],
		challenge: "cm-eval-report",
		minPlan: "professional",
		needsApproval: false
	},
	{
		key: "deploy-engineer",
		title: "AI Model Deployment Engineer — Professional",
		courses: ["cm-hosting"],
		challenge: "cm-deploy-plan",
		minPlan: "professional",
		needsApproval: true
	},
	{
		key: "model-architect",
		title: "AI Model Engineering Architect — Expert",
		courses: ["cm-infrastructure"],
		challenge: "cm-agent-application",
		minPlan: "professional",
		needsApproval: true
	},
	{
		key: "saas-founder",
		title: "AI SaaS Founder — Foundation",
		courses: ["saas-foundations"],
		challenge: "saas-idea-validation",
		minPlan: "free",
		needsApproval: false
	},
	{
		key: "product-strategist",
		title: "AI Product Strategist — Professional",
		courses: ["saas-product"],
		challenge: "saas-working-app",
		minPlan: "pro",
		needsApproval: false
	},
	{
		key: "saas-builder",
		title: "AI SaaS Builder — Professional",
		courses: ["saas-architecture"],
		challenge: "saas-tenant-spec",
		minPlan: "professional",
		needsApproval: true
	},
	{
		key: "ai-saas-engineer",
		title: "AI SaaS Engineer — Professional",
		courses: ["saas-ai-product"],
		challenge: "saas-provider-wire",
		minPlan: "professional",
		needsApproval: false
	},
	{
		key: "billing-engineer",
		title: "SaaS Billing Engineer — Professional",
		courses: ["saas-billing"],
		challenge: "saas-billing-plan",
		minPlan: "professional",
		needsApproval: true
	},
	{
		key: "saas-operator",
		title: "AI SaaS Operator — Expert",
		courses: ["saas-launch"],
		challenge: "saas-launch-review",
		minPlan: "professional",
		needsApproval: true
	}
];
var STAFF_ROLES = [
	"instructor",
	"editor",
	"moderator",
	"admin",
	"superadmin"
];
function planAllows(plan, tier) {
	const have = PLAN_RANK[plan];
	const need = PLAN_RANK[tier];
	if (have === void 0 || need === void 0) return false;
	return have >= need;
}
function levelForXp(xp) {
	let current = LEVELS[0];
	for (const level of LEVELS) if (xp >= level.min) current = level;
	const next = LEVELS[LEVELS.findIndex((level) => level.key === current.key) + 1];
	return {
		key: current.key,
		title: current.title,
		nextAt: next ? next.min : null
	};
}
function gradeAnswers(selected, key) {
	let correct = 0;
	for (let i = 0; i < key.length; i += 1) if (selected[i] === key[i]) correct += 1;
	const percent = key.length === 0 ? 0 : Math.round(correct / key.length * 100);
	return {
		correct,
		percent
	};
}
function passedScore(percent, threshold) {
	return percent >= threshold;
}
function checkSubmission(body, rules) {
	const missing = [];
	if (body.trim().length < rules.minChars) missing.push(`at least ${rules.minChars} characters (currently ${body.trim().length})`);
	const hay = body.toLowerCase();
	for (const phrase of rules.mustInclude) if (!hay.includes(phrase.toLowerCase())) missing.push(`the phrase “${phrase}”`);
	if (missing.length === 0) return {
		ok: true,
		feedback: "Automated structural checks passed. This is not a human grade of originality."
	};
	return {
		ok: false,
		feedback: `Needs revision. Missing ${missing.join("; ")}.`
	};
}
function canPerform(role, action) {
	if (role === "superadmin") return true;
	if (action === "super") return false;
	if (role === "admin") return true;
	if (action === "curriculum") return role === "editor";
	if (action === "review") return role === "instructor" || role === "editor";
	if (action === "moderate") return role === "moderator" || role === "instructor";
	return false;
}
function certificateNumber(year, salt) {
	return `GAA-${year}-${salt.replace(/[^a-zA-Z0-9]/g, "").slice(0, 8).toUpperCase().padEnd(8, "X")}`;
}
function utcDay(date = /* @__PURE__ */ new Date()) {
	return date.toISOString().slice(0, 10);
}
function nextStreak(previous, streak, today = utcDay()) {
	if (previous === today) return streak;
	const prev = previous ? /* @__PURE__ */ new Date(`${previous}T00:00:00.000Z`) : null;
	const now = /* @__PURE__ */ new Date(`${today}T00:00:00.000Z`);
	if (!prev) return 1;
	if (Math.round((now.getTime() - prev.getTime()) / 864e5) === 1) return streak + 1;
	return 1;
}
function eligibilityGaps(spec, input) {
	const gaps = [];
	if (!planAllows(input.plan, spec.minPlan)) gaps.push(`Requires the ${spec.minPlan} plan or higher.`);
	for (const course of spec.courses) {
		if (!input.completedCourses.includes(course)) gaps.push(`Finish every lesson in ${course}.`);
		if (!input.passedExamCourses.includes(course)) gaps.push(`Pass the examination for ${course}.`);
	}
	if (spec.challenge && !input.passedChallenges.includes(spec.challenge)) gaps.push(`Pass the practical challenge ${spec.challenge}.`);
	return gaps;
}
var COLLEGES = [
	{
		key: "foundations",
		title: "AI Foundations and Professional Prompt Engineering",
		summary: "School A teaches what models are and how to check them. School B teaches how to specify work.",
		schools: ["foundations", "prompting"]
	},
	{
		key: "models",
		title: "AI Models and Tools Mastery",
		summary: "Schools C through I keep each product separate: chat seats, APIs, and builders are not the same credential.",
		schools: [
			"openai",
			"gemini",
			"ai-studio",
			"claude",
			"grok",
			"deepseek",
			"copilot"
		]
	},
	{
		key: "build",
		title: "AI Application and Agent Development",
		summary: "Schools J through N cover builders, software work, agents, a first service, and production review.",
		schools: [
			"builders",
			"engineering",
			"agents",
			"business",
			"advanced"
		]
	},
	{
		key: "custom-models",
		title: "Custom AI Models and Model Engineering",
		summary: "School P teaches datasets, customization, evaluation, and hosting. A simulation is labeled. This build does not submit a training or hosting job.",
		schools: ["custom-models"]
	},
	{
		key: "saas-factory",
		title: "AI SaaS and Digital Entrepreneurship",
		summary: "School Q is the product factory. One chat starter runs inside the academy. Payments, domains, and deploys stay unlabeled until a provider confirms them.",
		schools: ["saas-factory"]
	}
];
function recommendPath(answers) {
	if (!answers.usedChat || !answers.knowsLimits) return {
		course: "ai-foundations",
		reason: "Start with AI Foundations. It is on the free plan and it is where limits and verification are taught."
	};
	if (answers.wantsBusiness && !answers.calledApi) return {
		course: "ai-business",
		reason: "You can already explain limits. The business school is the guided path for a service you can describe. It requires the professional plan."
	};
	if (answers.calledApi) return {
		course: "ai-software-engineering",
		reason: "You have called an API. Software engineering is the next measured path. It requires the pro plan."
	};
	return {
		course: "prompt-engineering",
		reason: "You can explain limits. Professional Prompt Engineering is the next course. It requires the pro plan."
	};
}
function promptStructure(text) {
	const body = text.trim().toLowerCase();
	const checks = [
		{
			key: "length",
			label: "At least 80 characters",
			ok: body.length >= 80
		},
		{
			key: "role",
			label: "Names a role",
			ok: body.includes("role")
		},
		{
			key: "output",
			label: "Names an output",
			ok: body.includes("output")
		},
		{
			key: "limit",
			label: "Admits a limit or unknown",
			ok: body.includes("unknown") || body.includes("limitation") || body.includes("do not invent")
		}
	];
	return {
		points: checks.filter((check) => check.ok).length,
		max: checks.length,
		checks
	};
}
function dailyPick(day, count) {
	if (count <= 0) return 0;
	let hash = 0;
	for (let index = 0; index < day.length; index += 1) hash = hash * 33 + day.charCodeAt(index) >>> 0;
	return hash % count;
}
/**
* Defaults. Stored copies live in xp_policy and administrators can change those.
* A lesson that contains a knowledge check is one verified event: knowledge_check, not lesson plus knowledge_check.
* project is the configured amount for a distinct approved project. Practical challenges use challenge instead, once.
*/
var XP_POLICY = {
	lesson: 20,
	knowledge_check: 30,
	course: 150,
	challenge: 75,
	project: 250,
	examination: 200,
	certification: 300,
	battle: 40
};
/** Streak days count lesson, quiz, practical, and approved-project events. Exams do not extend a streak. */
var QUALIFYING_ACTIVITIES = /* @__PURE__ */ new Set([
	"lesson",
	"knowledge_check",
	"challenge",
	"project"
]);
var STREAK_MILESTONES = [
	3,
	7,
	14,
	30,
	60,
	100
];
var RUBRIC_VERSION = "structure-4-v1";
var BATTLES = [{
	key: "honest-brief",
	title: "Honest research brief",
	brief: "Write one prompt that asks for a one-page brief. It must name a role, name the output, and tell the model what it must not invent."
}];
function completionAward(hasKnowledgeCheck) {
	return hasKnowledgeCheck ? "knowledge_check" : "lesson";
}
function ledgerKey(kind, userId, ref) {
	return `${kind}:${userId}:${ref}`;
}
/** A comparison counts only when two different live models both returned a real response. */
function comparisonVerdict(panels) {
	const live = panels.filter((panel) => panel.mode === "live" && panel.ok);
	const models = new Set(live.map((panel) => `${panel.provider}:${panel.model}`));
	if (models.size >= 2) return {
		liveSuccesses: live.length,
		distinctLiveModels: models.size,
		multiModel: true,
		label: "Multi-model comparison recorded. Each successful panel is a live provider response."
	};
	if (live.length >= 1) return {
		liveSuccesses: live.length,
		distinctLiveModels: models.size,
		multiModel: false,
		label: "Not a multi-model comparison. Fewer than two different live models returned a response."
	};
	return {
		liveSuccesses: 0,
		distinctLiveModels: 0,
		multiModel: false,
		label: "No live provider response. Simulated panels and blocked providers are not a successful comparison."
	};
}
var CHALLENGE_SCHOOL = {
	"limits-brief": "foundations",
	"json-result": "prompting",
	"business-prompt": "prompting",
	"model-comparison": "openai",
	"builder-review": "builders",
	"workflow-design": "business",
	"agent-spec": "agents",
	"production-review": "advanced",
	"personal-assistant-brief": "agents-engineering",
	"research-agent-spec": "agents-engineering",
	"five-agent-team": "agents-engineering",
	"rag-assistant-design": "agents-engineering",
	"finetune-plan": "agents-engineering",
	"production-saas-review": "agents-engineering",
	"cm-dataset-project": "custom-models",
	"cm-instruction-dataset": "custom-models",
	"cm-training-experiment": "custom-models",
	"cm-lora-plan": "custom-models",
	"cm-eval-report": "custom-models",
	"cm-deploy-plan": "custom-models",
	"cm-agent-application": "custom-models",
	"saas-idea-validation": "saas-factory",
	"saas-working-app": "saas-factory",
	"saas-tenant-spec": "saas-factory",
	"saas-provider-wire": "saas-factory",
	"saas-billing-plan": "saas-factory",
	"saas-deploy-plan": "saas-factory",
	"saas-launch-review": "saas-factory"
};
function periodBounds(period, now = /* @__PURE__ */ new Date()) {
	if (period === "all") return {
		start: null,
		end: null,
		label: "All-time balance · UTC"
	};
	const y = now.getUTCFullYear();
	const m = now.getUTCMonth();
	const d = now.getUTCDate();
	if (period === "day") return {
		start: new Date(Date.UTC(y, m, d)).toISOString(),
		end: new Date(Date.UTC(y, m, d + 1)).toISOString(),
		label: "Today · UTC"
	};
	if (period === "month") return {
		start: new Date(Date.UTC(y, m, 1)).toISOString(),
		end: new Date(Date.UTC(y, m + 1, 1)).toISOString(),
		label: "This month · UTC"
	};
	const weekday = now.getUTCDay();
	const delta = weekday === 0 ? 6 : weekday - 1;
	const start = new Date(Date.UTC(y, m, d - delta));
	return {
		start: start.toISOString(),
		end: new Date(start.getTime() + 6048e5).toISOString(),
		label: "This week · Monday UTC"
	};
}
function usernameOk(value) {
	return /^[a-z0-9_]{3,20}$/.test(value);
}
function usernameFrom(name, salt) {
	return `${name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 12) || "student"}${salt.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 4) || "0000"}`.slice(0, 20);
}
/** Same grace the exam submit path uses: minutes plus 30 seconds. */
function examWindowClosed(startedAt, minutes, now = Date.now()) {
	const start = new Date(startedAt).getTime();
	if (!Number.isFinite(start) || !Number.isInteger(minutes) || minutes <= 0) return false;
	return now - start > minutes * 6e4 + 3e4;
}
/**
* A student request may create a certificate or leave an issued/pending row alone.
* It cannot clear revoked or any other administrator status.
*/
function certificateStudentAction(existingStatus) {
	if (!existingStatus) return "create";
	if (existingStatus === "issued" || existingStatus === "pending_review") return "keep";
	return "blocked";
}
//#endregion
export { parseClientGraph as A, stepNode as B, eligibilityGaps as C, ledgerKey as D, gradeAnswers as E, portsFor as F, usernameOk as H, promptStructure as I, recommendPath as L, periodBounds as M, personalGraph as N, levelForXp as O, planAllows as P, reviewGraph as R, dailyPick as S, firstNode as T, utcDay as U, usernameFrom as V, certificateNumber as _, COLLEGES as a, comparisonVerdict as b, RUBRIC_VERSION as c, TEMPLATES as d, XAI_CHAT as f, canPerform as g, advance as h, CHALLENGE_SCHOOL as i, passedScore as j, nextStreak as k, STAFF_ROLES as l, XP_POLICY as m, BATTLES as n, LIBRARY as o, XAI_CHAT_MODELS as p, CERTS as r, QUALIFYING_ACTIVITIES as s, ACHIEVEMENTS as t, STREAK_MILESTONES as u, certificateStudentAction as v, examWindowClosed as w, completionAward as x, checkSubmission as y, rules_BOl_910C_exports as z };
