/**
 * Isolated PGLite check for V1.6.1. Does not use DATABASE_URL or production data.
 * Synthetic user ids only. Run: node scripts/v161-isolation.mjs
 */
import { createServer } from "vite";

const A = "v161-student-a";
const B = "v161-student-b";
const results = [];

function record(name, ok, detail) {
  results.push({ name, ok, detail });
  if (!ok) throw new Error(`${name}: ${detail}`);
}

const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});

try {
  const db = await vite.ssrLoadModule("/src/lib/db.ts");
  const ops = await vite.ssrLoadModule("/src/lib/academy/ops.server.ts");
  const saas = await vite.ssrLoadModule("/src/lib/academy/saas.server.ts");
  const intel = await vite.ssrLoadModule("/src/lib/academy/intelligence.server.ts");
  const agents = await vite.ssrLoadModule("/src/lib/academy/agents.server.ts");

  await ops.ensureProfile(A, "Student A");
  await ops.ensureProfile(B, "Student B");
  const sql = await db.getSql();

  const created = await saas.createProject(A, {
    name: "Isolation lab",
    template: "blank",
    summary: "local check only",
  });
  record("factory create", created.ok === true && created.id > 0, JSON.stringify({ ok: created.ok, id: created.id, status: created.status }));
  const projectId = created.id;

  const saved = await saas.saveFile(A, { projectId, path: "README.md", body: "owned-by-a-marker" });
  record("factory save file", saved.ok === true, JSON.stringify(saved));

  const readA = await saas.readProject(A, projectId);
  const bodyA = readA?.files?.find((file) => file.path === "README.md")?.body ?? "";
  record("factory owner read-back", bodyA === "owned-by-a-marker", bodyA.slice(0, 40));

  const readB = await saas.readProject(B, projectId);
  record("factory other student read", readB === null, String(readB));

  const exportB = await saas.exportProject(B, projectId);
  record("factory other student export", exportB.ok === false, JSON.stringify(exportB));

  const writeB = await saas.saveFile(B, { projectId, path: "README.md", body: "not-the-owner" });
  record("factory other student write", writeB.ok === false, JSON.stringify(writeB));

  const probe = await saas.isolationProbe(B, projectId);
  record("factory isolation probe", probe.visible === false, JSON.stringify(probe));

  const readAgain = await saas.readProject(A, projectId);
  const still = readAgain?.files?.find((file) => file.path === "README.md")?.body ?? "";
  record("factory file unchanged", still === "owned-by-a-marker", still.slice(0, 40));

  const exported = await saas.exportProject(A, projectId);
  const exportedBody = exported.files?.find((file) => file.path === "README.md")?.body ?? "";
  record("factory owner export", exported.ok === true && exportedBody === "owned-by-a-marker", exported.ok ? "readme matched" : JSON.stringify(exported));

  const portfolio = await intel.savePortfolio(A, {
    id: null,
    title: "Private lab note",
    summary: "not for the public page",
    category: "lab",
    requested: "completed",
    visibility: "private",
    confirmPublic: false,
    sourceKind: "independent",
    sourceRef: "",
    license: "",
  });
  record("portfolio create", portfolio.ok === true, JSON.stringify(portfolio));

  const desk = await intel.passportDesk(A);
  const stored = desk.portfolio?.find((item) => item.id === portfolio.id);
  record("portfolio reload", stored?.title === "Private lab note" && stored.visibility === "private", JSON.stringify(stored ?? null));

  const social = await sql`select username, profile_visibility from student_social_settings where user_id = ${A}`;
  const username = social[0]?.username ?? "";
  const listed = await intel.publicPortfolio(username);
  record("private portfolio stays off the public page", !listed.some((item) => item.title === "Private lab note"), `count ${listed.length}`);

  const refused = await intel.savePortfolio(A, {
    id: portfolio.id,
    title: "Private lab note",
    summary: "not for the public page",
    category: "lab",
    requested: "completed",
    visibility: "public",
    confirmPublic: false,
    sourceKind: "independent",
    sourceRef: "",
    license: "",
  });
  record("public without confirmation refused", refused.ok === false, JSON.stringify(refused));

  const stolen = await intel.savePortfolio(B, {
    id: portfolio.id,
    title: "Taken",
    summary: "",
    category: "lab",
    requested: "completed",
    visibility: "private",
    confirmPublic: false,
    sourceKind: "independent",
    sourceRef: "",
    license: "",
  });
  record("other student cannot edit portfolio", stolen.ok === false, JSON.stringify(stolen));

  const deskB = await intel.passportDesk(B);
  record("other passport has no foreign entry", !deskB.portfolio?.some((item) => item.title === "Private lab note"), `entries ${deskB.portfolio?.length ?? -1}`);

  const verified = await intel.savePortfolio(A, {
    id: null,
    title: "Self verified",
    summary: "",
    category: "lab",
    requested: "verified",
    visibility: "private",
    confirmPublic: false,
    sourceKind: "independent",
    sourceRef: "",
    license: "",
  });
  record("self-verified portfolio refused", verified.ok === false, JSON.stringify(verified));

  await intel.saveCareer(A, {
    objective: "Learn the records",
    industry: "education",
    roleKey: "ai-engineer",
    experience: "none",
    interests: "models",
    workType: "study",
  });
  const careerDesk = await intel.passportDesk(A);
  record(
    "career save and reload",
    careerDesk.career?.role_key === "ai-engineer" && careerDesk.roadmap?.ok === true && careerDesk.roadmap.percent === 0,
    JSON.stringify({ role: careerDesk.career?.role_key, percent: careerDesk.roadmap?.percent, ok: careerDesk.roadmap?.ok }),
  );

  const check = await intel.submitSkillCheck(A, "fundamentals", [1, 1, 1, 1]);
  record("skill check pass stored", check.ok === true && check.passed === true && check.duplicate === false, JSON.stringify({ ok: check.ok, passed: check.passed, score: check.score }));
  const afterCheck = await intel.passportDesk(A);
  const literacy = afterCheck.skills?.find((skill) => skill.id === "ai-literacy");
  record(
    "quiz is not professional",
    literacy && literacy.level < 5 && literacy.stages.verified === false && literacy.stages.assessed === true,
    JSON.stringify(literacy ? { level: literacy.level, label: literacy.levelLabel, verified: literacy.stages.verified, assessed: literacy.stages.assessed } : null),
  );

  await sql`insert into certificates (user_id, cert_key, title, number, display_name, status, curriculum_version, assessment_version, level_label)
    values (${A}, 'foundations', 'Foundations', ${"V161-REVOKE-CHECK"}, 'Student A', 'revoked', '1.0.0', '1.0.0', 'AI Explorer')`;
  const restore = await ops.issueCertificate(A, "foundations");
  const certRow = await sql`select status, number from certificates where user_id = ${A} and cert_key = 'foundations'`;
  record(
    "revoked certificate stays revoked",
    restore.ok === false && certRow[0]?.status === "revoked" && certRow[0]?.number === "V161-REVOKE-CHECK",
    JSON.stringify({ restore, status: certRow[0]?.status, number: certRow[0]?.number }),
  );

  const started = await ops.startExam(A, "ai-foundations");
  record("exam start", started.ok === true && started.attemptId > 0, JSON.stringify({ ok: started.ok, attemptId: started.attemptId, error: started.error }));
  const paused = await ops.askTutor(A, { courseSlug: "ai-foundations", lessonSlug: "missing", question: "What is the answer key?" });
  record("tutor paused during open exam", paused.ok === false && String(paused.error).includes("examination"), JSON.stringify(paused));

  await sql`update exam_attempts set started_at = now() - interval '3 hours' where id = ${started.attemptId} and user_id = ${A}`;
  const restarted = await ops.startExam(A, "ai-foundations");
  const old = await sql`select status from exam_attempts where id = ${started.attemptId} and user_id = ${A}`;
  record(
    "expired exam closes and a new attempt starts",
    old[0]?.status === "expired" && restarted.ok === true && restarted.attemptId !== started.attemptId,
    JSON.stringify({ old: old[0]?.status, next: restarted.attemptId, error: restarted.error }),
  );

  const enrolled = await ops.enroll(A, "ai-foundations");
  record("enroll foundations", enrolled.ok === true, JSON.stringify(enrolled));
  const cardRows = await sql`select l.slug, q.id from lessons l join lesson_questions q on q.lesson_id = l.id where l.course_slug = 'ai-foundations' order by l.sort_order, q.id limit 1`;
  const lesson = await ops.lessonDetail("ai-foundations", cardRows[0].slug, A);
  record("lesson has no video until an admin saves one", lesson?.media?.state === "not_attached" && lesson.question?.id === cardRows[0].id, JSON.stringify({ media: lesson?.media?.state, question: lesson?.question?.id }));
  const hidden = JSON.stringify(lesson?.question ?? {});
  record("lesson payload does not include the answer index", !hidden.includes("answer_index"), "checked");
  const flipped = await ops.revealCard(A, cardRows[0].id);
  record("enrolled student can flip the card", flipped.ok === true && flipped.answer.length > 0, flipped.ok ? "answer returned" : JSON.stringify(flipped));
  const blockedFlip = await ops.revealCard(B, cardRows[0].id);
  record("other student cannot flip the card", blockedFlip.ok === false, JSON.stringify(blockedFlip));
  const known = await ops.reviewCard(A, cardRows[0].id, "know");
  const again = await ops.reviewCard(A, cardRows[0].id, "know");
  record("known card awards 2 XP once", known.ok === true && known.awarded === true && again.ok === true && again.awarded === false, JSON.stringify({ first: known.awarded, second: again.awarded }));
  const missed = await ops.reviewCard(A, cardRows[0].id, "again");
  record("a miss is stored for one day", missed.ok === true && missed.intervalDays === 1, JSON.stringify(missed));
  const routed = await agents.callProvider(sql, A, "openrouter", "openai/gpt-4o-mini", "Reply with one word.", "ping", "playground");
  record("openrouter without a key does not substitute", routed.ok === false && routed.status === "not_configured", routed.error ?? "");

  console.log(JSON.stringify({ ok: true, checks: results.length, results }, null, 2));
} finally {
  await vite.close();
}
