import { getSql, type Sql } from "@/lib/db";
import { canPerform } from "./rules";
import { audit } from "./seed.server";
import { closeExpiredExamAttempts } from "./ops.server";
import {
  careerTrack,
  coachPrompt,
  integrationBoard,
  portfolioDecision,
  publicPaper,
  readiness,
  recommend,
  scoreAssessment,
  skillPassport,
  ASSESSMENTS,
  type EvidenceBag,
} from "./intelligence";

let ready: Promise<void> | null = null;

export function ensureIntelligence(): Promise<void> {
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

function num(value: unknown): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

async function bagFor(sql: Sql, userId: string): Promise<EvidenceBag> {
  const enrolled = await sql<{ course_slug: string }>`select course_slug from enrollments where user_id = ${userId}`;
  const courses = await sql<{ slug: string; lessons: number; done: number }>`select c.slug,
      (select count(*)::int from lessons l where l.course_slug = c.slug) as lessons,
      (select count(*)::int from lessons l join lesson_progress p on p.lesson_id = l.id and p.user_id = ${userId} and p.status = 'completed' where l.course_slug = c.slug) as done
    from courses c where c.published = true`;
  const exams = await sql<{ slug: string }>`select c.slug from exam_attempts a
    join exams e on e.id = a.exam_id join courses c on c.slug = e.course_slug
    where a.user_id = ${userId} and a.passed = true`;
  const challenges = await sql<{ challenge_slug: string; status: string }>`select challenge_slug, status from challenge_submissions where user_id = ${userId}`;
  const certs = await sql<{ cert_key: string }>`select cert_key from certificates where user_id = ${userId} and status = 'issued'`;
  const quizzes = await sql<{ assessment_key: string }>`select distinct assessment_key from skill_quiz_attempts where user_id = ${userId} and passed = true`;
  return {
    enrolled: enrolled.map((row) => row.course_slug),
    completedCourses: courses.filter((row) => num(row.lessons) > 0 && num(row.done) >= num(row.lessons)).map((row) => row.slug),
    passedExams: [...new Set(exams.map((row) => row.slug))],
    passedChallenges: [...new Set(challenges.filter((row) => row.status === "auto_pass" || row.status === "approved").map((row) => row.challenge_slug))],
    submittedChallenges: [...new Set(challenges.map((row) => row.challenge_slug))],
    issuedCerts: certs.map((row) => row.cert_key),
    passedQuizzes: quizzes.map((row) => row.assessment_key),
  };
}

export async function passportDesk(userId: string) {
  await ensureIntelligence();
  const sql = await getSql();
  const profiles = await sql<{ display_name: string; headline: string; bio: string; plan_key: string; xp: number; streak_days: number }>`select display_name, headline, bio, plan_key, xp, streak_days from user_profiles where user_id = ${userId}`;
  const profile = profiles[0];
  if (!profile) return { ok: false as const, error: "Profile not found." };
  const social = await sql<{ username: string; avatar_url: string; profile_visibility: string }>`select username, avatar_url, profile_visibility from student_social_settings where user_id = ${userId}`;
  const bag = await bagFor(sql, userId);
  const career = await sql<{ objective: string; industry: string; role_key: string; experience: string; interests: string; work_type: string }>`select objective, industry, role_key, experience, interests, work_type from career_profiles where user_id = ${userId}`;
  const roleKey = career[0]?.role_key || null;
  const skills = skillPassport(bag);
  const next = recommend(bag, profile.plan_key, roleKey);
  const road = roleKey ? readiness(roleKey, bag) : { ok: false as const, error: "Choose a role. No score is shown until you do." };
  const portfolio = await sql<{ id: number; title: string; summary: string; category: string; status: string; visibility: string; source_kind: string; source_ref: string; license: string; updated_at: string }>`select id, title, summary, category, status, visibility, source_kind, source_ref, license, updated_at::text as updated_at from portfolio_entries where user_id = ${userId} order by updated_at desc`;
  const projects = await sql<{ id: number; name: string; template_key: string; status: string }>`select id, name, template_key, status from saas_projects where user_id = ${userId} order by id desc`;
  const certs = await sql<{ number: string; title: string; status: string; cert_key: string }>`select number, title, status, cert_key from certificates where user_id = ${userId} order by id desc`;
  const activity = await sql<{ title: string; activity: string; created_at: string }>`select title, activity, created_at::text as created_at from student_activity_events where user_id = ${userId} order by id desc limit 12`;
  const lesson = await sql<{ lesson_slug: string; lesson_title: string; course_slug: string; course_title: string }>`select l.slug as lesson_slug, l.title as lesson_title, c.slug as course_slug, c.title as course_title
    from enrollments e
    join courses c on c.slug = e.course_slug
    join lessons l on l.course_slug = c.slug
    left join lesson_progress p on p.lesson_id = l.id and p.user_id = ${userId} and p.status = 'completed'
    where e.user_id = ${userId} and p.lesson_id is null
    order by c.sort_order, l.sort_order
    limit 1`;
  const attempts = await sql<{ assessment_key: string; score: number; passed: boolean; created_at: string }>`select assessment_key, score, passed, created_at::text as created_at from skill_quiz_attempts where user_id = ${userId} order by id desc limit 8`;
  return {
    ok: true as const,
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
    checks: ASSESSMENTS.map((item) => ({ key: item.key, title: item.title, category: item.category })),
    tracks: ["ai-engineer", "agent-developer", "saas-founder", "model-engineer", "automation-engineer", "ai-creator"],
  };
}

export async function submitSkillCheck(userId: string, key: string, answers: number[]) {
  await ensureIntelligence();
  const scored = scoreAssessment(key, answers);
  if (!scored.ok) return scored;
  const sql = await getSql();
  const prior = await sql<{ score: number; passed: boolean; answers: string }>`select score, passed, answers from skill_quiz_attempts where user_id = ${userId} and assessment_key = ${key} order by id desc limit 1`;
  const encoded = JSON.stringify(answers);
  if (prior[0]?.answers === encoded) {
    return { ...scored, duplicate: true as const, note: "This attempt was already recorded." };
  }
  await sql`insert into skill_quiz_attempts (user_id, assessment_key, score, passed, answers) values (${userId}, ${key}, ${scored.score}, ${scored.passed}, ${encoded})`;
  await audit(sql, userId, "skill.check", key, scored.passed ? "passed" : "not_passed");
  return { ...scored, duplicate: false as const, note: scored.passed ? "Passed. The skill record now counts this check as assessed, not as professional." : "Not passed. No skill level was raised." };
}

export function paper(key: string) {
  return publicPaper(key);
}

export async function saveCareer(userId: string, input: { objective: string; industry: string; roleKey: string; experience: string; interests: string; workType: string }) {
  await ensureIntelligence();
  if (input.roleKey && !careerTrack(input.roleKey)) return { ok: false as const, error: "Unknown role." };
  const sql = await getSql();
  await sql`insert into career_profiles (user_id, objective, industry, role_key, experience, interests, work_type)
    values (${userId}, ${input.objective}, ${input.industry}, ${input.roleKey}, ${input.experience}, ${input.interests}, ${input.workType})
    on conflict (user_id) do update set objective = ${input.objective}, industry = ${input.industry}, role_key = ${input.roleKey}, experience = ${input.experience}, interests = ${input.interests}, work_type = ${input.workType}, updated_at = now()`;
  await audit(sql, userId, "career.save", input.roleKey || "none", "profile");
  return { ok: true as const };
}

export async function savePortfolio(userId: string, input: {
  id: number | null;
  title: string;
  summary: string;
  category: string;
  requested: string;
  visibility: string;
  confirmPublic: boolean;
  sourceKind: string;
  sourceRef: string;
  license: string;
}) {
  await ensureIntelligence();
  const sql = await getSql();
  const kind = input.sourceKind === "saas" || input.sourceKind === "challenge" ? input.sourceKind : "independent";
  let sourceVerified = false;
  if (kind === "challenge" && input.sourceRef) {
    const rows = await sql<{ id: number }>`select id from challenge_submissions where user_id = ${userId} and challenge_slug = ${input.sourceRef} and status in ('auto_pass', 'approved') limit 1`;
    sourceVerified = Boolean(rows[0]);
  }
  if (kind === "saas" && input.sourceRef) {
    const rows = await sql<{ id: number }>`select id from saas_projects where id = ${Number(input.sourceRef)} and user_id = ${userId}`;
    if (!rows[0]) return { ok: false as const, error: "That factory project is not yours." };
  }
  const decision = portfolioDecision({
    requested: input.requested,
    visibility: input.visibility,
    confirmPublic: input.confirmPublic,
    sourceVerified,
  });
  if (!decision.ok) return decision;
  const count = await sql<{ n: number }>`select count(*)::int as n from portfolio_entries where user_id = ${userId}`;
  if (!input.id && num(count[0]?.n) >= 20) return { ok: false as const, error: "Portfolio limit is 20 entries." };
  if (input.id) {
    const owned = await sql<{ id: number }>`update portfolio_entries set title = ${input.title}, summary = ${input.summary}, category = ${input.category}, status = ${decision.status}, visibility = ${decision.visibility}, license = ${input.license}, updated_at = now() where id = ${input.id} and user_id = ${userId} returning id`;
    if (!owned[0]) return { ok: false as const, error: "That entry is not on your portfolio." };
    await audit(sql, userId, "portfolio.update", String(input.id), decision.status);
    return { ok: true as const, id: input.id, status: decision.status, visibility: decision.visibility };
  }
  const inserted = await sql<{ id: number }>`insert into portfolio_entries (user_id, title, summary, category, status, visibility, source_kind, source_ref, license)
    values (${userId}, ${input.title}, ${input.summary}, ${input.category}, ${decision.status}, ${decision.visibility}, ${kind}, ${input.sourceRef}, ${input.license}) returning id`;
  await audit(sql, userId, "portfolio.create", String(inserted[0]?.id ?? ""), decision.visibility);
  return { ok: true as const, id: inserted[0]?.id ?? 0, status: decision.status, visibility: decision.visibility };
}

export async function publicPortfolio(username: string) {
  await ensureIntelligence();
  const sql = await getSql();
  return sql<{ title: string; summary: string; category: string; status: string; license: string }>`select e.title, e.summary, e.category, e.status, e.license
    from portfolio_entries e
    join student_social_settings s on s.user_id = e.user_id
    where s.username = ${username} and s.profile_visibility = 'public' and e.visibility = 'public'
    order by e.updated_at desc`;
}

export async function askCoach(userId: string, input: { mode: string; question: string }) {
  await ensureIntelligence();
  const sql = await getSql();
  await closeExpiredExamAttempts(sql, userId);
  const active = await sql`select id from exam_attempts where user_id = ${userId} and status = 'in_progress' limit 1`;
  if (active[0]) return { ok: false as const, error: "The tutor is paused while an examination is in progress." };
  const bag = await bagFor(sql, userId);
  const career = await sql<{ role_key: string; objective: string }>`select role_key, objective from career_profiles where user_id = ${userId}`;
  const skills = skillPassport(bag).filter((skill) => skill.level > 0).slice(0, 6);
  const context = [
    career[0]?.role_key ? `Role interest: ${career[0].role_key}. Objective: ${career[0].objective}` : "No career role saved.",
    skills.length ? skills.map((skill) => `${skill.name}: ${skill.levelLabel}`).join("; ") : "No skill evidence yet.",
    "Payments, deploys, and revenue are not confirmed unless a status on the record says so.",
  ].join("\n");
  const prompt = coachPrompt(input.mode, input.question, context);
  const result = await coachCall(userId, prompt);
  if (result.ok) {
    await sql`insert into tutor_sessions (user_id, course_slug, lesson_slug, question, answer, grounding) values (${userId}, 'coach', ${input.mode}, ${input.question}, ${result.text}, ${"Skill levels and career role from the student record. Not a second source of truth."})`;
  }
  return result;
}

async function coachCall(userId: string, prompt: string) {
  const sql = await getSql();
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) {
    await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'tutor', false, 'not_configured')`;
    return { ok: false as const, error: "The xAI tutor is not configured. Your records are still here." };
  }
  const dayCount = await sql<{ n: number }>`select count(*)::int as n from ai_usage_logs where user_id = ${userId} and purpose = 'tutor' and created_at > now() - interval '1 day'`;
  if (num(dayCount[0]?.n) >= 20) return { ok: false as const, error: "Daily tutor limit reached." };
  try {
    const response = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(25000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: "grok-4.5", max_tokens: 450, messages: [{ role: "user", content: prompt }] }),
    });
    if (!response.ok) {
      await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'tutor', false, ${"http_" + response.status})`;
      return { ok: false as const, error: `xAI returned HTTP ${response.status}. No substitute answer was generated.` };
    }
    const body = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    const text = body.choices?.[0]?.message?.content ?? "";
    if (!text) return { ok: false as const, error: "xAI returned an empty reply." };
    await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'tutor', true, null)`;
    return { ok: true as const, text, model: "grok-4.5" };
  } catch {
    await sql`insert into ai_usage_logs (user_id, provider, model, purpose, ok, error) values (${userId}, 'xai', 'grok-4.5', 'tutor', false, 'timeout_or_network')`;
    return { ok: false as const, error: "The xAI request timed out or could not connect." };
  }
}

export function integrations() {
  return integrationBoard({
    xaiKey: Boolean(process.env.XAI_API_KEY),
    stripeKey: Boolean(process.env.STRIPE_SECRET_KEY),
    stripePrice: Boolean(process.env.STRIPE_PRICE_PRO || process.env.STRIPE_PRICE_PROFESSIONAL || process.env.STRIPE_PRICE_ENTERPRISE),
    openaiKey: Boolean(process.env.OPENAI_API_KEY),
    googleKey: Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY),
    anthropicKey: Boolean(process.env.ANTHROPIC_API_KEY),
    deepseekKey: Boolean(process.env.DEEPSEEK_API_KEY),
    mistralKey: Boolean(process.env.MISTRAL_API_KEY),
    openrouterKey: Boolean(process.env.OPENROUTER_API_KEY),
  });
}

export async function passportOps(userId: string) {
  await ensureIntelligence();
  const sql = await getSql();
  const role = await sql<{ role: string }>`select role from user_profiles where user_id = ${userId}`;
  if (!canPerform(role[0]?.role ?? "", "review")) throw new Error("You do not have permission for that action.");
  const checks = await sql<{ n: number }>`select count(*)::int as n from skill_quiz_attempts`;
  const careers = await sql<{ n: number }>`select count(*)::int as n from career_profiles`;
  const entries = await sql<{ n: number }>`select count(*)::int as n from portfolio_entries`;
  const listed = await sql<{ n: number }>`select count(*)::int as n from portfolio_entries where visibility = 'public'`;
  return {
    skillChecks: num(checks[0]?.n),
    careerProfiles: num(careers[0]?.n),
    portfolioEntries: num(entries[0]?.n),
    publicEntries: num(listed[0]?.n),
    revenue: null as null,
    note: "Counts are rows. Revenue is null. No provider cost is computed.",
  };
}
