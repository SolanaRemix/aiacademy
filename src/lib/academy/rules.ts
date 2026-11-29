/** Pure academy rules. No database, no secrets. Tested in rules.test.ts. */

export const PLAN_RANK: Record<string, number> = {
  free: 0,
  pro: 1,
  professional: 2,
  enterprise: 3,
};

export const LEVELS = [
  { key: "explorer", title: "AI Explorer", min: 0 },
  { key: "beginner", title: "AI Beginner", min: 50 },
  { key: "practitioner", title: "AI Practitioner", min: 150 },
  { key: "specialist", title: "AI Specialist", min: 300 },
  { key: "professional", title: "AI Professional", min: 500 },
  { key: "expert", title: "AI Expert", min: 800 },
  { key: "master", title: "AI Master", min: 1200 },
] as const;

export const ACHIEVEMENTS = [
  { key: "first-lesson", title: "First Lesson", summary: "Complete a lesson knowledge check.", xp: 10 },
  { key: "prompt-creator", title: "Prompt Creator", summary: "Save a prompt in the laboratory.", xp: 10 },
  { key: "prompt-engineer", title: "Prompt Engineer", summary: "Pass the prompt engineering examination.", xp: 40 },
  { key: "model-explorer", title: "Model Explorer", summary: "Pass the model-selection lesson in Foundations.", xp: 15 },
  { key: "ai-researcher", title: "AI Researcher", summary: "Pass the AI Foundations examination.", xp: 40 },
  { key: "ai-builder", title: "AI Builder", summary: "Pass the builder production-readiness challenge.", xp: 30 },
  { key: "agent-developer", title: "Agent Developer", summary: "Pass the agents examination.", xp: 40 },
  { key: "automation-specialist", title: "Automation Specialist", summary: "Pass the workflow design challenge.", xp: 30 },
  { key: "ai-developer", title: "AI Developer", summary: "Pass the AI software engineering examination.", xp: 40 },
  { key: "certification-graduate", title: "Certification Graduate", summary: "Earn a verified certificate.", xp: 50 },
] as const;

export type CertSpec = {
  key: string;
  title: string;
  courses: string[];
  challenge: string | null;
  minPlan: string;
  /** Master stays pending until an administrator approves. */
  needsApproval: boolean;
};

