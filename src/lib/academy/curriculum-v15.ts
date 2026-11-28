import type { CourseSeed, Question, SchoolSeed } from "./curriculum";
import type { AutoRules } from "./rules";

const q = (prompt: string, choices: string[], answer: number, explanation: string): Question => ({ prompt, choices, answer, explanation });

function lesson(slug: string, title: string, minutes: number, objectives: string, body: string, check: Question) {
  return { slug, title, minutes, objectives, body, check };
}

function course(
  slug: string,
  title: string,
  summary: string,
  objectives: string,
  prerequisites: string,
  difficulty: string,
  minutes: number,
  tier: CourseSeed["tier"],
  certKey: string | null,
  sort: number,
  lessons: CourseSeed["lessons"],
  exam: Question[],
): CourseSeed {
  return {
    slug,
    school: "saas-factory",
    title,
    summary,
    objectives,
    prerequisites,
    difficulty,
    minutes,
    tier,
    certKey,
    passPercent: 80,
    sort,
    lessons,
    examTitle: `${title} examination`,
    examMinutes: 15,
    exam,
  };
}

export const V15_SCHOOLS: SchoolSeed[] = [
  {
    slug: "saas-factory",
    code: "Q",
    title: "AI SaaS & Digital Entrepreneurship",
    summary: "Build a product record you can export, run the one checked chat starter inside the academy, and refuse to invent revenue, customers, or a deployment.",
    sort: 17,
  },
];

export const V15_ROADMAP: { code: string; track: string; title: string; status: "unpublished" }[] = [
  ["A", ["Understanding the SaaS business model", "Finding real customer problems", "AI market research", "Competitor analysis", "Customer interviews and validation", "Product positioning", "Minimum viable product planning", "Product roadmaps", "Pricing strategy", "Launch planning"]],
  ["B", ["Modern web application architecture", "Frontend development", "Backend development", "API design", "Database engineering", "Authentication and authorization", "Multi-tenant applications", "File and object storage", "Real-time applications", "Testing and debugging", "Performance optimization", "Production readiness"]],
  ["C", ["Integrating AI model APIs", "AI assistant applications", "AI agent applications", "Multi-model SaaS products", "RAG-powered SaaS", "AI workflow automation", "AI document processing", "AI customer support", "AI usage and token billing", "AI product safety and reliability"]],
  ["D", ["SaaS subscription architecture", "Free and paid plans", "Subscription entitlements", "Payment provider integration", "Checkout and payment confirmation", "Webhook processing", "Subscription lifecycle", "Invoices and receipts", "Refunds and cancellations", "Revenue and financial reporting"]],
  ["E", ["Application hosting", "Cloud infrastructure", "Environment configuration", "CI/CD", "Domain management", "SSL and HTTPS", "Database deployment", "Logging and monitoring", "Backup and recovery", "Scaling SaaS applications"]],
  ["F", ["SaaS business planning", "Customer acquisition", "Landing pages and conversion", "Content marketing", "SEO fundamentals", "Affiliate and referral systems", "Customer retention", "Product analytics", "Revenue optimization", "Scaling a digital business"]],
].flatMap(([track, titles]) => (titles as string[]).map((title, index) => ({
  code: `Q-${track}${String(index + 1).padStart(2, "0")}`,
  track: String(track),
  title,
  status: "unpublished" as const,
})));

