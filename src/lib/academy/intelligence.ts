/** V1.6 skill, recommendation, career, and portfolio rules. No database. No invented scores. */

import { COURSES } from "./curriculum.ts";
import { planAllows } from "./rules.ts";

export const LEVEL_LABELS = [
  "Not assessed",
  "Beginner",
  "Foundation",
  "Intermediate",
  "Advanced",
  "Professional",
] as const;

export const READINESS_FORMULA =
  "Each required course you fully completed, each required skill at Intermediate or higher, and each required practical you passed counts as one share. The percent is shares met divided by shares listed. It is an estimate from academy records. It is not a hiring decision, a license, or a salary.";

export type SkillSpec = {
  id: string;
  name: string;
  category: string;
  description: string;
  courses: string[];
  challenges: string[];
  certs: string[];
  assessment: string | null;
};

export const SKILLS: SkillSpec[] = [
  {
    id: "ai-literacy",
    name: "AI literacy",
    category: "AI Fundamentals",
    description: "What a model does, what a fluent answer is not, and the limits you have to re-check.",
    courses: ["ai-foundations"],
    challenges: ["limits-brief"],
    certs: ["foundations"],
    assessment: "fundamentals",
  },
  {
    id: "prompt-spec",
    name: "Prompt specification",
    category: "AI Communication",
    description: "Role, context, output shape, and a check written before you grade the reply.",
    courses: ["prompt-engineering"],
    challenges: ["business-prompt"],
    certs: ["prompt"],
    assessment: "prompting",
  },
  {
    id: "model-selection",
    name: "Model selection",
    category: "AI Model Engineering",
    description: "Provider, product, and model identifier kept apart. Unknown stays unknown.",
    courses: ["model-provider-engineering", "xai-grok"],
    challenges: ["model-comparison"],
    certs: ["model-engineering"],
    assessment: null,
  },
  {
    id: "customization",
    name: "Customization concepts",
    category: "AI Model Engineering",
    description: "How fine-tuning differs from a prompt. A plan here is not a trained checkpoint.",
    courses: ["cm-foundations", "cm-customization"],
    challenges: ["finetune-plan"],
    certs: ["finetune-engineer"],
    assessment: null,
  },
  {
    id: "agent-architecture",
    name: "Agent architecture",
    category: "AI Agent Engineering",
    description: "Tools, budgets, permissions, and a person on irreversible steps.",
    courses: ["ai-agents", "agent-development"],
    challenges: ["agent-spec"],
    certs: ["agent"],
    assessment: "agents",
  },
  {
    id: "software-loop",
    name: "AI software engineering",
    category: "AI Software Engineering",
    description: "Review, tests, ownership, and what happens when the provider times out.",
    courses: ["ai-software-engineering"],
    challenges: ["production-review"],
    certs: [],
    assessment: null,
  },
  {
    id: "workflows",
    name: "Automation workflows",
    category: "AI Automation",
    description: "Triggers, actions, and a human approval before something that cannot be undone.",
    courses: ["automation-workflows"],
    challenges: ["workflow-design"],
    certs: [],
    assessment: null,
  },
  {
    id: "product-discovery",
    name: "SaaS product judgment",
    category: "AI Business",
    description: "A customer and a problem, separated from a typed price and from revenue you did not receive.",
    courses: ["saas-foundations", "saas-product"],
    challenges: ["saas-idea-validation"],
    certs: ["saas-founder"],
    assessment: "saas-business",
  },
  {
    id: "creator-presentation",
    name: "Builder review",
    category: "AI Creator Skills",
    description: "Look at a generated app for secrets, authorization, and the failure the user would see.",
    courses: ["ai-builders"],
    challenges: ["builder-review"],
    certs: ["builder"],
    assessment: null,
  },
];

export type EvidenceBag = {
  enrolled: string[];
  completedCourses: string[];
  passedExams: string[];
  passedChallenges: string[];
  submittedChallenges: string[];
  issuedCerts: string[];
  passedQuizzes: string[];
};

export type SkillStage = {
  learned: boolean;
  practiced: boolean;
  assessed: boolean;
  demonstrated: boolean;
  verified: boolean;
};