export const CERTS: CertSpec[] = [
  {
    key: "foundations",
    title: "AI Foundations Certificate",
    courses: ["ai-foundations"],
    challenge: "limits-brief",
    minPlan: "free",
    needsApproval: false,
  },
  {
    key: "prompt",
    title: "Professional Prompt Engineering Certificate",
    courses: ["prompt-engineering"],
    challenge: "business-prompt",
    minPlan: "pro",
    needsApproval: false,
  },
  {
    key: "model-specialist",
    title: "AI Model Specialist Certificate",
    courses: ["ai-foundations", "chatgpt-openai", "google-gemini", "xai-grok"],
    challenge: "model-comparison",
    minPlan: "pro",
    needsApproval: false,
  },
  {
    key: "builder",
    title: "AI Application Builder Certificate",
    courses: ["ai-builders"],
    challenge: "builder-review",
    minPlan: "professional",
    needsApproval: false,
  },
  {
    key: "automation",
    title: "AI Automation Specialist Certificate",
    courses: ["ai-business"],
    challenge: "workflow-design",
    minPlan: "professional",
    needsApproval: false,
  },
  {
    key: "agent",
    title: "AI Agent Developer Certificate",
    courses: ["ai-agents"],
    challenge: "agent-spec",
    minPlan: "professional",
    needsApproval: false,
  },
  {
    key: "advanced",
    title: "Advanced AI Professional Certificate",
    courses: ["advanced-ai"],
    challenge: "production-review",
    minPlan: "professional",
    needsApproval: false,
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
      "advanced-ai",
    ],
    challenge: null,
    minPlan: "professional",
    needsApproval: true,
  },
  {
    key: "agent-foundation",
    title: "AI Agent Builder — Foundation",
    courses: ["agent-development"],
    challenge: "personal-assistant-brief",
    minPlan: "pro",
    needsApproval: false,
  },
  {
    key: "agent-engineer",
    title: "AI Agent Engineer — Professional",
    courses: ["agent-development", "multi-agent-systems"],
    challenge: "research-agent-spec",
    minPlan: "professional",
    needsApproval: false,
  },
  {
    key: "multi-agent",
    title: "Multi-Agent Systems — Advanced",
    courses: ["multi-agent-systems"],
    challenge: "five-agent-team",
    minPlan: "professional",
    needsApproval: false,
  },
  {
    key: "model-engineering",
    title: "AI Model Engineering — Professional",
    courses: ["model-provider-engineering", "rag-and-models"],
    challenge: "rag-assistant-design",
    minPlan: "professional",
    needsApproval: false,
  },
  {
    key: "production-architect",
    title: "Production AI Architect — Expert",
    courses: ["production-ai-business"],
    challenge: "production-saas-review",
    minPlan: "professional",
    needsApproval: true,
  },
  {
    key: "custom-model-foundation",
    title: "Custom AI Model Engineer — Foundation",
    courses: ["cm-foundations"],
    challenge: "cm-dataset-project",
    minPlan: "free",
    needsApproval: false,
  },
  {
    key: "dataset-engineer",
    title: "Dataset Engineering — Professional",
    courses: ["cm-datasets"],
    challenge: "cm-instruction-dataset",
    minPlan: "pro",
    needsApproval: false,
  },
  {
    key: "finetune-engineer",
    title: "AI Fine-Tuning Engineer — Professional",
    courses: ["cm-customization"],
    challenge: "cm-lora-plan",
    minPlan: "professional",
    needsApproval: true,
  },
  {
    key: "eval-specialist",
    title: "Model Evaluation Specialist — Advanced",
    courses: ["cm-evaluation"],
    challenge: "cm-eval-report",
    minPlan: "professional",
    needsApproval: false,
  },
  {
    key: "deploy-engineer",
    title: "AI Model Deployment Engineer — Professional",
    courses: ["cm-hosting"],
    challenge: "cm-deploy-plan",
    minPlan: "professional",
    needsApproval: true,
  },
  {
    key: "model-architect",
    title: "AI Model Engineering Architect — Expert",
    courses: ["cm-infrastructure"],
    challenge: "cm-agent-application",
    minPlan: "professional",
    needsApproval: true,
  },
  {
    key: "saas-founder",
    title: "AI SaaS Founder — Foundation",
    courses: ["saas-foundations"],
    challenge: "saas-idea-validation",
    minPlan: "free",
    needsApproval: false,
  },
  {
    key: "product-strategist",
    title: "AI Product Strategist — Professional",
    courses: ["saas-product"],
    challenge: "saas-working-app",
    minPlan: "pro",
    needsApproval: false,
  },
  {
    key: "saas-builder",
    title: "AI SaaS Builder — Professional",
    courses: ["saas-architecture"],
    challenge: "saas-tenant-spec",
    minPlan: "professional",
    needsApproval: true,
  },
  {
    key: "ai-saas-engineer",
    title: "AI SaaS Engineer — Professional",
    courses: ["saas-ai-product"],
    challenge: "saas-provider-wire",
    minPlan: "professional",
    needsApproval: false,
  },
  {
    key: "billing-engineer",
    title: "SaaS Billing Engineer — Professional",
    courses: ["saas-billing"],
    challenge: "saas-billing-plan",
    minPlan: "professional",
    needsApproval: true,
  },
  {
    key: "saas-operator",
    title: "AI SaaS Operator — Expert",
    courses: ["saas-launch"],
    challenge: "saas-launch-review",
    minPlan: "professional",
    needsApproval: true,
  },
];

export const STAFF_ROLES = ["instructor", "editor", "moderator", "admin", "superadmin"] as const;

export function planAllows(plan: string, tier: string): boolean {
  const have = PLAN_RANK[plan];
  const need = PLAN_RANK[tier];
  if (have === undefined || need === undefined) return false;
  return have >= need;
}

