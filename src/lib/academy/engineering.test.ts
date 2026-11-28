import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CERTS } from "./rules.ts";
import { V12_COURSES, V12_ROADMAP, V12_SCHOOLS } from "./curriculum-v12.ts";
import { chunkText, rankChunks, workflowPlan } from "./engineering.ts";

describe("agents school curriculum", () => {
  it("publishes one school and six complete courses, not empty catalog codes", () => {
    assert.equal(V12_SCHOOLS.length, 1);
    assert.equal(V12_SCHOOLS[0]?.slug, "agents-engineering");
    assert.equal(V12_COURSES.length, 6);
    for (const course of V12_COURSES) {
      assert.equal(course.school, "agents-engineering");
      assert.ok(course.lessons.length >= 2);
      assert.ok(course.exam.length >= 3);
      assert.ok(course.summary.length > 40);
      assert.ok(course.lessons.every((lesson) => lesson.body.length > 80 && lesson.check.choices.length === 4));
    }
    assert.ok(V12_ROADMAP.length > 20);
    assert.ok(V12_ROADMAP.every((item) => item.status === "unpublished"));
    const published = new Set(V12_COURSES.map((course) => course.slug));
    assert.ok(V12_ROADMAP.every((item) => !published.has(item.code)));
  });

  it("keeps new certificates off the master course list", () => {
    const master = CERTS.find((cert) => cert.key === "master");
    assert.ok(master);
    for (const slug of ["agent-development", "multi-agent-systems", "model-provider-engineering", "rag-and-models", "production-ai-business"]) {
      assert.equal(master.courses.includes(slug), false);
    }
    assert.ok(CERTS.some((cert) => cert.key === "production-architect" && cert.needsApproval));
  });
});

describe("knowledge chunking", () => {
  it("returns nothing for blank text and splits on a paragraph", () => {
    assert.deepEqual(chunkText("  "), []);
    const chunks = chunkText(`${"a".repeat(500)}\n\n${"b".repeat(500)}`, 700);
    assert.ok(chunks.length >= 2);
    assert.ok(chunks.every((chunk) => chunk.length <= 700));
  });

  it("caps the number of chunks", () => {
    const chunks = chunkText("word ".repeat(20000), 100);
    assert.equal(chunks.length, 40);
  });

  it("ranks overlapping words and returns nothing when the query misses", () => {
    const ranked = rankChunks("refund policy", [
      { id: 2, body: "The refund policy allows 30 days." },
      { id: 1, body: "Shipping takes a week." },
    ]);
    assert.equal(ranked[0]?.id, 2);
    assert.equal(rankChunks("zzzz", [{ id: 1, body: "refund policy" }]).length, 0);
    assert.equal(rankChunks("Where is the xylophone stored?", [{ id: 1, body: "The refund policy allows 30 days." }]).length, 0);
  });
});

describe("workflow plan", () => {
  it("pauses on an unapproved node and cancels when stopped", () => {
    const paused = workflowPlan(
      [
        { id: "a", kind: "agent" },
        { id: "b", kind: "approval", approved: false },
        { id: "c", kind: "agent" },
      ],
      false,
    );
    assert.equal(paused.status, "paused");
    assert.equal(paused.steps[1]?.action, "pause");
    assert.equal(paused.steps[2]?.action, "skip");
    const stopped = workflowPlan([{ id: "a", kind: "agent" }], true);
    assert.equal(stopped.status, "cancelled");
    assert.equal(stopped.steps[0]?.action, "skip");
  });

  it("budgets model steps at four and rejects an empty graph", () => {
    const nodes = [1, 2, 3, 4, 5].map((id) => ({ id: String(id), kind: "agent" as const }));
    const plan = workflowPlan(nodes, false);
    assert.equal(plan.steps.filter((step) => step.action === "run").length, 4);
    assert.equal(plan.steps[4]?.action, "skip");
    assert.equal(workflowPlan([], false).status, "invalid");
  });
});
