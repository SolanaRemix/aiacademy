import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CERTS } from "./rules.ts";
import { V14_CHALLENGES, V14_COURSES, V14_ROADMAP, V14_SCHOOLS } from "./curriculum-v14.ts";
import {
  cardComplete,
  deployGate,
  estimateWeights,
  parseDataset,
  splitCounts,
  studyBase,
  trainingBackends,
  validateDataset,
  validateTraining,
} from "./models.ts";

const rows = [
  '{"instruction":"one","output":"alpha"}',
  '{"instruction":"two","output":"beta"}',
  '{"instruction":"three","output":"gamma"}',
].join("\n");

describe("dataset studio rules", () => {
  it("parses JSONL and CSV and rejects a secret", () => {
    const jsonl = parseDataset("jsonl", rows);
    assert.equal(jsonl.errors.length, 0);
    assert.equal(jsonl.records.length, 3);
    const csv = parseDataset("csv", "instruction,output\none,alpha\ntwo,beta\nthree,gamma\n");
    assert.equal(csv.errors.length, 0);
    assert.equal(csv.records.length, 3);
    const secret = validateDataset([{ instruction: "keep", output: "sk-live-secret" }], "owned");
    assert.equal(secret.ready, false);
    assert.ok(secret.schemaErrors.length > 0);
  });

  it("rejects duplicates and stays not ready under three rows", () => {
    const duped = validateDataset(
      [
        { instruction: "same", output: "row" },
        { instruction: "same", output: "row" },
        { instruction: "other", output: "row" },
      ],
      "owned",
    );
    assert.equal(duped.duplicates, 1);
    assert.equal(duped.ready, false);
    const small = validateDataset([{ text: "only" }, { text: "two" }], "mit");
    assert.equal(small.ready, false);
    const ready = validateDataset(parseDataset("jsonl", rows).records, "owned");
    assert.equal(ready.ready, true);
    assert.equal(ready.tokenNote.includes("not a model tokenizer"), true);
    assert.deepEqual(splitCounts(ready.valid), { train: 1, validation: 1, test: 1 });
  });
});

describe("training and hosting gates", () => {
  it("bounds the configuration and refuses unknown bases", () => {
    assert.equal(validateTraining({ method: "lora", learningRate: 0.0002, epochs: 1, batchSize: 1, loraRank: 8, maxSequence: 512 }).ok, true);
    assert.equal(validateTraining({ method: "lora", learningRate: 1, epochs: 9, batchSize: 1, loraRank: 32, maxSequence: 128 }).ok, false);
    assert.equal(studyBase("study:7b")?.billion, 7);
    assert.equal(studyBase("grok-4.5"), null);
  });

  it("estimates fp16 7B weights and leaves price null", () => {
    const estimate = estimateWeights(7, "fp16");
    assert.equal(estimate.ok, true);
    if (!estimate.ok) return;
    assert.equal(estimate.estimate.weightGib, 13.04);
    assert.equal(estimate.estimate.price, null);
    assert.equal(estimate.estimate.measured, false);
    assert.equal(estimateWeights(7, "fp32").ok, false);
  });

  it("refuses to deploy a simulation", () => {
    const gate = deployGate({ artifactKind: "simulation_record", evaluationStatus: "approved", securityStatus: "reviewed" });
    assert.equal(gate.ok, false);
    assert.equal(deployGate({ artifactKind: "live_artifact", evaluationStatus: "not_evaluated", securityStatus: "unreviewed" }).ok, false);
  });

  it("reports backends from the environment only", () => {
    const none = trainingBackends({});
    assert.equal(none.every((item) => item.configured === false), true);
    const named = trainingBackends({ HF_TOKEN: "present" });
    assert.equal(named.find((item) => item.id === "huggingface")?.configured, true);
  });

  it("requires a full model card", () => {
    const card = { intended: "x".repeat(12), outOfScope: "x".repeat(12), methodology: "x".repeat(12), results: "not evaluated", limitations: "x".repeat(12), safety: "x".repeat(12), deployment: "No endpoint. Not deployable." };
    assert.equal(cardComplete(card), true);
    assert.equal(cardComplete({ ...card, safety: "short" }), false);
  });
});

describe("custom model curriculum", () => {
  it("publishes six courses and keeps the roadmap unpublished", () => {
    assert.equal(V14_SCHOOLS[0]?.slug, "custom-models");
    assert.equal(V14_COURSES.length, 6);
    for (const course of V14_COURSES) {
      assert.equal(course.school, "custom-models");
      assert.ok(course.lessons.length >= 2);
      assert.ok(course.exam.length >= 3);
      for (const question of [...course.exam, ...course.lessons.map((lesson) => lesson.check)]) {
        assert.ok(question.answer >= 0 && question.answer < question.choices.length);
      }
    }
    assert.equal(V14_CHALLENGES.length, 7);
    assert.ok(V14_CHALLENGES.every((item) => item.rules.minChars >= 240));
    assert.ok(V14_ROADMAP.every((item) => item.status === "unpublished"));
    const published = new Set(V14_COURSES.map((course) => course.slug));
    assert.ok(V14_ROADMAP.every((item) => !published.has(item.code)));
  });

  it("adds six certificates without putting them on the master list", () => {
    const keys = ["custom-model-foundation", "dataset-engineer", "finetune-engineer", "eval-specialist", "deploy-engineer", "model-architect"];
    for (const key of keys) assert.ok(CERTS.some((cert) => cert.key === key));
    assert.equal(CERTS.find((cert) => cert.key === "finetune-engineer")?.needsApproval, true);
    assert.equal(CERTS.find((cert) => cert.key === "deploy-engineer")?.needsApproval, true);
    assert.equal(CERTS.find((cert) => cert.key === "model-architect")?.needsApproval, true);
    assert.equal(CERTS.find((cert) => cert.key === "model-architect")?.challenge, "cm-agent-application");
    const master = CERTS.find((cert) => cert.key === "master");
    assert.ok(master);
    assert.ok(master.courses.every((slug) => !slug.startsWith("cm-")));
  });
});