export type SkillState = {
  id: string;
  name: string;
  category: string;
  description: string;
  level: number;
  levelLabel: string;
  stages: SkillStage;
  evidenceCount: number;
  next: string;
  confidence: "none" | "low" | "recorded";
};

const has = (list: string[], items: string[]) => items.some((item) => list.includes(item));

export function skillState(spec: SkillSpec, bag: EvidenceBag): SkillState {
  const learned = has(bag.completedCourses, spec.courses);
  const practiced = has(bag.submittedChallenges, spec.challenges) || has(bag.passedChallenges, spec.challenges);
  const assessed = has(bag.passedExams, spec.courses) || (spec.assessment ? bag.passedQuizzes.includes(spec.assessment) : false);
  const demonstrated = has(bag.passedChallenges, spec.challenges);
  const verified = has(bag.issuedCerts, spec.certs);
  const enrolled = has(bag.enrolled, spec.courses) || learned;
  let level = 0;
  if (enrolled) level = 1;
  if (learned) level = 2;
  if (assessed) level = 3;
  if (demonstrated) level = 4;
  if (verified) level = 5;
  const evidenceCount = [
    ...spec.courses.filter((slug) => bag.completedCourses.includes(slug)),
    ...spec.courses.filter((slug) => bag.passedExams.includes(slug)),
    ...spec.challenges.filter((slug) => bag.passedChallenges.includes(slug)),
    ...spec.certs.filter((key) => bag.issuedCerts.includes(key)),
    spec.assessment && bag.passedQuizzes.includes(spec.assessment) ? spec.assessment : null,
  ].filter(Boolean).length;
  let next = `Open ${courseTitle(spec.courses[0] ?? "")}.`;
  if (level >= 5) next = "An academy certificate is on file. That is not a license or a degree.";
  else if (level >= 4 && spec.certs[0]) next = `The practical is accepted. The ${spec.certs[0]} certificate still has its own eligibility check.`;
  else if (level >= 4) next = "This skill has no certificate. Advanced is the top level the records can show.";
  else if (level >= 3 && spec.challenges[0]) next = `Submit the practical “${spec.challenges[0]}”. A quiz does not replace it.`;
  else if (level >= 2) next = `Sit the exam for ${courseTitle(spec.courses[0] ?? "")}. Completion alone stays at Foundation.`;
  else if (level >= 1) next = `Finish ${courseTitle(spec.courses[0] ?? "")}.`;
  return {
    id: spec.id,
    name: spec.name,
    category: spec.category,
    description: spec.description,
    level,
    levelLabel: LEVEL_LABELS[level] ?? LEVEL_LABELS[0],
    stages: { learned, practiced, assessed, demonstrated, verified },
    evidenceCount,
    next,
    confidence: level === 0 ? "none" : level <= 2 ? "low" : "recorded",
  };
}

export function skillPassport(bag: EvidenceBag): SkillState[] {
  return SKILLS.map((spec) => skillState(spec, bag));
}

function courseTitle(slug: string): string {
  return COURSES.find((course) => course.slug === slug)?.title ?? slug;
}

export type Recommendation = {
  course: { slug: string; title: string; why: string } | null;
  exam: { slug: string; title: string; why: string } | null;
  skill: { id: string; name: string; why: string } | null;
  project: { href: string; label: string; why: string } | null;
  assessment: { key: string; title: string; why: string } | null;
};

