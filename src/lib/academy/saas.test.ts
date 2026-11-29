import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CERTS } from "./rules.ts";
import { V15_CHALLENGES, V15_COURSES, V15_ROADMAP, V15_SCHOOLS } from "./curriculum-v15.ts";
import {
  deployDecision,
  entitlementAllows,
  filesFor,
  priceNote,
  safePath,
  sourceChecked,
  sumTokens,
  templateByKey,
  unsafeIntegrationUrl,
  validHostname,
} from "./saas.ts";

describe("saas factory rules", () => {
  it("checks the chat starter and leaves other templates as scaffolds", () => {
    const files = filesFor("ai-chat-saas", "Northstar");
    assert.equal(sourceChecked(files), true);
    assert.match(files.find((file) => file.path === "README.md")?.body ?? "", /not a deployment/i);
    assert.match(files.find((file) => file.path === "src/entitlements.ts")?.body ?? "", /Quota reached/);
    assert.equal(filesFor("ai-agent-saas", "Other").some((file) => file.path === "src/schema.sql"), false);
    assert.equal(templateByKey("ai-chat-saas")?.checked, true);
    assert.equal(templateByKey("blank")?.checked, false);
    assert.equal(safePath("../secret.env"), false);
    assert.equal(safePath("src/entitlements.ts"), true);
    assert.equal(safePath("README.md"), true);
    assert.equal(safePath("/etc/passwd"), false);
  });

  it("stops at the quota and does not invent tokens or prices", () => {
    assert.equal(entitlementAllows(5, 5).ok, false);
    assert.equal(entitlementAllows(4, 5).ok, true);
    assert.equal(sumTokens([{ prompt: null, completion: null }]).prompt, null);
    assert.equal(sumTokens([{ prompt: 3, completion: 4 }]).prompt, 3);
    assert.match(priceNote(1900), /No payment provider returned it/);
    assert.match(priceNote(null), /No amount was entered/);
  });

  it("refuses secrets, private-looking queries, and a fake deploy", () => {
    assert.match(unsafeIntegrationUrl("https://user:pass@example.com/x") ?? "", /Credentials/);
    assert.match(unsafeIntegrationUrl("https://example.com/?api_key=1") ?? "", /secret/);
    assert.equal(unsafeIntegrationUrl("https://example.com/health"), null);
    assert.equal(validHostname("app.example.com"), true);
    assert.equal(validHostname("not a host"), false);
    const deploy = deployDecision("vercel");
    assert.equal(deploy.status, "not_integrated");
    assert.equal(deployDecision("fly").ok, false);
  });
});

describe("saas curriculum", () => {
  it("publishes six courses and keeps the roadmap unpublished", () => {
    assert.equal(V15_SCHOOLS[0]?.code, "Q");
    assert.equal(V15_COURSES.length, 6);
    for (const course of V15_COURSES) {
      assert.equal(course.school, "saas-factory");
      assert.ok(course.lessons.length >= 2);
      assert.ok(course.exam.length >= 3);
      for (const question of [...course.exam, ...course.lessons.map((lesson) => lesson.check)]) {
        assert.ok(question.answer >= 0 && question.answer < question.choices.length);
      }
    }
    assert.equal(V15_CHALLENGES.length, 7);
    assert.ok(V15_ROADMAP.every((item) => item.status === "unpublished" && item.code.startsWith("Q-")));
    const slugs = new Set(V15_COURSES.map((course) => course.slug));
    assert.ok(V15_ROADMAP.every((item) => !slugs.has(item.code)));
  });

  it("adds six certificates that are not on the master list", () => {
    const keys = ["saas-founder", "product-strategist", "saas-builder", "ai-saas-engineer", "billing-engineer", "saas-operator"];
    for (const key of keys) assert.ok(CERTS.some((cert) => cert.key === key));
    assert.equal(CERTS.find((cert) => cert.key === "saas-builder")?.needsApproval, true);
    assert.equal(CERTS.find((cert) => cert.key === "billing-engineer")?.needsApproval, true);
    assert.equal(CERTS.find((cert) => cert.key === "saas-operator")?.needsApproval, true);
    const master = CERTS.find((cert) => cert.key === "master");
    assert.ok(master);
    for (const course of V15_COURSES) assert.equal(master.courses.includes(course.slug), false);
    const challenges = new Set(V15_CHALLENGES.map((item) => item.slug));
    for (const key of keys) {
      const cert = CERTS.find((item) => item.key === key);
      if (cert?.challenge) assert.equal(challenges.has(cert.challenge), true);
    }
  });
});
