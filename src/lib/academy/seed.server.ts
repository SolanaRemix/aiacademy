import { getSql, type Sql } from "@/lib/db";
import { CHALLENGES, MODELS, NOTES, PLANS, TEMPLATES } from "./catalog-extra";
import { COURSES, SCHOOLS } from "./curriculum";
import { ACHIEVEMENTS } from "./rules";

let pending: Promise<void> | null = null;

export function ensureSeeded(): Promise<void> {
  pending ??= seed().catch((error) => {
    pending = null;
    throw error;
  });
  return pending.then(async () => {
    const { ensureModels } = await import("./models.server");
    await ensureModels();
    const { ensureSaas } = await import("./saas.server");
    await ensureSaas();
    const { ensureIntelligence } = await import("./intelligence.server");
    await ensureIntelligence();
  });
}

async function seed(): Promise<void> {
  const sql = await getSql();
  // Inserts are idempotent. A later school or course is added without wiping existing rows.
  for (const plan of PLANS) {
    await sql`insert into plans (key, name, summary, price_label, sort_order) values (${plan.key}, ${plan.name}, ${plan.summary}, ${plan.price}, ${plan.sort}) on conflict (key) do nothing`;
  }
  for (const school of SCHOOLS) {
    await sql`insert into schools (slug, code, title, summary, sort_order) values (${school.slug}, ${school.code}, ${school.title}, ${school.summary}, ${school.sort}) on conflict (slug) do nothing`;
  }
  for (const achievement of ACHIEVEMENTS) {
    await sql`insert into achievements (key, title, summary, xp) values (${achievement.key}, ${achievement.title}, ${achievement.summary}, ${achievement.xp}) on conflict (key) do nothing`;
  }
  for (const note of NOTES) {
    await sql`insert into editorial_notes (title, body, published_on) select ${note.title}, ${note.body}, ${note.date} where not exists (select 1 from editorial_notes where title = ${note.title})`;
  }
  for (const model of MODELS) {
    await sql`insert into provider_models (provider, name, identifier, family, status, input_modalities, output_modalities, tool_calling, structured_output, api_available, context_note, pricing_note, doc_url, verification_status, last_verified, notes)
      values (${model.provider}, ${model.name}, ${model.identifier}, ${model.family}, ${model.status}, ${model.input}, ${model.output}, ${model.tools}, ${model.structured}, ${model.api}, ${model.context}, ${model.pricing}, ${model.doc}, ${model.statusNote}, ${"2026-11-28"}, ${model.notes})
      on conflict (provider, identifier) do nothing`;
  }
  for (const template of TEMPLATES) {
    await sql`insert into prompt_templates (visibility, category, name, purpose, skill_level, instructions, required_inputs, expected_output, example, compatible, author_name, reviewed_on)
      select 'public', ${template.category}, ${template.name}, ${template.purpose}, ${template.skill}, ${template.instructions}, ${template.inputs}, ${template.output}, ${template.example}, ${template.compatible}, ${template.author}, ${"2026-11-28"}
      where not exists (select 1 from prompt_templates where name = ${template.name} and owner_user_id is null)`;
  }
  for (const challenge of CHALLENGES) {
    await sql`insert into challenges (slug, title, summary, instructions, deliverable, rubric, tier, auto_rules, sort_order)
      values (${challenge.slug}, ${challenge.title}, ${challenge.summary}, ${challenge.instructions}, ${challenge.deliverable}, ${challenge.rubric}, ${challenge.tier}, ${JSON.stringify(challenge.rules)}, ${challenge.sort})
      on conflict (slug) do nothing`;
  }
  for (const course of COURSES) {
    await sql`insert into courses (slug, school_slug, title, summary, objectives, prerequisites, difficulty, minutes, tier, cert_key, pass_percent, published, version, sort_order)
      values (${course.slug}, ${course.school}, ${course.title}, ${course.summary}, ${course.objectives}, ${course.prerequisites}, ${course.difficulty}, ${course.minutes}, ${course.tier}, ${course.certKey}, ${course.passPercent}, true, '1.0.0', ${course.sort})
      on conflict (slug) do nothing`;
    let order = 1;
    for (const item of course.lessons) {
      await sql`insert into lessons (course_slug, slug, title, minutes, objectives, body, sort_order)
        values (${course.slug}, ${item.slug}, ${item.title}, ${item.minutes}, ${item.objectives}, ${item.body}, ${order})
        on conflict (course_slug, slug) do nothing`;
      await sql`insert into lesson_questions (lesson_id, prompt, choices, answer_index, explanation)
        select id, ${item.check.prompt}, ${JSON.stringify(item.check.choices)}, ${item.check.answer}, ${item.check.explanation}
        from lessons where course_slug = ${course.slug} and slug = ${item.slug}
        on conflict (lesson_id, prompt) do nothing`;
      order += 1;
    }
    await sql`insert into exams (course_slug, title, minutes, pass_percent, version)
      values (${course.slug}, ${course.examTitle}, ${course.examMinutes}, ${course.passPercent}, '1.0.0')
      on conflict (course_slug) do nothing`;
    let qOrder = 1;
    for (const question of course.exam) {
      await sql`insert into exam_questions (exam_id, prompt, choices, answer_index, explanation, difficulty, sort_order)
        select id, ${question.prompt}, ${JSON.stringify(question.choices)}, ${question.answer}, ${question.explanation}, 'core', ${qOrder}
        from exams where course_slug = ${course.slug}
        on conflict (exam_id, prompt) do nothing`;
      qOrder += 1;
    }
  }
  await audit(sql, null, "curriculum.seed", "schools", `${SCHOOLS.length} schools`);
}

export async function audit(sql: Sql, actor: string | null, action: string, target: string, detail: string) {
  await sql`insert into audit_logs (actor_user_id, action, target, detail) values (${actor}, ${action}, ${target}, ${detail})`;
}