export const V15_COURSES: CourseSeed[] = [
  course(
    "saas-foundations",
    "SaaS Business Foundations",
    "What a subscription product is, and which numbers you are not allowed to invent.",
    "Separate a plan, a charge, a customer, and a hope.",
    "None.",
    "beginner",
    40,
    "free",
    "saas-founder",
    100,
    [
      lesson(
        "what-saas-is",
        "A SaaS product is a service with a bill",
        20,
        "Name the four parts: software, tenant, entitlement, and a confirmed charge.",
        "Software as a service means someone else runs the application and the customer pays for access over time. A landing page is not the service. A price typed into a form is not a charge. A row that says not charged is not revenue.\n\nThis school keeps the product private to the account that created it. Market size, competitor share, and forecast revenue stay blank unless you bring a source and a date. A model suggestion is labeled as a suggestion. It is not research.",
        q("A price typed into the planner is:", ["A confirmed charge.", "A note you wrote. No provider returned it.", "Monthly recurring revenue.", "Proof of customers."], 1, "Entered amounts are not bills."),
      ),
      lesson(
        "honest-mvp",
        "An MVP you can actually run",
        20,
        "Prefer one checked path over ten pictures of apps.",
        "The factory stores source files you can export. One starter, AI Chat SaaS, also runs inside the academy: your message, a server-side provider call, and a usage row. The other templates are scaffolds. They are not labeled verified.\n\nExport does not include API keys. A download is not a deployment and not a custom domain.",
        q("A scaffold template is:", ["A deployed business.", "A planning file. It was not compiled here.", "A Stripe receipt.", "A verified production app."], 1, "Only the checked chat starter has an in-academy runner."),
      ),
    ],
    [
      q("Revenue on the analytics page is:", ["Estimated if the page looks empty.", "Blank until a provider confirms a charge. None is invented.", "The sum of prices you typed.", "Active users times a guess."], 1, "No charge, no revenue number."),
      q("A model suggestion about your idea is:", ["A market study.", "A suggestion. It is not a source.", "A customer interview.", "A forecast you can publish."], 1, "Label it."),
      q("Private by default means:", ["The project is on a public marketplace.", "Another student cannot read it by sending an id.", "The domain is registered.", "The plan is paid."], 1, "Ownership is checked on the server."),
    ],
  ),
  course(
    "saas-product",
    "Product Discovery",
    "Write the customer, the problem, and the MVP without fake statistics.",
    "Produce a requirement a builder can implement and a tester can reject.",
    "SaaS Business Foundations or equivalent.",
    "intermediate",
    40,
    "pro",
    "product-strategist",
    101,
    [
      lesson(
        "problem-statement",
        "Customer and problem",
        20,
        "Write who hurts and what they do today.",
        "A useful problem names a person and a repeated task. “Everyone needs AI” is not a customer. Competitor notes are your observations, not scraped market share. If you did not interview anyone, say so.\n\nUser stories take the form: as a role, I can do a task, so that an outcome. Acceptance criteria say how you will know the task worked, including the failure you will show in the UI.",
        q("A competitor percentage you did not source is:", ["Safe on a slide.", "Left out.", "Required for the certificate.", "Filled by the model."], 1, "Do not invent share."),
      ),
      lesson(
        "scope",
        "MVP scope",
        20,
        "Cut the product to one path you can test.",
        "The chat starter’s MVP is: sign in, own a project, send one message, see the reply or the real error, and see today’s quota. Payments, domains, and extra templates are outside that path until a provider is actually connected.\n\nA roadmap entry is a plan. It does not mark a feature shipped.",
        q("Shipped means:", ["The roadmap lists it.", "The path ran and the read-back matched.", "The button is on the page.", "The template key exists."], 1, "Rendering is not verification."),
      ),
    ],
    [
      q("Acceptance criteria belong:", ["Only in a pitch deck.", "Next to the story, including the failure state.", "In a secret.", "On a domain record."], 1, "Testers need a no as well as a yes."),
      q("Infrastructure estimates on the idea form are:", ["A cloud invoice.", "Your notes. They are not a measured bill.", "GPU hours.", "Revenue."], 1, "Say estimated."),
      q("An empty competitor field is:", ["A broken save.", "Honest when you have no source.", "Replaced with a default share.", "A failed exam."], 1, "Blank is allowed."),
    ],
  ),
  course(
    "saas-architecture",
    "Application Architecture",
    "Own the request path from the click to the row and back.",
    "State tenant checks, validation, and why browser-sent ids are not authority.",
    "Product Discovery or equivalent.",
    "advanced",
    45,
    "professional",
    "saas-builder",
    102,
    [
      lesson(
        "request-path",
        "The acceptance chain",
        20,
        "Trace one action through auth, service, and read-back.",
        "A factory action is done when the server reads the row back for the same owner. The chain is the click, the server function, the session, the project ownership check, the write, the read-back, and the screen. A button that only changes local state is not that chain.\n\nStudent SQL files are stored. They are not executed against the academy database. Arbitrary SQL from a project file would be an injection bug, not a feature.",
        q("A tenant id from the browser is:", ["The authority.", "A hint the server ignores unless the session owns it.", "Enough for billing.", "A domain."], 1, "The session picks the owner."),
      ),
      lesson(
        "files-and-tests",
        "Files, versions, and tests",
        25,
        "Keep source recoverable and secrets out of the export.",
        "Each save writes the file for that project. A version stores a snapshot you can restore. The export is the text of those files. Keys are not added.\n\nThe chat starter is source-checked because the required files exist and the entitlement function is the one covered by the academy test. That is not a production deploy, a hosted preview, or a green security audit.",
        q("Source-checked means:", ["The app is on a public URL.", "The required files exist and the entitlement rule is tested.", "Stripe confirmed a payment.", "DNS is verified."], 1, "Do not upgrade the label."),
      ),
    ],
    [
      q("Running student SQL inside the academy database is:", ["How migrations work here.", "Refused. The file is stored only.", "Required for the builder certificate.", "The same as read-back."], 1, "Read-back uses the fixed tables."),
      q("A viewer on a project can:", ["Change the plan price.", "Read, if invited. They cannot bill or deploy.", "See every student’s projects.", "Confirm a card charge."], 1, "Role is checked."),
      q("Restoring a version:", ["Deploys the app.", "Replaces the stored files for that owner.", "Charges the plan.", "Registers a domain."], 1, "It is source control, not hosting."),
    ],
  ),
  course(
    "saas-ai-product",
    "AI Product Integration",
    "Call a configured model from the server and record only what came back.",
    "Wire chat without substituting a fake reply.",
    "Application Architecture or equivalent.",
    "advanced",
    40,
    "professional",
    "ai-saas-engineer",
    103,
    [
      lesson(
        "server-side-model",
        "The model stays on the server",
        20,
        "Select a live xAI chat model and send only on purpose.",
        "The runner uses the same provider adapter as the rest of the academy. You pick a live xAI chat model. The key never goes to the browser. If the key is missing or the call fails, the screen shows that error. No second model fills in.\n\nCustom models from the model school are not selectable here. A simulation record is not an endpoint.",
        q("When the provider errors, the runner:", ["Writes a helpful substitute.", "Shows the error and stores the failed attempt.", "Marks the subscription paid.", "Switches to another vendor quietly."], 1, "No substitute."),
      ),
      lesson(
        "usage-ledger",
        "Usage is a ledger",
        20,
        "Count a successful call once.",
        "Each send carries an event key. A repeated key does not call the model again. Today’s quota counts successful calls in the UTC day. Token fields stay empty when the provider omits them. The sum is not a dollar charge.\n\nThe quota is an academy limit on this runner. It is not your customer’s invoice.",
        q("A repeated event key:", ["Doubles the token count.", "Does not call the model again.", "Creates revenue.", "Resets the quota."], 1, "Idempotency is the point."),
      ),
    ],
    [
      q("Token totals are:", ["Estimated if missing.", "Present only when the provider returned them.", "A Stripe line.", "Always zero."], 1, "Missing stays null."),
      q("OpenAI in this runner is:", ["Called with the academy xAI key.", "Not substituted. This runner calls xAI only.", "Free.", "The default scaffold."], 1, "Other providers stay on their own switches."),
      q("The system prompt may claim:", ["A market size.", "Only what you asked it to do, not a fake statistic.", "That the domain is live.", "That the card charged."], 1, "The coach prompt forbids invented numbers."),
    ],
  ),
  course(
    "saas-billing",
    "Payments and Entitlements",
    "Keep a plan, a checkout, and an entitlement in three different states.",
    "Refuse to activate a subscription from a browser success message.",
    "AI Product Integration or equivalent.",
    "professional",
    40,
    "professional",
    "billing-engineer",
    104,
    [
      lesson(
        "three-states",
        "Plan, checkout, entitlement",
        20,
        "Write the state you actually have.",
        "A plan row is a description: name, interval, the amount you typed, and a chat quota. Checkout for a student product stays not connected until that product has its own provider account. This academy’s Stripe switch, when configured, bills the academy plan. It does not bill your startup’s customers.\n\nA test seat is a label you stored. Its status is not charged. It is not a customer payment and it is not revenue.",
        q("A test seat counts as:", ["Monthly recurring revenue.", "A label with status not charged.", "A Stripe customer.", "Proof of product-market fit."], 1, "Read the status."),
      ),
      lesson(
        "webhooks",
        "Webhooks and cards",
        20,
        "Explain why the browser cannot confirm a charge.",
        "A real subscription changes when a signed webhook says so, and the handler must ignore a duplicate event. This factory does not receive a student-product webhook. Card numbers and CVV are not collected and not stored.\n\nEntitlement for the runner is the quota on the plan you selected, or the default academy cap. Reaching the cap stops the call. It does not open a checkout.",
        q("The factory stores card numbers:", ["In the plan row.", "Never.", "In the export.", "In the domain record."], 1, "No card form."),
      ),
    ],
    [
      q("not connected on checkout means:", ["Stripe took a payment.", "No provider account is attached to this product. Nothing was captured.", "The admin confirmed it.", "The seat is paid."], 1, "Say not connected."),
      q("The academy Stripe switch:", ["Bills every student product automatically.", "Is a different checkout, and only when its own keys exist.", "Marks test seats paid.", "Is the custom domain."], 1, "Do not conflate the two."),
      q("Duplicate webhook handling is:", ["Optional.", "Required before you would mark a charge. This build does not mark one.", "A client refresh.", "An export."], 1, "Idempotency again."),
    ],
  ),
  course(
    "saas-launch",
    "Launch and Operations",
    "Prepare a launch without claiming a host, a domain, or a revenue line you do not have.",
    "Write the checklist and read an empty analytics state correctly.",
    "Payments and Entitlements or equivalent.",
    "professional",
    35,
    "professional",
    "saas-operator",
    105,
    [
      lesson(
        "deploy-and-dns",
        "Deploy and DNS are provider facts",
        20,
        "Record not integrated and unverified when that is the truth.",
        "Choosing Vercel, Netlify, GitHub, or a container stores a deployment request. No credential is configured for student projects, so the status stays not integrated. There is no URL and no health check.\n\nA hostname you type is unverified. The academy does not call a registrar and does not check DNS. Ownership is not claimed. HTTPS is not claimed.",
        q("A domain you typed is:", ["Active and certified.", "Unverified. DNS was not checked.", "A paid add-on.", "Proof of trademark."], 1, "Typing is not ownership."),
      ),
      lesson(
        "empty-metrics",
        "Empty analytics are allowed",
        15,
        "Read users, usage, and revenue from rows only.",
        "Registered users for the product are not invented. The runner knows the owner and any invited member. Active use is a successful chat in the window. Cancellations, trials, and recurring revenue stay empty because no charge exists. Show the formula: revenue is confirmed charges in the period, and the current value is none.\n\nMarketing copy you write can be exported. It is not posted to a network from this page.",
        q("An empty revenue card means:", ["The formula failed and should show zero as income.", "No confirmed charge. Zero is not displayed as a fake total.", "You should estimate.", "The deploy succeeded."], 1, "None is not a zero you can advertise."),
      ),
    ],
    [
      q("not integrated means:", ["The host returned a URL.", "No build was sent.", "HTTPS is valid.", "The checklist is done."], 1, "Read it literally."),
      q("Publishing a landing page from the factory:", ["Posts it to social networks.", "Does not. You keep the copy until you use an integration you control.", "Registers the domain.", "Charges the seat."], 1, "No silent publish."),
      q("The operator credential is:", ["A business license.", "An academy certificate that can wait for review.", "Proof of revenue.", "A hosting account."], 1, "Say what the paper is."),
    ],
  ),
];

