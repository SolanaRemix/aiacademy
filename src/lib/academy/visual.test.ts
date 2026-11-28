import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { TEMPLATES, advance, conditionGraph, personalGraph, portsFor, researchTeamGraph, reviewGraph, stepNode, type Graph, type VNode } from "./visual.ts";

function node(id: string, kind: string, title = kind, config: Record<string, string> = {}): VNode {
  return { id, kind, title, x: 0, y: 0, config };
}

describe("visual graph review", () => {
  it("does not block the personal graph or the official templates", () => {
    assert.equal(reviewGraph(personalGraph()).blocked, false);
    assert.equal(TEMPLATES.length, 12);
    for (const template of TEMPLATES) {
      const review = reviewGraph(template.graph);
      assert.equal(review.blocked, false, template.slug);
      assert.equal(review.findings.some((finding) => finding.severity === "critical" || finding.severity === "high"), false, template.slug);
    }
  });

  it("treats an empty knowledge collection as medium, not a publish block", () => {
    const analyst = TEMPLATES.find((item) => item.slug === "document-analyst");
    assert.ok(analyst);
    const finding = reviewGraph(analyst.graph).findings.find((item) => item.code === "collection");
    assert.equal(finding?.severity, "medium");
  });

  it("blocks unintegrated nodes, secrets, cycles, and fan-out", () => {
    const blocked: Graph = { ...personalGraph(), nodes: [...personalGraph().nodes, node("h", "connector", "Connector")] };
    assert.equal(reviewGraph(blocked).blocked, true);
    assert.ok(reviewGraph(blocked).findings.some((finding) => finding.code === "not_integrated"));

    const http: Graph = { ...personalGraph(), nodes: [...personalGraph().nodes, node("h", "http", "HTTP", { url: "https://example.com", method: "GET" })] };
    assert.equal(reviewGraph(http).blocked, false);

    const secret = personalGraph();
    secret.nodes = secret.nodes.map((item) => item.id === "agent" ? { ...item, config: { instructions: "key sk-live-secret-value" } } : item);
    assert.ok(reviewGraph(secret).findings.some((finding) => finding.code === "secret"));

    const cycle = personalGraph();
    cycle.edges = [...cycle.edges, { id: "c", from: "out", to: "in", port: "out" }];
    assert.ok(reviewGraph(cycle).findings.some((finding) => finding.code === "cycle"));

    const fan = personalGraph();
    fan.nodes = [...fan.nodes, node("out2", "output", "Second")];
    fan.edges = [...fan.edges, { id: "e3", from: "agent", to: "out2", port: "out" }];
    assert.ok(reviewGraph(fan).findings.some((finding) => finding.code === "fanout"));
    assert.equal(reviewGraph(fan).blocked, true);
  });
});

describe("visual execution decisions", () => {
  it("routes a condition to yes when the phrase is present", () => {
    const graph = conditionGraph();
    const check = graph.nodes.find((item) => item.kind === "condition");
    assert.ok(check);
    const step = stepNode(graph, check, "I need a refund today", [], 0);
    assert.equal(step.action, "pass");
    if (step.action === "pass") assert.equal(step.status, "yes");
    assert.equal(advance(graph, check.id, "yes")?.id, "yes");
    const miss = stepNode(graph, check, "hello", [], 0);
    if (miss.action === "pass") assert.equal(miss.status, "no");
  });

  it("pauses the research team on the approval node before the analyst call", () => {
    const graph = researchTeamGraph();
    const gate = graph.nodes.find((item) => item.kind === "approval");
    const analyst = graph.nodes.find((item) => item.id === "analyst");
    assert.ok(gate && analyst);
    const paused = stepNode(graph, gate, "notes from research", [], 1);
    assert.equal(paused.action, "pause");
    const released = stepNode(graph, gate, "notes from research", [gate.id], 1);
    assert.equal(released.action, "pass");
    assert.equal(advance(graph, gate.id)?.id, analyst.id);
  });

  it("does not guess a foreign model, and refuses a fifth model call", () => {
    const foreign = node("m", "openai", "Other", {});
    const failed = stepNode({ nodes: [foreign], edges: [] }, foreign, "hi", [], 0);
    assert.equal(failed.action, "fail");
    const named = node("m2", "openai", "OpenAI", { model: "gpt-4.1" });
    const call = stepNode({ nodes: [named], edges: [] }, named, "hi", [], 0);
    assert.equal(call.action, "call");
    if (call.action === "call") {
      assert.equal(call.provider, "openai");
      assert.equal(call.model, "gpt-4.1");
    }
    const bare = reviewGraph({
      nodes: [node("in", "chat_input", "In"), named, node("out", "output", "Out")],
      edges: [
        { id: "e1", from: "in", to: "m2", port: "out" },
        { id: "e2", from: "m2", to: "out", port: "out" },
      ],
    });
    assert.equal(bare.blocked, false);
    const missing = reviewGraph({
      nodes: [node("in", "chat_input", "In"), foreign, node("out", "output", "Out")],
      edges: [
        { id: "e1", from: "in", to: "m", port: "out" },
        { id: "e2", from: "m", to: "out", port: "out" },
      ],
    });
    assert.equal(missing.findings.find((item) => item.code === "model")?.severity, "medium");
    assert.equal(missing.blocked, false);
    const agent = personalGraph().nodes.find((item) => item.kind === "grok_agent");
    assert.ok(agent);
    const budget = stepNode(personalGraph(), agent, "hi", [], 4);
    assert.equal(budget.action, "fail");
  });

  it("clamps loops and requires both parallel branches", () => {
    const loop = node("l", "loop", "Loop", { times: "9" });
    const stepped = stepNode({ nodes: [loop], edges: [] }, loop, "x", [], 0);
    assert.equal(stepped.action, "loop");
    if (stepped.action === "loop") assert.equal(stepped.times, 3);
    assert.deepEqual(portsFor("loop"), ["body", "done"]);
    assert.deepEqual(portsFor("parallel"), ["a", "b", "done"]);
    const parallel = reviewGraph({
      nodes: [node("in", "chat_input", "In"), node("p", "parallel", "Split"), node("out", "output", "Out")],
      edges: [{ id: "e1", from: "in", to: "p", port: "out" }, { id: "e2", from: "p", to: "out", port: "a" }],
    });
    assert.equal(parallel.blocked, true);
    assert.ok(parallel.findings.some((finding) => finding.code === "parallel"));
  });
});