export function recommend(bag: EvidenceBag, plan: string, roleKey: string | null): Recommendation {
  const open = [...COURSES].sort((a, b) => a.sort - b.sort).filter((course) => planAllows(plan, course.tier));
  const enrolled = open.find((course) => bag.enrolled.includes(course.slug) && !bag.completedCourses.includes(course.slug));
  const examDue = open.find((course) => bag.completedCourses.includes(course.slug) && !bag.passedExams.includes(course.slug));
  const track = CAREER_TRACKS.find((item) => item.key === roleKey);
  const trackCourse = track
    ? open.find((course) => track.courses.includes(course.slug) && !bag.completedCourses.includes(course.slug) && !bag.enrolled.includes(course.slug))
    : undefined;
  const catalog = open.find((course) => !bag.completedCourses.includes(course.slug) && !bag.enrolled.includes(course.slug));
  const chosen = enrolled ?? trackCourse ?? catalog;
  const course = chosen
    ? {
        slug: chosen.slug,
        title: chosen.title,
        why: enrolled
          ? `You are enrolled in ${chosen.title} and the lessons are not all complete.`
          : track
            ? `The ${track.title} track still lists ${chosen.title}, and it is not on your completed record.`
            : bag.completedCourses.length === 0
              ? "No course is completed on your record. This is the earliest course your plan allows."
              : `${chosen.title} is published, allowed on your plan, and not completed.`,
      }
    : null;
  const exam = examDue
    ? {
        slug: examDue.slug,
        title: examDue.title,
        why: `${examDue.title} lessons are complete and the exam is not passed. Completion is not the exam.`,
      }
    : null;
  const skills = skillPassport(bag);
  const pool = track ? skills.filter((skill) => track.skills.includes(skill.id)) : skills;
  const weakest = [...pool].sort((a, b) => a.level - b.level || a.name.localeCompare(b.name))[0] ?? null;
  const skill = weakest
    ? {
        id: weakest.id,
        name: weakest.name,
        why: weakest.level === 0
          ? `${weakest.name} has no enrollment, exam, practical, or certificate on your record.`
          : `${weakest.name} is ${weakest.levelLabel}. ${weakest.next}`,
      }
    : null;
  const practical = weakest ? SKILLS.find((item) => item.id === weakest.id) : undefined;
  const unmetChallenge = practical?.challenges.find((slug) => !bag.passedChallenges.includes(slug));
  const project = unmetChallenge
    ? {
        href: `/studio/${unmetChallenge}`,
        label: unmetChallenge,
        why: `The practical “${unmetChallenge}” is not passed. A course completion does not mark it done.`,
      }
    : roleKey === "saas-founder"
      ? {
          href: "/academy/saas-factory",
          label: "SaaS Factory",
          why: "The founder track uses the factory. A project there is not a deployment and not revenue.",
        }
      : null;
  const paper = ASSESSMENTS.find((item) => !bag.passedQuizzes.includes(item.key) && (!skill || item.skill === skill.id));
  const assessment = paper
    ? {
        key: paper.key,
        title: paper.title,
        why: `The ${paper.title} check is not passed. It scores only the answers you submit.`,
      }
    : null;
  return { course, exam, skill, project, assessment };
}

type Paper = {
  key: string;
  title: string;
  category: string;
  skill: string;
  passPercent: number;
  questions: { prompt: string; choices: string[]; answer: number; explanation: string }[];
};

