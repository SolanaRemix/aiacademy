import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { COURSES } from "./curriculum.ts";
import { V14_CHALLENGES } from "./curriculum-v14.ts";
import { V15_CHALLENGES } from "./curriculum-v15.ts";
import { CHALLENGES } from "./catalog-extra.ts";
import {
  coachPrompt,
  integrationBoard,
  portfolioDecision,
  readiness,
  recommend,
  scoreAssessment,
  skillPassport,
  skillState,
  SKILLS,
  type EvidenceBag,
} from "./intelligence.ts";

const empty: EvidenceBag = {
  enrolled: [],
  completedCourses: [],
  passedExams: [],
  passedChallenges: [],
  submittedChallenges: [],
  issuedCerts: [],
  passedQuizzes: [],
};

describe("skill passport", () => {
  it("maps every skill onto a real course and does not treat completion as professional", () => {
    const slugs = new Set(COURSES.map((course) => course.slug));
    const challenges = new Set([
      ...CHALLENGES.map((item) => item.slug),
      ...V14_CHALLENGES.map((item) => item.slug),
      ...V15_CHALLENGES.map((item) => item.slug),
    ]);
    for (const skill of SKILLS) {
      assert.ok(skill.courses.every((slug) => slugs.has(slug)), skill.id);
      assert.ok(skill.challenges.every((slug) => challenges.has(slug)), skill.id);
    }
    const literacy = SKILLS[0];
    assert.ok(literacy);
    const learned = skillState(literacy, { ...empty, enrolled: ["ai-foundations"], completedCourses: ["ai-foundations"] });
    assert.equal(learned.level, 2);
    assert.equal(learned.levelLabel, "Foundation");
    assert.equal(learned.stages.verified, false);
    const quizzed = skillState(literacy, { ...empty, passedQuizzes: ["fundamentals"] });
    assert.equal(quizzed.level, 3);
    const certified = skillState(literacy, { ...empty, issuedCerts: ["foundations"] });
    assert.equal(certified.level, 5);
    assert.match(certified.next, /not a license/i);
  });

  it("recommends from records and skips a finished course", () => {
    const start = recommend(empty, "free", null);
    assert.equal(start.course?.slug, "ai-foundations");
    assert.match(start.course?.why ?? "", /No course is completed/);
    const done = recommend({ ...empty, enrolled: ["ai-foundations"], completedCourses: ["ai-foundations"], passedExams: ["ai-foundations"] }, "free", null);
    assert.notEqual(done.course?.slug, "ai-foundations");
    const mid = recommend({ ...empty, enrolled: ["ai-foundations"] }, "free", null);
    assert.equal(mid.course?.slug, "ai-foundations");
    assert.match(mid.course?.why ?? "", /enrolled/);
    const exam = recommend({ ...empty, enrolled: ["ai-foundations"], completedCourses: ["ai-foundations"] }, "free", null);
    assert.equal(exam.exam?.slug, "ai-foundations");
  });

  it("scores the check on the server and refuses a self-verified portfolio", () => {
    const paper = scoreAssessment("fundamentals", [1, 1, 2, 1]);
    assert.equal(paper.ok, true);
    if (paper.ok) assert.equal(paper.passed, true);
    const miss = scoreAssessment("fundamentals", [0, 0, 0, 0]);
    assert.equal(miss.ok && miss.passed, false);
    assert.equal(scoreAssessment("missing", [1]).ok, false);
    assert.equal(portfolioDecision({ requested: "verified", visibility: "private", confirmPublic: false, sourceVerified: false }).ok, false);
    const hidden = portfolioDecision({ requested: "completed", visibility: "public", confirmPublic: false, sourceVerified: false });
    assert.equal(hidden.ok, false);
    const shown = portfolioDecision({ requested: "verified", visibility: "private", confirmPublic: false, sourceVerified: true });
    assert.equal(shown.ok && shown.status, "verified");
    const road = readiness("saas-founder", empty);
    assert.equal(road.ok && road.percent, 0);
    assert.match(road.ok ? road.formula : "", /not a hiring decision/i);
    assert.equal(readiness("nope", empty).ok, false);
  });

  it("labels providers without pretending a key is a successful call", () => {
    assert.equal(integrationBoard({ xaiKey: false, stripeKey: false, stripePrice: false }).find((row) => row.id === "xai")?.status, "NOT_CONNECTED");
    const live = integrationBoard({ xaiKey: true, stripeKey: true, stripePrice: true }).find((row) => row.id === "xai");
    assert.equal(live?.status, "CONFIGURED");
    assert.match(live?.note ?? "", /not verified/i);
    assert.equal(integrationBoard({ xaiKey: true, stripeKey: false, stripePrice: false }).find((row) => row.id === "stripe-student")?.status, "NOT_CONNECTED");
    assert.equal(integrationBoard({ xaiKey: false, stripeKey: true, stripePrice: true }).find((row) => row.id === "stripe-academy")?.status, "CONFIGURED");
    assert.equal(integrationBoard({ xaiKey: false, stripeKey: false, stripePrice: false }).find((row) => row.id === "openrouter")?.status, "NOT_CONNECTED");
    assert.equal(integrationBoard({ xaiKey: false, stripeKey: false, stripePrice: false, openrouterKey: true }).find((row) => row.id === "openrouter")?.status, "CONFIGURED");
    assert.notEqual(integrationBoard({ xaiKey: true, stripeKey: true, stripePrice: true, openaiKey: true }).find((row) => row.id === "openai")?.status, "VERIFIED");
    assert.match(coachPrompt("challenge", "help", "none"), /answer keys/i);
    assert.match(coachPrompt("career", "help", "none"), /salary/i);
    assert.equal(skillPassport(empty).every((skill) => skill.level === 0), true);
  });
});