export function levelForXp(xp: number): { key: string; title: string; nextAt: number | null } {
  let current: (typeof LEVELS)[number] = LEVELS[0];
  for (const level of LEVELS) {
    if (xp >= level.min) current = level;
  }
  const idx = LEVELS.findIndex((level) => level.key === current.key);
  const next = LEVELS[idx + 1];
  return { key: current.key, title: current.title, nextAt: next ? next.min : null };
}

export function gradeAnswers(selected: number[], key: number[]): { correct: number; percent: number } {
  let correct = 0;
  for (let i = 0; i < key.length; i += 1) {
    if (selected[i] === key[i]) correct += 1;
  }
  const percent = key.length === 0 ? 0 : Math.round((correct / key.length) * 100);
  return { correct, percent };
}

export function passedScore(percent: number, threshold: number): boolean {
  return percent >= threshold;
}

export type AutoRules = { minChars: number; mustInclude: string[] };

export function checkSubmission(body: string, rules: AutoRules): { ok: boolean; feedback: string } {
  const missing: string[] = [];
  if (body.trim().length < rules.minChars) {
    missing.push(`at least ${rules.minChars} characters (currently ${body.trim().length})`);
  }
  const hay = body.toLowerCase();
  for (const phrase of rules.mustInclude) {
    if (!hay.includes(phrase.toLowerCase())) missing.push(`the phrase “${phrase}”`);
  }
  if (missing.length === 0) {
    return {
      ok: true,
      feedback: "Automated structural checks passed. This is not a human grade of originality.",
    };
  }
  return {
    ok: false,
    feedback: `Needs revision. Missing ${missing.join("; ")}.`,
  };
}

export function canPerform(role: string, action: "curriculum" | "review" | "moderate" | "admin" | "super"): boolean {
  if (role === "superadmin") return true;
  if (action === "super") return false;
  if (role === "admin") return true;
  if (action === "curriculum") return role === "editor";
  if (action === "review") return role === "instructor" || role === "editor";
  if (action === "moderate") return role === "moderator" || role === "instructor";
  return false;
}

export function certificateNumber(year: number, salt: string): string {
  const clean = salt.replace(/[^a-zA-Z0-9]/g, "").slice(0, 8).toUpperCase();
  return `GAA-${year}-${clean.padEnd(8, "X")}`;
}