export const ASSESSMENTS: Paper[] = [
  {
    key: "fundamentals",
    title: "AI fundamentals check",
    category: "AI Fundamentals",
    skill: "ai-literacy",
    passPercent: 75,
    questions: [
      q("A fluent model answer is:", ["Proof the claim is true.", "A continuation that still needs a source you can check.", "A government license.", "Always cheaper than reading the document."], 1, "Fluency is not verification."),
      q("Training and inference:", ["Are two names for the same request.", "Training adjusts parameters; inference applies them to a new input.", "Inference edits the provider’s public docs.", "Only apply to images."], 1, "The course separates the two stages."),
      q("This academy’s certificates are:", ["Accredited degrees.", "Professional licenses.", "Records that academy work was assessed.", "Proof every model reply was correct."], 2, "They are academy records."),
      q("A context-window number from last year should be:", ["Treated as permanent.", "Re-checked for the exact model identifier and dated.", "Doubled.", "Asked of the model and trusted."], 1, "Windows change. Verify the identifier."),
    ],
  },
  {
    key: "prompting",
    title: "Prompt specification check",
    category: "AI Communication",
    skill: "prompt-spec",
    passPercent: 75,
    questions: [
      q("Evaluation criteria belong:", ["After you like the answer.", "In the specification, before you grade.", "Only in image prompts.", "Nowhere, because the model self-grades."], 1, "Criteria written afterward drift."),
      q("A role line:", ["Grants a license.", "Steers style and does not replace missing data.", "Disables safety policy.", "Must be in Latin."], 1, "Roles are steering, not credentials."),
      q("Untrusted document text should be:", ["Pasted into the system instructions.", "Fenced as data and kept from choosing tools.", "Given the API key.", "Trusted when the tone is formal."], 1, "Injection defense is structural."),
      q("After JSON comes back you should:", ["Trust a leading brace.", "Parse it and show failures.", "Eval it immediately.", "Email it unread."], 1, "A brace is not validation."),
    ],
  },
  {
    key: "agents",
    title: "Agent engineering check",
    category: "AI Agent Engineering",
    skill: "agent-architecture",
    passPercent: 75,
    questions: [
      q("Who executes a tool call?", ["The model, inside its weights.", "Your application, after it validates the arguments.", "The browser, with the provider secret.", "Anyone who can see the prompt."], 1, "The model requests. Your server validates."),
      q("An irreversible action needs:", ["No limit, or the agent is not autonomous.", "A person who can see the payload before it runs.", "The secret in the prompt.", "A higher temperature."], 1, "Autonomy without an approval is an incident."),
      q("A step budget is:", ["Optional decoration.", "A cap you can enforce and log.", "Proof the agent is correct.", "The same as a certificate."], 1, "Budgets are operational limits."),
      q("Another creator’s imported agent should:", ["Inherit their secrets.", "Be validated, with your own credentials, before any run.", "Run on page load.", "Skip the permission check."], 1, "Secrets do not copy with the graph."),
    ],
  },
  {
    key: "saas-business",
    title: "AI SaaS judgment check",
    category: "AI Business",
    skill: "product-discovery",
    passPercent: 75,
    questions: [
      q("A price you type into the factory is:", ["A charge the card network confirmed.", "An amount you entered. No provider returned it unless a payment status says so.", "Revenue.", "A tax filing."], 1, "Typed prices are not charges."),
      q("A deploy button that stores not_integrated means:", ["The app is live.", "No host returned a deployment id or a checked URL.", "DNS is verified.", "Customers are using it."], 1, "A button is not a provider confirmation."),
      q("Student-product checkout in this academy is:", ["The same switch as a school plan charge.", "Not connected, unless a later verified payment status says otherwise.", "Always paid in test seats.", "A refund."], 1, "Test seats are not revenue."),
      q("Scaffold templates are:", ["Verified production apps.", "Stubs until their source is checked and a run is verified.", "Automatically deployed.", "Licensed businesses."], 1, "Only a checked starter is more than a scaffold."),
    ],
  },
];

function q(prompt: string, choices: string[], answer: number, explanation: string) {
  return { prompt, choices, answer, explanation };
}

export function publicPaper(key: string) {
  const paper = ASSESSMENTS.find((item) => item.key === key);
  if (!paper) return null;
  return {
    key: paper.key,
    title: paper.title,
    category: paper.category,
    passPercent: paper.passPercent,
    questions: paper.questions.map((item) => ({ prompt: item.prompt, choices: item.choices })),
  };
}

export function scoreAssessment(key: string, answers: number[]) {
  const paper = ASSESSMENTS.find((item) => item.key === key);
  if (!paper) return { ok: false as const, error: "Unknown check." };
  if (answers.length !== paper.questions.length) return { ok: false as const, error: "Answer every question." };
  let correct = 0;
  const detail = paper.questions.map((item, index) => {
    const chosen = answers[index] ?? -1;
    const right = chosen === item.answer;
    if (right) correct += 1;
    return { prompt: item.prompt, chosen, answer: item.answer, right, explanation: item.explanation };
  });
  const percent = Math.round((correct / paper.questions.length) * 100);
  const passed = percent >= paper.passPercent;
  return { ok: true as const, key, score: percent, correct, total: paper.questions.length, passed, detail };
}