export const V15_CHALLENGES: { slug: string; title: string; summary: string; instructions: string; deliverable: string; rubric: string; tier: string; rules: AutoRules; sort: number }[] = [
  { slug: "saas-idea-validation", title: "Validate a SaaS idea", summary: "Describe a customer and a problem without fake research.", instructions: "Include the words customer, problem, and not research.", deliverable: "At least 240 characters.", rubric: "A suggestion is not a study.", tier: "pro", rules: { minChars: 240, mustInclude: ["customer", "problem", "not research"] }, sort: 50 },
  { slug: "saas-working-app", title: "A working AI web slice", summary: "Explain the runner versus the export.", instructions: "Include source, export, and not deployed.", deliverable: "At least 240 characters.", rubric: "The runner is not a public host.", tier: "professional", rules: { minChars: 240, mustInclude: ["source", "export", "not deployed"] }, sort: 51 },
  { slug: "saas-tenant-spec", title: "Multi-tenant boundaries", summary: "Say who is allowed to read a project.", instructions: "Include tenant, owner, and not trusted.", deliverable: "At least 240 characters.", rubric: "A browser-sent id is not authority.", tier: "professional", rules: { minChars: 240, mustInclude: ["tenant", "owner", "not trusted"] }, sort: 52 },
  { slug: "saas-provider-wire", title: "A real provider wire", summary: "Describe a failed call without a substitute.", instructions: "Include provider and not simulated.", deliverable: "At least 240 characters.", rubric: "No fake completion.", tier: "professional", rules: { minChars: 240, mustInclude: ["provider", "not simulated"] }, sort: 53 },
  { slug: "saas-billing-plan", title: "Subscription billing plan", summary: "Separate a typed price from a charge.", instructions: "Include not charged and entitlement.", deliverable: "At least 240 characters.", rubric: "Test seats are not revenue.", tier: "professional", rules: { minChars: 240, mustInclude: ["not charged", "entitlement"] }, sort: 54 },
  { slug: "saas-deploy-plan", title: "Deploy with a domain", summary: "Write the statuses you will actually see.", instructions: "Include not integrated and unverified.", deliverable: "At least 240 characters.", rubric: "No health check was claimed.", tier: "professional", rules: { minChars: 240, mustInclude: ["not integrated", "unverified"] }, sort: 55 },
  { slug: "saas-launch-review", title: "Launch review", summary: "Refuse an invented revenue line.", instructions: "Include revenue and not invented.", deliverable: "At least 240 characters.", rubric: "Empty analytics stay empty.", tier: "professional", rules: { minChars: 240, mustInclude: ["revenue", "not invented"] }, sort: 56 },
];
