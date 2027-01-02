import test from "node:test";
import assert from "node:assert/strict";
import { canDesign } from "../lib/chat/masterPrompt.ts";
import { designPrompt, burstKeys } from "../lib/server/chat/masterPrompt.ts";
import { POST } from "../app/api/master-prompt/route.ts";

const draft = "please help me write a better brief for launch";
test("offer after nine words, not punctuation", () => {
  assert.equal(canDesign(draft), true);
  assert.equal(canDesign("please help me write a better brief for ..."), false);
  assert.equal(canDesign("मुझे एक नयी वेबसाइट बनाने में मदद चाहिए आज"), true);
});
test("prompt design counters expire separately from message allowance", () => {
  const keys = burstKeys({ subject: "guest:test", network: "net" }, 60000);
  assert.equal(keys.length, 3);
  assert(keys.every((key) => key.id.startsWith("rewrite:1:") && key.expiresAt.getTime() === 180000));
});
test("never forward history or tools, reject truncated or blank model output", async (t) => {
  const old = process.env.OPENROUTER_API_KEY;
  t.after(() => {
    if (old === undefined) delete process.env.OPENROUTER_API_KEY;
    else process.env.OPENROUTER_API_KEY = old;
  });
  process.env.OPENROUTER_API_KEY = "test";
  const invoke = (content, reason) =>
    designPrompt(draft, new AbortController().signal, async (url, options) => {
      const body = JSON.parse(options.body);
      assert.equal(body.messages.length, 2);
      assert.deepEqual(body.messages[1], { role: "user", content: draft });
      assert.equal(body.model, "deepseek/deepseek-v4-flash");
      assert.equal(body.tools, undefined);
      return Response.json({ choices: [{ finish_reason: reason, message: { content } }] });
    });
  assert.equal(await invoke("  Revised brief  ", "stop"), "Revised brief");
  await assert.rejects(invoke("partial", "length"));
  await assert.rejects(invoke("", "stop"));
});
test("invalid draft and cross-origin requests rejected before admission", async () => {
  for (const [value, origin, status] of [
    ["too short", "https://example.org", 400],
    ["x".repeat(6001), "https://example.org", 400],
    [draft, "https://other.example.org", 403],
  ]) {
    const res = await POST(
      new Request("https://example.org/api/master-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json", origin },
        body: JSON.stringify({ draft: value }),
      }),
    );
    assert.equal(res.status, status);
  }
});
