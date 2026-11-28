import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cosine, embedText } from "./engineering.ts";
import { blockedHost, isPrivateAddress } from "./net.ts";
import { refusePython, runJavaScript } from "./sandbox.ts";

describe("local hash embeddings", () => {
  it("is deterministic and ranks a text against itself", () => {
    const vector = embedText("refund policy for students");
    assert.equal(vector.length, 64);
    assert.deepEqual(vector, embedText("refund policy for students"));
    assert.ok(cosine(vector, vector) > 0.99);
  });
});

describe("public HTTP host checks", () => {
  it("blocks loopback, private, and local names", () => {
    assert.equal(blockedHost("localhost"), true);
    assert.equal(blockedHost("metadata.google.internal"), true);
    assert.equal(isPrivateAddress("10.1.2.3"), true);
    assert.equal(isPrivateAddress("127.0.0.1"), true);
    assert.equal(isPrivateAddress("192.168.1.9"), true);
    assert.equal(blockedHost("example.com"), false);
  });
});

describe("QuickJS sandbox", () => {
  it("runs console.log and does not expose process", async () => {
    const result = await runJavaScript("console.log('academy-ok'); console.log(typeof process);");
    assert.equal(result.ok, true);
    assert.equal(result.output, "academy-ok\nundefined");
    assert.equal(result.runtime, "quickjs");
    const refused = refusePython();
    assert.equal(refused.ok, false);
    assert.equal(refused.runtime, "none");
  });
});