export function utcDay(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function nextStreak(previous: string | null, streak: number, today = utcDay()): number {
  if (previous === today) return streak;
  const prev = previous ? new Date(`${previous}T00:00:00.000Z`) : null;
  const now = new Date(`${today}T00:00:00.000Z`);
  if (!prev) return 1;
  const diff = Math.round((now.getTime() - prev.getTime()) / 86_400_000);
  if (diff === 1) return streak + 1;
  return 1;
}

export type EligibilityInput = {
  plan: string;
  completedCourses: string[];
  passedExamCourses: string[];
  passedChallenges: string[];
};

export function eligibilityGaps(spec: CertSpec, input: EligibilityInput): string[] {
  const gaps: string[] = [];
  if (!planAllows(input.plan, spec.minPlan)) {
    gaps.push(`Requires the ${spec.minPlan} plan or higher.`);
  }
  for (const course of spec.courses) {
    if (!input.completedCourses.includes(course)) gaps.push(`Finish every lesson in ${course}.`);
    if (!input.passedExamCourses.includes(course)) gaps.push(`Pass the examination for ${course}.`);
  }
  if (spec.challenge && !input.passedChallenges.includes(spec.challenge)) {
    gaps.push(`Pass the practical challenge ${spec.challenge}.`);
  }
  return gaps;
}

export const COLLEGES = [
  {
    key: "foundations",
    title: "AI Foundations and Professional Prompt Engineering",
    summary: "School A teaches what models are and how to check them. School B teaches how to specify work.",
    schools: ["foundations", "prompting"],
  },
  {
    key: "models",
    title: "AI Models and Tools Mastery",
    summary: "Schools C through I keep each product separate: chat seats, APIs, and builders are not the same credential.",
    schools: ["openai", "gemini", "ai-studio", "claude", "grok", "deepseek", "copilot"],
  },
  {
    key: "build",
    title: "AI Application and Agent Development",
    summary: "Schools J through N cover builders, software work, agents, a first service, and production review.",
    schools: ["builders", "engineering", "agents", "business", "advanced"],
  },
  {
    key: "custom-models",
    title: "Custom AI Models and Model Engineering",
    summary: "School P teaches datasets, customization, evaluation, and hosting. A simulation is labeled. This build does not submit a training or hosting job.",
    schools: ["custom-models"],
  },
  {
    key: "saas-factory",
    title: "AI SaaS and Digital Entrepreneurship",
    summary: "School Q is the product factory. One chat starter runs inside the academy. Payments, domains, and deploys stay unlabeled until a provider confirms them.",
    schools: ["saas-factory"],
  },
] as const;

export type SkillAnswers = {
  usedChat: boolean;
  knowsLimits: boolean;
  calledApi: boolean;
  wantsBusiness: boolean;
};

export function recommendPath(answers: SkillAnswers): { course: string; reason: string } {
  if (!answers.usedChat || !answers.knowsLimits) {
    return {
      course: "ai-foundations",
      reason: "Start with AI Foundations. It is on the free plan and it is where limits and verification are taught.",
    };
  }
  if (answers.wantsBusiness && !answers.calledApi) {
    return {
      course: "ai-business",
      reason: "You can already explain limits. The business school is the guided path for a service you can describe. It requires the professional plan.",
    };
  }
  if (answers.calledApi) {
    return {
      course: "ai-software-engineering",
      reason: "You have called an API. Software engineering is the next measured path. It requires the pro plan.",
    };
  }
  return {
    course: "prompt-engineering",
    reason: "You can explain limits. Professional Prompt Engineering is the next course. It requires the pro plan.",
  };
}

export function promptStructure(text: string): { points: number; max: number; checks: { key: string; label: string; ok: boolean }[] } {
  const body = text.trim().toLowerCase();
  const checks = [
    { key: "length", label: "At least 80 characters", ok: body.length >= 80 },
    { key: "role", label: "Names a role", ok: body.includes("role") },
    { key: "output", label: "Names an output", ok: body.includes("output") },
    { key: "limit", label: "Admits a limit or unknown", ok: body.includes("unknown") || body.includes("limitation") || body.includes("do not invent") },
  ];
  return { points: checks.filter((check) => check.ok).length, max: checks.length, checks };
}

export function dailyPick(day: string, count: number): number {
  if (count <= 0) return 0;
  let hash = 0;
  for (let index = 0; index < day.length; index += 1) hash = (hash * 33 + day.charCodeAt(index)) >>> 0;
  return hash % count;
}

/** Academy periods use UTC. The interface says so. */
export const ACADEMY_TIMEZONE = "UTC";

/**
 * Defaults. Stored copies live in xp_policy and administrators can change those.
 * A lesson that contains a knowledge check is one verified event: knowledge_check, not lesson plus knowledge_check.
 * project is the configured amount for a distinct approved project. Practical challenges use challenge instead, once.
 */
export const XP_POLICY = {
  lesson: 20,
  knowledge_check: 30,
  course: 150,
  challenge: 75,
  project: 250,
  examination: 200,
  certification: 300,
  battle: 40,
} as const;

export type XpActivity = keyof typeof XP_POLICY;

/** Streak days count lesson, quiz, practical, and approved-project events. Exams do not extend a streak. */
export const QUALIFYING_ACTIVITIES = new Set(["lesson", "knowledge_check", "challenge", "project"]);

export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100] as const;

export const RUBRIC_VERSION = "structure-4-v1";

export const BATTLES = [
  {
    key: "honest-brief",
    title: "Honest research brief",
    brief: "Write one prompt that asks for a one-page brief. It must name a role, name the output, and tell the model what it must not invent.",
  },
] as const;

