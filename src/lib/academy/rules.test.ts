import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CERTS,
  checkSubmission,
  eligibilityGaps,
  gradeAnswers,
  levelForXp,
  nextStreak,
  passedScore,
  planAllows,
  certificateNumber,
  canPerform,
  recommendPath,
  promptStructure,
  dailyPick,
  periodBounds,
  orderRanks,
  usernameOk,
  completionAward,
  ledgerKey,
  comparisonVerdict,
  examWindowClosed,
  certificateStudentAction,
} from "./rules.ts";

describe("academy rules", () => {
  it("grades and applies thresholds", () => {
    const graded = gradeAnswers([0, 2, 1], [0, 1, 1]);
    assert.equal(graded.correct, 2);
    assert.equal(graded.percent, 67);
    assert.equal(passedScore(70, 70), true);
    assert.equal(passedScore(69, 70), false);
  });

  it("gates plans without treating hidden UI as security", () => {
    assert.equal(planAllows("free", "free"), true);
    assert.equal(planAllows("free", "pro"), false);
    assert.equal(planAllows("enterprise", "professional"), true);
    assert.equal(planAllows("unknown", "free"), false);
  });

  it("advances levels only from xp thresholds", () => {
    assert.equal(levelForXp(0).key, "explorer");
    assert.equal(levelForXp(150).title, "AI Practitioner");
    assert.equal(levelForXp(5000).nextAt, null);
  });

  it("resets streaks when a UTC day is skipped", () => {
    assert.equal(nextStreak(null, 0, "2026-11-28"), 1);
    assert.equal(nextStreak("2026-11-28", 3, "2026-11-28"), 3);
    assert.equal(nextStreak("2026-11-27", 3, "2026-11-28"), 4);
    assert.equal(nextStreak("2026-11-20", 3, "2026-11-28"), 1);
  });

  it("requires real work before a certificate", () => {
    const spec = CERTS.find((item) => item.key === "foundations");
    assert.ok(spec);
    const gaps = eligibilityGaps(spec, {
      plan: "free",
      completedCourses: [],
      passedExamCourses: [],
      passedChallenges: [],
    });
    assert.ok(gaps.length >= 3);
    const ready = eligibilityGaps(spec, {
      plan: "free",
      completedCourses: ["ai-foundations"],
      passedExamCourses: ["ai-foundations"],
      passedChallenges: ["limits-brief"],
    });
    assert.deepEqual(ready, []);
  });

  it("rejects thin practical submissions", () => {
    const result = checkSubmission("too short", { minChars: 20, mustInclude: ["hallucination"] });
    assert.equal(result.ok, false);
    const ok = checkSubmission("A hallucination is not a source of truth for this brief.", {
      minChars: 20,
      mustInclude: ["hallucination"],
    });
    assert.equal(ok.ok, true);
  });

  it("keeps superadmin powers server-checkable and student powers empty", () => {
    assert.equal(canPerform("student", "admin"), false);
    assert.equal(canPerform("admin", "super"), false);
    assert.equal(canPerform("superadmin", "super"), true);
    assert.equal(certificateNumber(2026, "ab-12"), "GAA-2026-AB12XXXX");
  });

  it("recommends a real course from assessment answers", () => {
    assert.equal(recommendPath({ usedChat: false, knowsLimits: false, calledApi: false, wantsBusiness: false }).course, "ai-foundations");
    assert.equal(recommendPath({ usedChat: true, knowsLimits: true, calledApi: false, wantsBusiness: false }).course, "prompt-engineering");
    assert.equal(recommendPath({ usedChat: true, knowsLimits: true, calledApi: true, wantsBusiness: true }).course, "ai-software-engineering");
    assert.equal(recommendPath({ usedChat: true, knowsLimits: true, calledApi: false, wantsBusiness: true }).course, "ai-business");
  });

  it("scores prompt structure without pretending it is model quality", () => {
    const thin = promptStructure("hello");
    assert.equal(thin.points, 0);
    const full = promptStructure("Role: reviewer. Output: a memo. If the notes are silent, write unknown. This prompt is long enough to count.");
    assert.equal(full.points, 4);
    assert.equal(dailyPick("2026-11-28", 8), dailyPick("2026-11-28", 8));
    assert.ok(dailyPick("2026-11-28", 8) < 8);
  });

  it("bounds UTC periods and ranks ties by id", () => {
    const saturday = new Date("2026-11-28T15:00:00.000Z");
    const day = periodBounds("day", saturday);
    assert.equal(day.start, "2026-11-28T00:00:00.000Z");
    assert.equal(day.end, "2026-11-29T00:00:00.000Z");
    const week = periodBounds("week", saturday);
    assert.equal(week.start, "2026-11-23T00:00:00.000Z");
    assert.equal(week.end, "2026-11-30T00:00:00.000Z");
    const sunday = periodBounds("week", new Date("2026-11-29T23:00:00.000Z"));
    assert.equal(sunday.start, "2026-11-23T00:00:00.000Z");
    const month = periodBounds("month", saturday);
    assert.equal(month.start, "2026-11-01T00:00:00.000Z");
    assert.equal(month.end, "2026-12-01T00:00:00.000Z");
    assert.equal(periodBounds("all", saturday).start, null);
    const ranked = orderRanks([
      { xp: 10, id: "b" },
      { xp: 10, id: "a" },
      { xp: 5, id: "c" },
    ]);
    assert.deepEqual(ranked.map((row) => row.id), ["a", "b", "c"]);
    assert.deepEqual(ranked.map((row) => row.rank), [1, 2, 3]);
  });

  it("checks usernames and refuses a double lesson award", () => {
    assert.equal(usernameOk("ab"), false);
    assert.equal(usernameOk("ada_1"), true);
    assert.equal(usernameOk("Ada"), false);
    assert.equal(completionAward(true), "knowledge_check");
    assert.equal(completionAward(false), "lesson");
    assert.equal(ledgerKey("check", "user", "9"), "check:user:9");
  });

  it("refuses to call a comparison successful without two live models", () => {
    const none = comparisonVerdict([{ mode: "simulated", ok: true, provider: "academy", model: "simulated" }]);
    assert.equal(none.multiModel, false);
    const one = comparisonVerdict([{ mode: "live", ok: true, provider: "xai", model: "grok-4.5" }]);
    assert.equal(one.multiModel, false);
    assert.equal(one.liveSuccesses, 1);
    const same = comparisonVerdict([
      { mode: "live", ok: true, provider: "xai", model: "grok-4.5" },
      { mode: "live", ok: true, provider: "xai", model: "grok-4.5" },
    ]);
    assert.equal(same.multiModel, false);
    const two = comparisonVerdict([
      { mode: "live", ok: true, provider: "xai", model: "grok-4.5" },
      { mode: "live", ok: true, provider: "openai", model: "example" },
    ]);
    assert.equal(two.multiModel, true);
  });

  it("closes an exam only after the timed window and the grace", () => {
    const start = "2026-11-28T12:00:00.000Z";
    const opened = Date.parse(start);
    assert.equal(examWindowClosed(start, 30, opened + 30 * 60_000), false);
    assert.equal(examWindowClosed(start, 30, opened + 30 * 60_000 + 30_000), false);
    assert.equal(examWindowClosed(start, 30, opened + 30 * 60_000 + 30_001), true);
    assert.equal(examWindowClosed("not-a-date", 30, opened), false);
    assert.equal(examWindowClosed(start, 0, opened + 999_999), false);
  });

  it("refuses a student request that would restore a revoked certificate", () => {
    assert.equal(certificateStudentAction(null), "create");
    assert.equal(certificateStudentAction("issued"), "keep");
    assert.equal(certificateStudentAction("pending_review"), "keep");
    assert.equal(certificateStudentAction("revoked"), "blocked");
    assert.equal(certificateStudentAction("rejected"), "blocked");
  });
});