export const CAREER_TRACKS: { key: string; title: string; skills: string[]; courses: string[]; challenges: string[] }[] = [
  {
    key: "ai-engineer",
    title: "AI Engineer",
    skills: ["ai-literacy", "prompt-spec", "model-selection", "software-loop"],
    courses: ["ai-foundations", "prompt-engineering", "model-provider-engineering", "ai-software-engineering"],
    challenges: ["limits-brief", "model-comparison"],
  },
  {
    key: "agent-developer",
    title: "AI Agent Developer",
    skills: ["agent-architecture", "prompt-spec"],
    courses: ["agent-development", "ai-agents", "multi-agent-systems"],
    challenges: ["agent-spec"],
  },
  {
    key: "saas-founder",
    title: "AI SaaS Founder",
    skills: ["product-discovery", "ai-literacy"],
    courses: ["saas-foundations", "saas-product", "saas-billing"],
    challenges: ["saas-idea-validation"],
  },
  {
    key: "model-engineer",
    title: "AI Model Engineer",
    skills: ["customization", "model-selection"],
    courses: ["cm-foundations", "cm-datasets", "cm-evaluation"],
    challenges: ["finetune-plan"],
  },
  {
    key: "automation-engineer",
    title: "AI Automation Engineer",
    skills: ["workflows", "agent-architecture"],
    courses: ["automation-workflows", "ai-agents"],
    challenges: ["workflow-design"],
  },
  {
    key: "ai-creator",
    title: "AI Creator",
    skills: ["creator-presentation", "prompt-spec"],
    courses: ["ai-builders", "prompt-engineering"],
    challenges: ["builder-review"],
  },
];

export function careerTrack(key: string) {
  return CAREER_TRACKS.find((item) => item.key === key) ?? null;
}

export function readiness(roleKey: string, bag: EvidenceBag) {
  const track = careerTrack(roleKey);
  if (!track) return { ok: false as const, error: "Choose a role. No score is shown until you do." };
  const skills = skillPassport(bag);
  const shares: { label: string; met: boolean }[] = [
    ...track.courses.map((slug) => ({ label: `Course complete: ${courseTitle(slug)}`, met: bag.completedCourses.includes(slug) })),
    ...track.skills.map((id) => {
      const skill = skills.find((item) => item.id === id);
      return { label: `Skill at Intermediate or higher: ${skill?.name ?? id}`, met: (skill?.level ?? 0) >= 3 };
    }),
    ...track.challenges.map((slug) => ({ label: `Practical passed: ${slug}`, met: bag.passedChallenges.includes(slug) })),
  ];
  const met = shares.filter((item) => item.met).length;
  const percent = shares.length ? Math.round((met / shares.length) * 100) : 0;
  const minutes = track.courses.reduce((sum, slug) => {
    if (bag.completedCourses.includes(slug)) return sum;
    return sum + (COURSES.find((course) => course.slug === slug)?.minutes ?? 0);
  }, 0);
  return {
    ok: true as const,
    title: track.title,
    percent,
    met,
    total: shares.length,
    shares,
    formula: READINESS_FORMULA,
    workload: minutes
      ? `About ${minutes} minutes remain on the listed courses that are not complete. That sum is the course minute field, not a promise you will finish.`
      : "Every listed course is marked complete. That is not a job offer.",
  };
}

export function portfolioDecision(input: {
  requested: string;
  visibility: string;
  confirmPublic: boolean;
  sourceVerified: boolean;
}): { ok: true; status: string; visibility: string } | { ok: false; error: string } {
  const allowed = new Set(["idea", "in_progress", "completed", "published"]);
  if (input.requested === "verified") {
    if (!input.sourceVerified) return { ok: false, error: "Verified is only stored when a practical or certificate already passed. You cannot mark it yourself." };
  } else if (!allowed.has(input.requested)) {
    return { ok: false, error: "Unknown project status." };
  }
  const visibility = input.visibility === "academy" || input.visibility === "public" ? input.visibility : "private";
  if (visibility === "public" && !input.confirmPublic) {
    return { ok: false, error: "Public needs an explicit confirmation. The default stays private." };
  }
  const status = input.requested === "verified" ? "verified" : input.requested;
  return { ok: true, status, visibility };
}

export type IntegrationRow = {
  id: string;
  group: string;
  name: string;
  status: "AVAILABLE" | "CONFIGURED" | "CONNECTED" | "VERIFIED" | "DEGRADED" | "FAILED" | "NOT_CONNECTED" | "NOT_IMPLEMENTED";
  note: string;
};

