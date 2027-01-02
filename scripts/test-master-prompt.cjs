// Local build only. Provider, speech, history identity and allowance fixtures.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--disable-dev-shm-usage"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 800 },
      permissions: ["clipboard-read", "clipboard-write"],
    });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e.message);
    });
    await page.route("**/api/auth/session", (r) => r.fulfill({ json: {} }));
    await page.route("**/api/usage", (r) =>
      r.fulfill({
        json: {
          messagesLeft: 25,
          messageLimit: 30,
          imagesEnabled: true,
          imagesLeft: 2,
          imageLimit: 3,
          plan: "free",
        },
      }),
    );
    const draft = "  help me design a landing page for my\nwebsite  ";
    const prompt =
      "Design a responsive landing page for my website. Start by asking who the page should reach.";
    let calls = 0,
      sent = 0;
    await page.route("**/api/master-prompt", async (r) => {
      calls++;
      assert.deepEqual(r.request().postDataJSON(), { draft });
      if (calls === 2) return r.fulfill({ status: 503, json: {} });
      await new Promise((resolve) => setTimeout(resolve, 1400));
      await r.fulfill({ json: { prompt } }).catch(() => {});
    });
    await page.route("**/api/chat", (r) => {
      sent++;
      return r.fulfill({ body: '{"type":"token","data":"OK"}\n{"type":"done"}\n' });
    });
    await page.goto("http://127.0.0.1:3102/chat");
    const field = page.locator("textarea").first();
    const btn = (name) => page.getByRole("button", { name, exact: true }).last();
    const design = btn("Master Prompt");
    await field.fill("help me design a landing page for my");
    assert.equal(await design.count(), 0);
    await field.fill(draft);
    await design.click();
    await btn("Keep original").click();
    assert.equal(calls, 0);
    assert.equal(await field.inputValue(), draft);
    await design.click();
    await btn("Yes, design it").click();
    await btn("Cancel").waitFor();
    await page.waitForTimeout(350);
    await page.screenshot({ path: "/tmp/design.png" });
    await btn("Cancel").click();
    await page.waitForTimeout(1500);
    assert.equal(await field.inputValue(), draft);
    await page.setViewportSize({ width: 320, height: 720 });
    await design.click();
    await btn("Yes, design it").click();
    await btn("Try again").click();
    await btn("Cancel").waitFor();
    await page.waitForTimeout(300);
    await page.screenshot({ path: "/tmp/reel.png" });
    assert(await page.locator("dialog").evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
    await btn("Undo").waitFor();
    await page.screenshot({ path: "/tmp/undo.png" });
    assert.equal(await field.inputValue(), prompt);
    assert.equal(sent, 0);
    await btn("Undo").click();
    assert.equal(await field.inputValue(), draft);
    await btn("Send message").click();
    await page.getByText("OK", { exact: true }).waitFor();
    assert.equal(calls, 3);
    assert.equal(sent, 1);
    assert.deepEqual(errors, []);
    console.log("Master Prompt passed");
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
