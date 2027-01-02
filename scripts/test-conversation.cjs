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
    await page.addInitScript(() => {
      Object.defineProperty(window, "speechSynthesis", {
        value: { speak() {}, pause() {}, resume() {}, cancel() {} },
      });
      window.SpeechSynthesisUtterance = class {};
      const original = window.fetch;
      window.fetch = (url, init) => {
        if (url !== "/api/chat" || JSON.parse(init.body).messages.at(-1).content !== "slow")
          return original(url, init);
        return Promise.resolve(
          new Response(
            new ReadableStream({
              start(controller) {
                const emit = (type, data) =>
                  controller.enqueue(new TextEncoder().encode(JSON.stringify({ type, data }) + "\n"));
                emit("status", "Searching the web");
                window.showPartial = () => emit("token", "First partial response");
                init.signal.addEventListener("abort", () =>
                  controller.error(new DOMException("Aborted", "AbortError")),
                );
              },
            }),
          ),
        );
      };
    });
    let count = 0;
    const code = "const sum = (a, b) => a + b;";
    const sample = [
      "## Quick comparison",
      "A useful answer [1].",
      "| Item | Mass |\n|---|---|\n| Apple | 3 kg |\n| Pear | 2 kg |",
      "\\(x^2 + 1\\)",
      "```js\n" + code + "\n" + "// tests\n".repeat(15) + "```",
    ].join("\n\n");
    await page.route("**/api/chat", (r) => {
      count++;
      const prompt = r.request().postDataJSON().messages.at(-1).content;
      if (prompt === "retry test" && count === 4)
        return r.fulfill({ status: 503, body: "Service unavailable", contentType: "text/plain" });
      const route =
        prompt === "2+2"
          ? {
              calculator: { expression: prompt, result: "4", category: "math" },
              model: "math",
              provider: "calculator",
            }
          : {
              task: "code",
              model: "Test model",
              provider: "Fixture",
              latency: 1500,
              sources: [{ title: "Test reference", url: "https://example.org/article" }],
            };
      return r.fulfill({
        body: [
          { type: "routing", data: route },
          { type: "token", data: route.calculator ? "" : sample },
          { type: "done" },
        ]
          .map((item) => JSON.stringify(item) + "\n")
          .join(""),
      });
    });
    await page.goto("http://127.0.0.1:3102/chat");
    const btn = (name) => page.getByRole("button", { name, exact: true }).last();
    const field = page.locator("textarea").first();
    async function send(text) {
      await field.fill(text);
      await btn("Send message").click();
    }
    await page.locator(".nx-history-item").first().waitFor();
    await btn("New conversation").click();
    await btn("New conversation").click();
    assert.equal(await page.locator(".nx-history-item").count(), 1);
    await send("2+2");
    await page.getByText("2+2 = 4", { exact: true }).waitFor();
    await btn("Calculator").click();
    await page.getByText("Engine", { exact: true }).waitFor();
    await btn("Helpful").click();
    assert.equal(await btn("Helpful").getAttribute("aria-pressed"), "true");
    await btn("Read aloud").click();
    await btn("Pause reading").click();
    await btn("Resume reading").click();
    await btn("Stop reading").click();
    await btn("Edit message").click();
    assert.equal(await field.inputValue(), "2+2");
    await field.fill("Draft");
    await btn("New conversation").click();
    await page.getByText("What's on your mind?").waitFor();
    await page.getByRole("button", { name: "2+2", exact: true }).first().click();
    assert.equal(await field.inputValue(), "Draft");
    await btn("Regenerate").click();
    await page.waitForFunction(() => document.querySelectorAll(".nx-result").length === 2);
    assert.equal(await field.inputValue(), "Draft");
    assert.equal(count, 2);
    await send("slow");
    await page.getByText("Searching the web…").waitFor();
    await page.screenshot({ path: "/tmp/pulse.png" });
    await page.evaluate(() => window.showPartial());
    await page.locator(".nx-ink").waitFor();
    await btn("Stop generating").click();
    await page.getByText("Stopped", { exact: true }).waitFor();
    assert.match(await page.locator(".nx-answer").last().textContent(), /First partial/);
    await send("Code sample");
    await btn("Expand code").click();
    await btn("Collapse code").click();
    await btn("Copy Code").click();
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      code + "\n" + "// tests\n".repeat(14) + "// tests",
    );
    assert.equal(
      await page.locator(".nx-prose a").last().getAttribute("href"),
      "https://example.org/article",
    );
    await page.locator(".katex").first().waitFor();
    await page.getByText("Compare values").click();
    await btn("Nexus Auto").click();
    await page.getByText("Test model").waitFor();
    await btn("Add tests for this code").click();
    assert.equal(await field.inputValue(), "Add tests for this code");
    await page.locator(".nx-scroll-region").evaluate((el) => (el.scrollTop = 0));
    await btn("Jump to latest").click();
    await btn("Jump to latest").waitFor({ state: "hidden" });
    for (const width of [1280, 390, 320]) {
      await page.setViewportSize({ width, height: 800 });
      await page.waitForTimeout(400);
      assert(await page.locator(".nx-scroll-region").evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
      assert.equal(
        await page.locator(".nx-workspace-header").evaluate((el) => el.getBoundingClientRect().top),
        0,
      );
      await page.screenshot({ path: "/tmp/answer" + width + ".png" });
    }
    await send("retry test");
    await btn("Retry").click();
    await page.locator(".nx-answer").last().locator(".nx-code").waitFor();
    assert.equal(count, 5);
    await page.route("**/api/chat", (r) =>
      r.fulfill({
        body: [
          {
            type: "routing",
            data: {
              model: "Maps",
              provider: "google",
              places: [
                { name: "Nearby test", address: "Example", rating: 4.5, url: "https://maps.google.com/" },
              ],
            },
          },
          { type: "token", data: "Nearby test" },
          { type: "done" },
        ]
          .map((x) => JSON.stringify(x) + "\n")
          .join(""),
      }),
    );
    await send("Nearby");
    await page.locator(".nx-places").waitFor();
    assert.equal(await page.locator(".nx-places a").getAttribute("href"), "https://maps.google.com/");
    await page.evaluate(() => {
      localStorage.setItem("nexus_sessions", JSON.stringify([{
        id:"old",title:"22", createdAt: Date.now(),messages:[{id:1,sender:"user",message:"2+2"}]
      }]));
    });
    await page.setViewportSize({width:1280,height:800});
    await page.reload();
    await page.locator(".nx-current-conversation").getByText("2+2", {exact:true}).waitFor();
    assert.equal(await page.locator(".nx-history-item").textContent(),"2+2");
    assert.deepEqual(errors, []);
    console.log("Conversation controls passed");
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