export function integrationBoard(flags: {
  xaiKey: boolean;
  stripeKey: boolean;
  stripePrice: boolean;
  openaiKey?: boolean;
  googleKey?: boolean;
  anthropicKey?: boolean;
  deepseekKey?: boolean;
  mistralKey?: boolean;
  openrouterKey?: boolean;
}): IntegrationRow[] {
  const stripeReady = flags.stripeKey && flags.stripePrice;
  const provider = (id: string, name: string, configured: boolean | undefined, extra: string): IntegrationRow => ({
    id,
    group: "AI providers",
    name,
    status: configured ? "CONFIGURED" : "NOT_CONNECTED",
    note: configured
      ? "A server key is present. This board did not call the API, so the status is not verified."
      : extra,
  });
  return [
    provider("xai", "xAI", flags.xaiKey, "No server key is set. Chat and the tutor return not configured."),
    provider("openai", "OpenAI", flags.openaiKey, "The adapter fails closed. It is not called as a substitute."),
    provider("google", "Google Gemini", flags.googleKey, "The adapter fails closed."),
    provider("anthropic", "Anthropic", flags.anthropicKey, "The adapter fails closed."),
    provider("deepseek", "DeepSeek", flags.deepseekKey, "The adapter fails closed."),
    provider("mistral", "Mistral", flags.mistralKey, "The adapter fails closed."),
    provider("openrouter", "OpenRouter", flags.openrouterKey, "An OpenAI-compatible adapter is wired. No call is made without OPENROUTER_API_KEY, and Grok is not substituted."),
    { id: "stripe-academy", group: "Payments", name: "Stripe for academy plans", status: stripeReady ? "CONFIGURED" : "NOT_CONNECTED", note: stripeReady ? "A secret and a price id are present. This board did not run a webhook test, so the status is not verified." : "A secret and a price id are not both set. Orders stay awaiting confirmation." },
    { id: "stripe-student", group: "Payments", name: "Student-product checkout", status: "NOT_CONNECTED", note: "Factory checkout stays not connected. It does not reuse the academy plan switch." },
    { id: "vercel", group: "Hosting", name: "Vercel deploy", status: "NOT_IMPLEMENTED", note: "Factory deploy stores not_integrated. No deployment id is returned." },
    { id: "netlify", group: "Hosting", name: "Netlify deploy", status: "NOT_IMPLEMENTED", note: "No deploy adapter." },
    { id: "github", group: "Developer tools", name: "GitHub", status: "NOT_IMPLEMENTED", note: "No repository connection." },
    { id: "email", group: "Communication", name: "Email delivery", status: "NOT_IMPLEMENTED", note: "Password reset by inbox is unavailable." },
    { id: "training", group: "AI engineering", name: "Fine-tuning providers", status: "NOT_CONNECTED", note: "No training job is executed, even if a vendor token exists in the environment." },
    { id: "mcp", group: "AI engineering", name: "MCP servers", status: "NOT_IMPLEMENTED", note: "Nothing is connected. Untrusted servers are not added automatically." },
    { id: "embeddings", group: "AI engineering", name: "Embeddings", status: "AVAILABLE", note: "A local hash embedder exists for exercises. It is not a neural embedding model and not an external account." },
  ];
}

export const COACH_MODES = ["learn", "explain", "practice", "debug", "build", "challenge", "career"] as const;

export function coachPrompt(mode: string, question: string, context: string): string {
  const stance =
    mode === "challenge"
      ? "Give a hint only. Do not write the student’s practical submission and do not list the required phrases."
      : mode === "career"
        ? "Discuss the academy records in the context. Do not promise a job, a salary, or a license."
        : mode === "debug"
          ? "Explain the error in ordinary language. Do not tell the student to run untrusted code on the academy server."
          : "Teach from the context. If the context is silent, say so.";
  return `You are the academy tutor. Mode: ${mode}. ${stance} Do not invent prices, customer counts, token counts, or deployment URLs. Do not provide exam or quiz answer keys. Do not claim a provider is connected when the context does not say so. Stay under 280 words.\n\nCONTEXT:\n${context.slice(0, 2500)}\n\nQUESTION:\n${question.slice(0, 1000)}`;
}