export function completionAward(hasKnowledgeCheck: boolean): "knowledge_check" | "lesson" {
  return hasKnowledgeCheck ? "knowledge_check" : "lesson";
}

export function ledgerKey(kind: string, userId: string, ref: string): string {
  return `${kind}:${userId}:${ref}`;
}

export type PanelOutcome = {
  mode: "live" | "simulated";
  ok: boolean;
  provider: string;
  model: string;
};

/** A comparison counts only when two different live models both returned a real response. */
export function comparisonVerdict(panels: PanelOutcome[]): { liveSuccesses: number; distinctLiveModels: number; multiModel: boolean; label: string } {
  const live = panels.filter((panel) => panel.mode === "live" && panel.ok);
  const models = new Set(live.map((panel) => `${panel.provider}:${panel.model}`));
  if (models.size >= 2) {
    return {
      liveSuccesses: live.length,
      distinctLiveModels: models.size,
      multiModel: true,
      label: "Multi-model comparison recorded. Each successful panel is a live provider response.",
    };
  }
  if (live.length >= 1) {
    return {
      liveSuccesses: live.length,
      distinctLiveModels: models.size,
      multiModel: false,
      label: "Not a multi-model comparison. Fewer than two different live models returned a response.",
    };
  }
  return {
    liveSuccesses: 0,
    distinctLiveModels: 0,
    multiModel: false,
    label: "No live provider response. Simulated panels and blocked providers are not a successful comparison.",
  };
}

export const CHALLENGE_SCHOOL: Record<string, string> = {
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
  "saas-launch-review": "saas-factory",
};

export type PeriodName = "day" | "week" | "month" | "all";

export function periodBounds(period: PeriodName, now = new Date()): { start: string | null; end: string | null; label: string } {
  if (period === "all") return { start: null, end: null, label: "All-time balance · UTC" };
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const d = now.getUTCDate();
  if (period === "day") {
    return { start: new Date(Date.UTC(y, m, d)).toISOString(), end: new Date(Date.UTC(y, m, d + 1)).toISOString(), label: "Today · UTC" };
  }
  if (period === "month") {
    return { start: new Date(Date.UTC(y, m, 1)).toISOString(), end: new Date(Date.UTC(y, m + 1, 1)).toISOString(), label: "This month · UTC" };
  }
  const weekday = now.getUTCDay();
  const delta = weekday === 0 ? 6 : weekday - 1;
  const start = new Date(Date.UTC(y, m, d - delta));
  return { start: start.toISOString(), end: new Date(start.getTime() + 7 * 86_400_000).toISOString(), label: "This week · Monday UTC" };
}

export function orderRanks<T extends { xp: number; id: string }>(rows: T[]): (T & { rank: number })[] {
  const sorted = [...rows].sort((a, b) => b.xp - a.xp || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return sorted.map((row, index) => ({ ...row, rank: index + 1 }));
}

export function usernameOk(value: string): boolean {
  return /^[a-z0-9_]{3,20}$/.test(value);
}

export function usernameFrom(name: string, salt: string): string {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 12) || "student";
  const suffix = salt.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 4) || "0000";
  return `${base}${suffix}`.slice(0, 20);
}

/** Same grace the exam submit path uses: minutes plus 30 seconds. */
export function examWindowClosed(startedAt: string | Date, minutes: number, now = Date.now()): boolean {
  const start = new Date(startedAt).getTime();
  if (!Number.isFinite(start) || !Number.isInteger(minutes) || minutes <= 0) return false;
  return now - start > minutes * 60_000 + 30_000;
}

/**
 * A student request may create a certificate or leave an issued/pending row alone.
 * It cannot clear revoked or any other administrator status.
 */
export function certificateStudentAction(existingStatus: string | null | undefined): "create" | "keep" | "blocked" {
  if (!existingStatus) return "create";
  if (existingStatus === "issued" || existingStatus === "pending_review") return "keep";
  return "blocked";
}
