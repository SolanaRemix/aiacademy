import { P as planAllows, g as canPerform } from "./rules-BOl-910C.mjs";
import { r as getSql } from "./db-L6oPOxyg.mjs";
import { p as audit, t as COURSES } from "./seed.server-CF8hwWTW.mjs";
import { closeExpiredExamAttempts } from "./ops.server-CkCAUkYQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/intelligence.server-C5Zmua2r.js
/** V1.6 skill, recommendation, career, and portfolio rules. No database. No invented scores. */
var LEVEL_LABELS = [
	"Not assessed",
	"Beginner",
	"Foundation",
	"Intermediate",
	"Advanced",
	"Professional"
];
var READINESS_FORMULA = "Each required course you fully completed, each required skill at Intermediate or higher, and each required practical you passed counts as one share. The percent is shares met divided by shares listed. It is an estimate from academy records. It is not a hiring decision, a license, or a salary.";
var SKILLS = [
	{
		id: "ai-literacy",
		name: "AI literacy",
		category: "AI Fundamentals",
		description: "What a model does, what a fluent answer is not, and the limits you have to re-check.",
		courses: ["ai-foundations"],
		challenges: ["limits-brief"],
		certs: ["foundations"],
		assessment: "fundamentals"
	},
	{
		id: "prompt-spec",
		name: "Prompt specification",
		category: "AI Communication",
		description: "Role, context, output shape, and a check written before you grade the reply.",
		courses: ["prompt-engineering"],
		challenges: ["business-prompt"],
		certs: ["prompt"],
		assessment: "prompting"
	},
	{
		id: "model-selection",
		name: "Model selection",
		category: "AI Model Engineering",
		description: "Provider, product, and model identifier kept apart. Unknown stays unknown.",
		courses: ["model-provider-engineering", "xai-grok"],
		challenges: ["model-comparison"],
		certs: ["model-engineering"],
		assessment: null
	},
	{
		id: "customization",
		name: "Customization concepts",
		category: "AI Model Engineering",
		description: "How fine-tuning differs from a prompt. A plan here is not a trained checkpoint.",
		courses: ["cm-foundations", "cm-customization"],
		challenges: ["finetune-plan"],
		certs: ["finetune-engineer"],
		assessment: null
	},
	{
		id: "agent-architecture",
		name: "Agent architecture",
		category: "AI Agent Engineering",
		description: "Tools, budgets, permissions, and a person on irreversible steps.",
		courses: ["ai-agents", "agent-development"],
		challenges: ["agent-spec"],
		certs: ["agent"],
		assessment: "agents"
	},
	{
		id: "software-loop",
		name: "AI software engineering",
		category: "AI Software Engineering",
		description: "Review, tests, ownership, and what happens when the provider times out.",
		courses: ["ai-software-engineering"],
		challenges: ["production-review"],
		certs: [],
		assessment: null
	},
	{
		id: "workflows",
		name: "Automation workflows",
		category: "AI Automation",
		description: "Triggers, actions, and a human approval before something that cannot be undone.",
		courses: ["automation-workflows"],
		challenges: ["workflow-design"],
		certs: [],
		assessment: null
	},
	{
		id: "product-discovery",
		name: "SaaS product judgment",
		category: "AI Business",
		description: "A customer and a problem, separated from a typed price and from revenue you did not receive.",
		courses: ["saas-foundations", "saas-product"],
		challenges: ["saas-idea-validation"],
		certs: ["saas-founder"],
		assessment: "saas-business"
	},
	{
		id: "creator-presentation",
		name: "Builder review",
		category: "AI Creator Skills",
		description: "Look at a generated app for secrets, authorization, and the failure the user would see.",
		courses: ["ai-builders"],
		challenges: ["builder-review"],
		certs: ["builder"],
		assessment: null
	}
];
var has = (list, items) => items.some((item) => list.includes(item));
function skillState(spec, bag) {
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
		spec.assessment && bag.passedQuizzes.includes(spec.assessment) ? spec.assessment : null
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
		stages: {
			learned,
			practiced,
			assessed,
			demonstrated,
			verified
		},
		evidenceCount,
		next,
		confidence: level === 0 ? "none" : level <= 2 ? "low" : "recorded"
	};
}
function skillPassport(bag) {
	return SKILLS.map((spec) => skillState(spec, bag));
}
function courseTitle(slug) {
	return COURSES.find((course) => course.slug === slug)?.title ?? slug;
}
function recommend(bag, plan, roleKey) {
	const open = [...COURSES].sort((a, b) => a.sort - b.sort).filter((course) => planAllows(plan, course.tier));
	const enrolled = open.find((course) => bag.enrolled.includes(course.slug) && !bag.completedCourses.includes(course.slug));
	const examDue = open.find((course) => bag.completedCourses.includes(course.slug) && !bag.passedExams.includes(course.slug));
	const track = CAREER_TRACKS.find((item) => item.key === roleKey);
	const trackCourse = track ? open.find((course) => track.courses.includes(course.slug) && !bag.completedCourses.includes(course.slug) && !bag.enrolled.includes(course.slug)) : void 0;
	const catalog = open.find((course) => !bag.completedCourses.includes(course.slug) && !bag.enrolled.includes(course.slug));
	const chosen = enrolled ?? trackCourse ?? catalog;
	const course = chosen ? {
		slug: chosen.slug,
		title: chosen.title,
		why: enrolled ? `You are enrolled in ${chosen.title} and the lessons are not all complete.` : track ? `The ${track.title} track still lists ${chosen.title}, and it is not on your completed record.` : bag.completedCourses.length === 0 ? "No course is completed on your record. This is the earliest course your plan allows." : `${chosen.title} is published, allowed on your plan, and not completed.`
	} : null;
	const exam = examDue ? {
		slug: examDue.slug,
		title: examDue.title,
		why: `${examDue.title} lessons are complete and the exam is not passed. Completion is not the exam.`
	} : null;
	const skills = skillPassport(bag);
	const weakest = [...track ? skills.filter((skill) => track.skills.includes(skill.id)) : skills].sort((a, b) => a.level - b.level || a.name.localeCompare(b.name))[0] ?? null;
	const skill = weakest ? {
		id: weakest.id,
		name: weakest.name,
		why: weakest.level === 0 ? `${weakest.name} has no enrollment, exam, practical, or certificate on your record.` : `${weakest.name} is ${weakest.levelLabel}. ${weakest.next}`
	} : null;
	const unmetChallenge = (weakest ? SKILLS.find((item) => item.id === weakest.id) : void 0)?.challenges.find((slug) => !bag.passedChallenges.includes(slug));
	const project = unmetChallenge ? {
		href: `/studio/${unmetChallenge}`,
		label: unmetChallenge,
		why: `The practical “${unmetChallenge}” is not passed. A course completion does not mark it done.`
	} : roleKey === "saas-founder" ? {
		href: "/academy/saas-factory",
		label: "SaaS Factory",
		why: "The founder track uses the factory. A project there is not a deployment and not revenue."
	} : null;
	const paper = ASSESSMENTS.find((item) => !bag.passedQuizzes.includes(item.key) && (!skill || item.skill === skill.id));
	return {
		course,
		exam,
		skill,
		project,
		assessment: paper ? {
			key: paper.key,
			title: paper.title,
			why: `The ${paper.title} check is not passed. It scores only the answers you submit.`
		} : null
	};
}
var ASSESSMENTS = [
	{
		key: "fundamentals",
		title: "AI fundamentals check",
		category: "AI Fundamentals",
		skill: "ai-literacy",
		passPercent: 75,
		questions: [
			q("A fluent model answer is:", [
				"Proof the claim is true.",
				"A continuation that still needs a source you can check.",
				"A government license.",
				"Always cheaper than reading the document."
			], 1, "Fluency is not verification."),
			q("Training and inference:", [
				"Are two names for the same request.",
				"Training adjusts parameters; inference applies them to a new input.",
				"Inference edits the provider’s public docs.",
				"Only apply to images."
			], 1, "The course separates the two stages."),
			q("This academy’s certificates are:", [
				"Accredited degrees.",
				"Professional licenses.",
				"Records that academy work was assessed.",
				"Proof every model reply was correct."
			], 2, "They are academy records."),
			q("A context-window number from last year should be:", [
				"Treated as permanent.",
				"Re-checked for the exact model identifier and dated.",
				"Doubled.",
				"Asked of the model and trusted."
			], 1, "Windows change. Verify the identifier.")
		]
	},
	{
		key: "prompting",
		title: "Prompt specification check",
		category: "AI Communication",
		skill: "prompt-spec",
		passPercent: 75,
		questions: [
			q("Evaluation criteria belong:", [
				"After you like the answer.",
				"In the specification, before you grade.",
				"Only in image prompts.",
				"Nowhere, because the model self-grades."
			], 1, "Criteria written afterward drift."),
			q("A role line:", [
				"Grants a license.",
				"Steers style and does not replace missing data.",
				"Disables safety policy.",
				"Must be in Latin."
			], 1, "Roles are steering, not credentials."),
			q("Untrusted document text should be:", [
				"Pasted into the system instructions.",
				"Fenced as data and kept from choosing tools.",
				"Given the API key.",
				"Trusted when the tone is formal."
			], 1, "Injection defense is structural."),
			q("After JSON comes back you should:", [
				"Trust a leading brace.",
				"Parse it and show failures.",
				"Eval it immediately.",
				"Email it unread."
			], 1, "A brace is not validation.")
		]
	},
	{
		key: "agents",
		title: "Agent engineering check",
		category: "AI Agent Engineering",
		skill: "agent-architecture",
		passPercent: 75,
		questions: [
			q("Who executes a tool call?", [
				"The model, inside its weights.",
				"Your application, after it validates the arguments.",
				"The browser, with the provider secret.",
				"Anyone who can see the prompt."
			], 1, "The model requests. Your server validates."),
			q("An irreversible action needs:", [
				"No limit, or the agent is not autonomous.",
				"A person who can see the payload before it runs.",
				"The secret in the prompt.",
				"A higher temperature."
			], 1, "Autonomy without an approval is an incident."),
			q("A step budget is:", [
				"Optional decoration.",
				"A cap you can enforce and log.",
				"Proof the agent is correct.",
				"The same as a certificate."
			], 1, "Budgets are operational limits."),
			q("Another creator’s imported agent should:", [
				"Inherit their secrets.",
				"Be validated, with your own credentials, before any run.",
				"Run on page load.",
				"Skip the permission check."
			], 1, "Secrets do not copy with the graph.")
		]
	},
	{
		key: "saas-business",
		title: "AI SaaS judgment check",
		category: "AI Business",
		skill: "product-discovery",
		passPercent: 75,
		questions: [
			q("A price you type into the factory is:", [
				"A charge the card network confirmed.",
				"An amount you entered. No provider returned it unless a payment status says so.",
				"Revenue.",
				"A tax filing."
			], 1, "Typed prices are not charges."),
			q("A deploy button that stores not_integrated means:", [
				"The app is live.",
				"No host returned a deployment id or a checked URL.",
				"DNS is verified.",
				"Customers are using it."
			], 1, "A button is not a provider confirmation."),
			q("Student-product checkout in this academy is:", [
				"The same switch as a school plan charge.",
				"Not connected, unless a later verified payment status says otherwise.",
				"Always paid in test seats.",
				"A refund."
			], 1, "Test seats are not revenue."),
			q("Scaffold templates are:", [
				"Verified production apps.",
				"Stubs until their source is checked and a run is verified.",
				"Automatically deployed.",
				"Licensed businesses."
			], 1, "Only a checked starter is more than a scaffold.")
		]
	}
];
function q(prompt, choices, answer, explanation) {
	return {
		prompt,
		choices,
		answer,
		explanation
	};
}
function publicPaper(key) {
	const paper = ASSESSMENTS.find((item) => item.key === key);
	if (!paper) return null;
	return {
		key: paper.key,
		title: paper.title,
		category: paper.category,
		passPercent: paper.passPercent,
		questions: paper.questions.map((item) => ({
			prompt: item.prompt,
			choices: item.choices
		}))
	};
}
function scoreAssessment(key, answers) {
	const paper = ASSESSMENTS.find((item) => item.key === key);
	if (!paper) return {
		ok: false,
		error: "Unknown check."
	};
	if (answers.length !== paper.questions.length) return {
		ok: false,
		error: "Answer every question."
	};
	let correct = 0;
	const detail = paper.questions.map((item, index) => {
		const chosen = answers[index] ?? -1;
		const right = chosen === item.answer;
		if (right) correct += 1;
		return {
			prompt: item.prompt,
			chosen,
			answer: item.answer,
			right,
			explanation: item.explanation
		};
	});
	const percent = Math.round(correct / paper.questions.length * 100);
	const passed = percent >= paper.passPercent;
	return {
		ok: true,
		key,
		score: percent,
		correct,
		total: paper.questions.length,
		passed,
		detail
	};
}
var CAREER_TRACKS = [
	{
		key: "ai-engineer",
		title: "AI Engineer",
		skills: [
			"ai-literacy",
			"prompt-spec",
			"model-selection",
			"software-loop"
		],
		courses: [
			"ai-foundations",
			"prompt-engineering",
			"model-provider-engineering",
			"ai-software-engineering"
		],
		challenges: ["limits-brief", "model-comparison"]
	},
	{
		key: "agent-developer",
		title: "AI Agent Developer",
		skills: ["agent-architecture", "prompt-spec"],
		courses: [
			"agent-development",
			"ai-agents",
			"multi-agent-systems"
		],
		challenges: ["agent-spec"]
	},
	{
		key: "saas-founder",
		title: "AI SaaS Founder",
		skills: ["product-discovery", "ai-literacy"],
		courses: [
			"saas-foundations",
			"saas-product",
			"saas-billing"
		],
		challenges: ["saas-idea-validation"]
	},
	{
		key: "model-engineer",
		title: "AI Model Engineer",
		skills: ["customization", "model-selection"],
		courses: [
			"cm-foundations",
			"cm-datasets",
			"cm-evaluation"
		],
		challenges: ["finetune-plan"]
	},
	{
		key: "automation-engineer",
		title: "AI Automation Engineer",
		skills: ["workflows", "agent-architecture"],
		courses: ["automation-workflows", "ai-agents"],
		challenges: ["workflow-design"]
	},
	{
		key: "ai-creator",
		title: "AI Creator",
		skills: ["creator-presentation", "prompt-spec"],
		courses: ["ai-builders", "prompt-engineering"],
		challenges: ["builder-review"]
	}
];
function careerTrack(key) {
	return CAREER_TRACKS.find((item) => item.key === key) ?? null;
}
function readiness(roleKey, bag) {
	const track = careerTrack(roleKey);
	if (!track) return {
		ok: false,
		error: "Choose a role. No score is shown until you do."
	};
	const skills = skillPassport(bag);
	const shares = [
		...track.courses.map((slug) => ({
			label: `Course complete: ${courseTitle(slug)}`,
			met: bag.completedCourses.includes(slug)
		})),
		...track.skills.map((id) => {
			const skill = skills.find((item) => item.id === id);
			return {
				label: `Skill at Intermediate or higher: ${skill?.name ?? id}`,
				met: (skill?.level ?? 0) >= 3
			};
		}),
		...track.challenges.map((slug) => ({
			label: `Practical passed: ${slug}`,
			met: bag.passedChallenges.includes(slug)
		}))
	];
	const met = shares.filter((item) => item.met).length;
	const percent = shares.length ? Math.round(met / shares.length * 100) : 0;
	const minutes = track.courses.reduce((sum, slug) => {
		if (bag.completedCourses.includes(slug)) return sum;
		return sum + (COURSES.find((course) => course.slug === slug)?.minutes ?? 0);
	}, 0);
	return {
		ok: true,
		title: track.title,
		percent,
		met,
		total: shares.length,
		shares,
		formula: READINESS_FORMULA,
		workload: minutes ? `About ${minutes} minutes remain on the listed courses that are not complete. That sum is the course minute field, not a promise you will finish.` : "Every listed course is marked complete. That is not a job offer."
	};
}
function portfolioDecision(input) {
	const allowed = /* @__PURE__ */ new Set([
		"idea",
		"in_progress",
		"completed",
		"published"
	]);
	if (input.requested === "verified") {
		if (!input.sourceVerified) return {
			ok: false,
			error: "Verified is only stored when a practical or certificate already passed. You cannot mark it yourself."
		};
	} else if (!allowed.has(input.requested)) return {
		ok: false,
		error: "Unknown project status."
	};
	const visibility = input.visibility === "academy" || input.visibility === "public" ? input.visibility : "private";
	if (visibility === "public" && !input.confirmPublic) return {
		ok: false,
		error: "Public needs an explicit confirmation. The default stays private."
	};
	return {
		ok: true,
		status: input.requested === "verified" ? "verified" : input.requested,
		visibility
	};
}
function integrationBoard(flags) {
	const stripeReady = flags.stripeKey && flags.stripePrice;
	const provider = (id, name, configured, extra) => ({
		id,
		group: "AI providers",
		name,
		status: configured ? "CONFIGURED" : "NOT_CONNECTED",
		note: configured ? "A server key is present. This board did not call the API, so the status is not verified." : extra
	});
	return [
		provider("xai", "xAI", flags.xaiKey, "No server key is set. Chat and the tutor return not configured."),
		provider("openai", "OpenAI", flags.openaiKey, "The adapter fails closed. It is not called as a substitute."),
		provider("google", "Google Gemini", flags.googleKey, "The adapter fails closed."),
		provider("anthropic", "Anthropic", flags.anthropicKey, "The adapter fails closed."),
		provider("deepseek", "DeepSeek", flags.deepseekKey, "The adapter fails closed."),
		provider("mistral", "Mistral", flags.mistralKey, "The adapter fails closed."),
		provider("openrouter", "OpenRouter", flags.openrouterKey, "An OpenAI-compatible adapter is wired. No call is made without OPENROUTER_API_KEY, and Grok is not substituted."),
		{
			id: "stripe-academy",
			group: "Payments",
			name: "Stripe for academy plans",
			status: stripeReady ? "CONFIGURED" : "NOT_CONNECTED",
			note: stripeReady ? "A secret and a price id are present. This board did not run a webhook test, so the status is not verified." : "A secret and a price id are not both set. Orders stay awaiting confirmation."
		},
		{
			id: "stripe-student",
			group: "Payments",
			name: "Student-product checkout",
			status: "NOT_CONNECTED",
			note: "Factory checkout stays not connected. It does not reuse the academy plan switch."
		},
		{
			id: "vercel",
			group: "Hosting",
			name: "Vercel deploy",
			status: "NOT_IMPLEMENTED",
			note: "Factory deploy stores not_integrated. No deployment id is returned."
		},
		{
			id: "netlify",
			group: "Hosting",
			name: "Netlify deploy",
			status: "NOT_IMPLEMENTED",
			note: "No deploy adapter."
		},
		{
			id: "github",
			group: "Developer tools",
			name: "GitHub",
			status: "NOT_IMPLEMENTED",
			note: "No repository connection."
		},
		{
			id: "email",
			group: "Communication",
			name: "Email delivery",
			status: "NOT_IMPLEMENTED",
			note: "Password reset by inbox is unavailable."
		},
		{
			id: "training",
			group: "AI engineering",
			name: "Fine-tuning providers",
			status: "NOT_CONNECTED",
			note: "No training job is executed, even if a vendor token exists in the environment."
		},
		{
			id: "mcp",
			group: "AI engineering",
			name: "MCP servers",
			status: "NOT_IMPLEMENTED",
			note: "Nothing is connected. Untrusted servers are not added automatically."
		},
		{
			id: "embeddings",
			group: "AI engineering",
			name: "Embeddings",
			status: "AVAILABLE",
			note: "A local hash embedder exists for exercises. It is not a neural embedding model and not an external account."
		}
	];
}
function coachPrompt(mode, question, context) {
	return `You are the academy tutor. Mode: ${mode}. ${mode === "challenge" ? "Give a hint only. Do not write the student’s practical submission and do not list the required phrases." : mode === "career" ? "Discuss the academy records in the context. Do not promise a job, a salary, or a license." : mode === "debug" ? "Explain the error in ordinary language. Do not tell the student to run untrusted code on the academy server." : "Teach from the context. If the context is silent, say so."} Do not invent prices, customer counts, token counts, or deployment URLs. Do not provide exam or quiz answer keys. Do not claim a provider is connected when the context does not say so. Stay under 280 words.\n\nCONTEXT:\n${context.slice(0, 2500)}\n\nQUESTION:\n${question.slice(0, 1e3)}`;
}
var ready = null;
function ensureIntelligence() {
	ready ??= createTables().catch((error) => {
		ready = null;
		throw error;
	});
	return ready;
}
async function createTables() {
	const sql = await getSql();
	await sql`create table if not exists skill_quiz_attempts (
    id serial primary key,
    user_id text not null,
    assessment_key text not null,
    score integer not null,
    passed boolean not null,
    answers text not null,
    created_at timestamptz not null default now()
  )`;
	await sql`create index if not exists skill_quiz_user on skill_quiz_attempts (user_id, assessment_key)`;
	await sql`create table if not exists career_profiles (
    user_id text primary key,
    objective text not null default '',
    industry text not null default '',
    role_key text not null default '',
    experience text not null default '',
    interests text not null default '',
    work_type text not null default '',
    updated_at timestamptz not null default now()
  )`;
	await sql`create table if not exists portfolio_entries (
    id serial primary key,
    user_id text not null,
    title text not null,
    summary text not null default '',
    category text not null default '',
    status text not null,
    visibility text not null default 'private',
    source_kind text not null default 'independent',
    source_ref text not null default '',
    license text not null default '',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  )`;
	await sql`create index if not exists portfolio_owner on portfolio_entries (user_id)`;
}
function num(value) {
	return typeof value === "number" ? value : Number(value ?? 0);
}
async function bagFor(sql, userId) {
	const enrolled = await sql`select course_slug from enrollments where user_id = ${userId}`;
	const courses = await sql`select c.slug,
      (select count(*)::int from lessons l where l.course_slug = c.slug) as lessons,
      (select count(*)::int from lessons l join lesson_progress p on p.lesson_id = l.id and p.user_id = ${userId} and p.status = 'completed' where l.course_slug = c.slug) as done
    from courses c where c.published = true`;
	const exams = await sql`select c.slug from exam_attempts a
    join exams e on e.id = a.exam_id join courses c on c.slug = e.course_slug
    where a.user_id = ${userId} and a.passed = true`;
	const challenges = await sql`select challenge_slug, status from challenge_submissions where user_id = ${userId}`;
	const certs = await sql`select cert_key from certificates where user_id = ${userId} and status = 'issued'`;
	const quizzes = await sql`select distinct assessment_key from skill_quiz_attempts where user_id = ${userId} and passed = true`;
	return {
		enrolled: enrolled.map((row) => row.course_slug),
		completedCourses: courses.filter((row) => num(row.lessons) > 0 && num(row.done) >= num(row.lessons)).map((row) => row.slug),
		passedExams: [...new Set(exams.map((row) => row.slug))],
		passedChallenges: [...new Set(challenges.filter((row) => row.status === "auto_pass" || row.status === "approved").map((row) => row.challenge_slug))],
		submittedChallenges: [...new Set(challenges.map((row) => row.challenge_slug))],
		issuedCerts: certs.map((row) => row.cert_key),
		passedQuizzes: quizzes.map((row) => row.assessment_key)
	};
}
async function passportDesk(userId) {
	await ensureIntelligence();
	const sql = await getSql();
	const profile = (await sql`select display_name, headline, bio, plan_key, xp, streak_days from user_profiles where user_id = ${userId}`)[0];
	if (!profile) return {
		ok: false,
		error: "Profile not found."
	};
	const social = await sql`select username, avatar_url, profile_visibility from student_social_settings where user_id = ${userId}`;
	const bag = await bagFor(sql, userId);
	const career = await sql`select objective, industry, role_key, experience, interests, work_type from career_profiles where user_id = ${userId}`;
	const roleKey = career[0]?.role_key || null;
	const skills = skillPassport(bag);
	const next = recommend(bag, profile.plan_key, roleKey);
	const road = roleKey ? readiness(roleKey, bag) : {
		ok: false,
		error: "Choose a role. No score is shown until you do."
	};
	const portfolio = await sql`select id, title, summary, category, status, visibility, source_kind, source_ref, license, updated_at::text as updated_at from portfolio_entries where user_id = ${userId} order by updated_at desc`;
	const projects = await sql`select id, name, template_key, status from saas_projects where user_id = ${userId} order by id desc`;
	const certs = await sql`select number, title, status, cert_key from certificates where user_id = ${userId} order by id desc`;
	const activity = await sql`select title, activity, created_at::text as created_at from student_activity_events where user_id = ${userId} order by id desc limit 12`;
	const lesson = await sql`select l.slug as lesson_slug, l.title as lesson_title, c.slug as course_slug, c.title as course_title
    from enrollments e
    join courses c on c.slug = e.course_slug
    join lessons l on l.course_slug = c.slug
    left join lesson_progress p on p.lesson_id = l.id and p.user_id = ${userId} and p.status = 'completed'
    where e.user_id = ${userId} and p.lesson_id is null
    order by c.sort_order, l.sort_order
    limit 1`;
	const attempts = await sql`select assessment_key, score, passed, created_at::text as created_at from skill_quiz_attempts where user_id = ${userId} order by id desc limit 8`;
	return {
		ok: true,
		name: profile.display_name,
		headline: profile.headline,
		bio: profile.bio,
		plan: profile.plan_key,
		xp: num(profile.xp),
		streak: num(profile.streak_days),
		username: social[0]?.username ?? "",
		avatarUrl: social[0]?.avatar_url ?? "",
		visibility: social[0]?.profile_visibility ?? "private",
		skills,
		next,
		career: career[0] ?? null,
		roadmap: road,
		portfolio,
		projects,
		certificates: certs,
		activity,
		continueLesson: lesson[0] ?? null,
		attempts,
		checks: ASSESSMENTS.map((item) => ({
			key: item.key,
			title: item.title,
			category: item.category
		})),
		tracks: [
			"ai-engineer",
			"agent-developer",
			"saas-founder",
			"model-engineer",
			"automation-engineer",
			"ai-creator"
		]
	};
}
async function submitSkillCheck(userId, key, answers) {
	await ensureIntelligence();
	const scored = scoreAssessment(key, answers);
	if (!scored.ok) return scored;
	const sql = await getSql();
	const prior = await sql`select score, passed, answers from skill_quiz_attempts where user_id = ${userId} and assessment_key = ${key} order by id desc limit 1`;
	const encoded = JSON.stringify(answers);
	if (prior[0]?.answers === encoded) return {
		...scored,
		duplicate: true,
		note: "This attempt was already recorded."
	};
	await sql`insert into skill_quiz_attempts (user_id, assessment_key, score, passed, answers) values (${userId}, ${key}, ${scored.score}, ${scored.passed}, ${encoded})`;
	await audit(sql, userId, "skill.check", key, scored.passed ? "passed" : "not_passed");
	return {
		...scored,
		duplicate: false,
		note: scored.passed ? "Passed. The skill record now counts this check as assessed, not as professional." : "Not passed. No skill level was raised."
	};
}
function paper(key) {
	return publicPaper(key);
}
async function saveCareer(userId, input) {
	await ensureIntelligence();
	if (input.roleKey && !careerTrack(input.roleKey)) return {
		ok: false,
		error: "Unknown role."
	};
	const sql = await getSql();
	await sql`insert into career_profiles (user_id, objective, industry, role_key, experience, interests, work_type)
    values (${userId}, ${input.objective}, ${input.industry}, ${input.roleKey}, ${input.experience}, ${input.interests}, ${input.workType})
    on conflict (user_id) do update set objective = ${input.objective}, industry = ${input.industry}, role_key = ${input.roleKey}, experience = ${input.experience}, interests = ${input.interests}, work_type = ${input.workType}, updated_at = now()`;
	await audit(sql, userId, "career.save", input.roleKey || "none", "profile");
	return { ok: true };
}
async function savePortfolio(userId, input) {
	await ensureIntelligence();
	const sql = await getSql();
	const kind = input.sourceKind === "saas" || input.sourceKind === "challenge" ? input.sourceKind : "independent";
	let sourceVerified = false;
	if (kind === "challenge" && input.sourceRef) {
		const rows = await sql`select id from challenge_submissions where user_id = ${userId} and challenge_slug = ${input.sourceRef} and status in ('auto_pass', 'approved') limit 1`;
		sourceVerified = Boolean(rows[0]);
	}
	if (kind === "saas" && input.sourceRef) {
		if (!(await sql`select id from saas_projects where id = ${Number(input.sourceRef)} and user_id = ${userId}`)[0]) return {
			ok: false,
			error: "That factory project is not yours."
		};
	}
	const decision = portfolioDecision({
		requested: input.requested,
		visibility: input.visibility,
		confirmPublic: input.confirmPublic,
		sourceVerified
	});
	if (!decision.ok) return decision;
	const count = await sql`select count(*)::int as n from portfolio_entries where user_id = ${userId}`;
	if (!input.id && num(count[0]?.n) >= 20) return {
		ok: false,
		error: "Portfolio limit is 20 entries."
	};
	if (input.id) {
		if (!(await sql`update portfolio_entries set title = ${input.title}, summary = ${input.summary}, category = ${input.category}, status = ${decision.status}, visibility = ${decision.visibility}, license = ${input.license}, updated_at = now() where id = ${input.id} and user_id = ${userId} returning id`)[0]) return {
			ok: false,
			error: "That entry is not on your portfolio."
		};
		await audit(sql, userId, "portfolio.update", String(input.id), decision.status);
		return {
			ok: true,
			id: input.id,
			status: decision.status,
			visibility: decision.visibility
		};
	}
	const inserted = await sql`insert into portfolio_entries (user_id, title, summary, category, status, visibility, source_kind, source_ref, license)
    values (${userId}, ${input.title}, ${input.summary}, ${input.category}, ${decision.status}, ${decision.visibility}, ${kind}, ${input.sourceRef}, ${input.license}) returning id`;
	await audit(sql, userId, "portfolio.create", String(inserted[0]?.id ?? ""), decision.visibility);
	return {
		ok: true,
		id: inserted[0]?.id ?? 0,
		status: decision.status,
		visibility: decision.visibility
	};
}
async function publicPortfolio(username) {
	await ensureIntelligence();
	return (await getSql())`select e.title, e.summary, e.category, e.status, e.license
    from portfolio_entries e
    join student_social_settings s on s.user_id = e.user_id
    where s.username = ${username} and s.profile_visibility = 'public' and e.visibility = 'public'
    order by e.updated_at desc`;
}
async function askCoach(userId, input) {
	await ensureIntelligence();
	const sql = await getSql();
	await closeExpiredExamAttempts(sql, userId);
	if ((await sql`select id from exam_attempts where user_id = ${userId} and status = 'in_progress' limit 1`)[0]) return {
		ok: false,
		error: "The tutor is paused while an examination is in progress."
	};
	const bag = await bagFor(sql, userId);
	const career = await sql`select role_key, objective from career_profiles where user_id = ${userId}`;
	const skills = skillPassport(bag).filter((skill) => skill.level > 0).slice(0, 6);
	const context = [
		career[0]?.role_key ? `Role interest: ${career[0].role_key}. Objective: ${career[0].objective}` : "No career role saved.",
		skills.length ? skills.map((skill) => `${skill.name}: ${skill.levelLabel}`).join("; ") : "No skill evidence yet.",
		"Payments, deploys, and revenue are not confirmed unless a status on the record says so."
	].join("\n");
	const result = await coachCall(userId, coachPrompt(input.mode, input.question, context));
	if (result.ok) await sql`insert into tutor_sessions (user_id, course_slug, lesson_slug, question, answer, grounding) values (${userId}, 'coach', ${input.mode}, ${input.question}, ${result.text}, ${"Skill levels and career role from the student record. Not a second source of truth."})`;
	return result;
}
async function coachCall(userId, prompt) {
	const sql = await getSql();
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) {
		await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'tutor', false, 'not_configured')`;
		return {
			ok: false,
			error: "The xAI tutor is not configured. Your records are still here."
		};
	}
	if (num((await sql`select count(*)::int as n from ai_usage_logs where user_id = ${userId} and purpose = 'tutor' and created_at > now() - interval '1 day'`)[0]?.n) >= 20) return {
		ok: false,
		error: "Daily tutor limit reached."
	};
	try {
		const response = await fetch("https://api.x.ai/v1/chat/completions", {
			method: "POST",
			signal: AbortSignal.timeout(25e3),
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				model: "grok-4.5",
				max_tokens: 450,
				messages: [{
					role: "user",
					content: prompt
				}]
			})
		});
		if (!response.ok) {
			await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'tutor', false, ${"http_" + response.status})`;
			return {
				ok: false,
				error: `xAI returned HTTP ${response.status}. No substitute answer was generated.`
			};
		}
		const text = (await response.json()).choices?.[0]?.message?.content ?? "";
		if (!text) return {
			ok: false,
			error: "xAI returned an empty reply."
		};
		await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'tutor', true, null)`;
		return {
			ok: true,
			text,
			model: "grok-4.5"
		};
	} catch {
		await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'tutor', false, 'timeout_or_network')`;
		return {
			ok: false,
			error: "The xAI request timed out or could not connect."
		};
	}
}
function integrations() {
	return integrationBoard({
		xaiKey: Boolean(process.env.XAI_API_KEY),
		stripeKey: Boolean(process.env.STRIPE_SECRET_KEY),
		stripePrice: Boolean(process.env.STRIPE_PRICE_PRO || process.env.STRIPE_PRICE_PROFESSIONAL || process.env.STRIPE_PRICE_ENTERPRISE),
		openaiKey: Boolean(process.env.OPENAI_API_KEY),
		googleKey: Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY),
		anthropicKey: Boolean(process.env.ANTHROPIC_API_KEY),
		deepseekKey: Boolean(process.env.DEEPSEEK_API_KEY),
		mistralKey: Boolean(process.env.MISTRAL_API_KEY),
		openrouterKey: Boolean(process.env.OPENROUTER_API_KEY)
	});
}
async function passportOps(userId) {
	await ensureIntelligence();
	const sql = await getSql();
	const role = await sql`select role from user_profiles where user_id = ${userId}`;
	if (!canPerform(role[0]?.role ?? "", "review")) throw new Error("You do not have permission for that action.");
	const checks = await sql`select count(*)::int as n from skill_quiz_attempts`;
	const careers = await sql`select count(*)::int as n from career_profiles`;
	const entries = await sql`select count(*)::int as n from portfolio_entries`;
	const listed = await sql`select count(*)::int as n from portfolio_entries where visibility = 'public'`;
	return {
		skillChecks: num(checks[0]?.n),
		careerProfiles: num(careers[0]?.n),
		portfolioEntries: num(entries[0]?.n),
		publicEntries: num(listed[0]?.n),
		revenue: null,
		note: "Counts are rows. Revenue is null. No provider cost is computed."
	};
}
//#endregion
export { askCoach, ensureIntelligence, integrations, paper, passportDesk, passportOps, publicPortfolio, saveCareer, savePortfolio, submitSkillCheck };
