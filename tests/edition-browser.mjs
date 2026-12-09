/** Browser smoke for the magazine-cabinet edition.
 *
 * Builds the public allowlist, serves it locally, drives the installed Chrome
 * over the DevTools protocol, and asserts the review routes keep working.
 * No npm dependency is installed; this needs Node 22+ and a local Chrome.
 *
 *   node --test tests/edition-browser.mjs
 *   CHROME_PATH="/path/to/Chrome" node --test tests/edition-browser.mjs
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import net from "node:net";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tag = "spark-edition-browser-";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function chromeBinary() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  return candidates[0];
}

async function assertChromeExists() {
  const binary = chromeBinary();
  try {
    await fs.access(binary);
    return binary;
  } catch {
    throw new Error(
      `Chrome not found at ${binary}. Set CHROME_PATH to a Chromium binary.`,
    );
  }
}

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.on("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".md": "text/markdown; charset=utf-8",
};

function serve(site) {
  const server = http.createServer(async (request, response) => {
    try {
      const url = new URL(request.url, "http://127.0.0.1");
      let file = path.join(site, decodeURIComponent(url.pathname));
      if (!file.startsWith(site)) {
        response.writeHead(403).end();
        return;
      }
      const stat = await fs.stat(file).catch(() => null);
      if (stat?.isDirectory()) file = path.join(file, "index.html");
      const body = await fs.readFile(file);
      response.writeHead(200, {
        "content-type": types[path.extname(file)] || "application/octet-stream",
        "cache-control": "no-store",
      });
      response.end(body);
    } catch {
      response.writeHead(404, { "content-type": "text/plain" }).end("not found");
    }
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () =>
      resolve({ server, origin: `http://127.0.0.1:${server.address().port}` }),
    );
  });
}

async function waitJson(url, timeout = 15000) {
  const start = Date.now();
  for (;;) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch {}
    if (Date.now() - start > timeout) throw new Error(`Timed out: ${url}`);
    await sleep(150);
  }
}

test("magazine-cabinet edition keeps its review routes", { timeout: 180000 }, async (t) => {
  const work = await fs.mkdtemp(path.join(os.tmpdir(), tag));
  const site = path.join(work, "site");
  const binary = await assertChromeExists();
  let server;
  let origin;
  let browser;
  let socket;

  try {
    const build = spawnSync(
      "python3",
      [path.join(root, "scripts/build-pages.py"), "--output", site],
      { encoding: "utf8" },
    );
    assert.equal(build.status, 0, `build-pages failed:\n${build.stderr}`);

    ({ server, origin } = await serve(site));
    const base = `${origin}/editorial-preview/`;

    const port = await freePort();
    browser = spawn(
      binary,
      [
        "--headless",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-background-networking",
        "--remote-debugging-port=" + port,
        "--user-data-dir=" + path.join(work, "chrome"),
        "about:blank",
      ],
      { stdio: "ignore" },
    );
    const cdp = `http://127.0.0.1:${port}`;
    await waitJson(`${cdp}/json/version`);
    const target = await (
      await fetch(`${cdp}/json/new?about:blank`, { method: "PUT" })
    ).json();

    socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true });
      socket.addEventListener("error", reject, { once: true });
    });

    let id = 0;
    const pending = new Map();
    const listeners = new Map();
    const failures = [];
    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id && pending.has(message.id)) {
        pending.get(message.id)(message);
        pending.delete(message.id);
        return;
      }
      if (message.method === "Runtime.exceptionThrown") {
        failures.push(
          "exception: " +
            (message.params.exceptionDetails.exception?.description || "").slice(0, 160),
        );
      }
      if (
        message.method === "Runtime.consoleAPICalled" &&
        message.params.type === "error"
      ) {
        failures.push(
          "console: " +
            message.params.args
              .map((arg) => arg.value ?? arg.description)
              .join(" ")
              .slice(0, 160),
        );
      }
      const callbacks = listeners.get(message.method) || [];
      listeners.delete(message.method);
      callbacks.forEach((callback) => callback(message));
    });

    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const requestId = ++id;
        pending.set(requestId, (message) =>
          message.error
            ? reject(new Error(`${method}: ${message.error.message}`))
            : resolve(message.result),
        );
        socket.send(JSON.stringify({ id: requestId, method, params }));
      });

    const evaluate = async (expression) => {
      const result = await send("Runtime.evaluate", {
        expression,
        returnByValue: true,
        awaitPromise: true,
      });
      if (result.exceptionDetails) {
        throw new Error(
          "evaluate: " +
            (result.exceptionDetails.exception?.description ||
              result.exceptionDetails.text),
        );
      }
      return result.result.value;
    };

    const waitFor = async (expression, timeout = 8000) => {
      const start = Date.now();
      while (Date.now() - start < timeout) {
        try {
          if (await evaluate(expression)) return;
        } catch {}
        await sleep(120);
      }
      throw new Error(`Timed out waiting for: ${expression}`);
    };

    const go = async (url, ready) => {
      await send("Page.navigate", { url });
      await waitFor(`document.readyState === "complete"`);
      await waitFor(ready);
      await sleep(150);
    };

    const click = async (selector) => {
      await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
      await sleep(250);
    };

    await send("Page.enable");
    await send("Runtime.enable");
    await send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    const edition = JSON.parse(
      await fs.readFile(path.join(site, "editorial-preview/edition-next.json"), "utf8"),
    );
    const content = JSON.parse(
      await fs.readFile(path.join(site, "exports/graybox/content.json"), "utf8"),
    );

    await t.test("home shows a material pair, note and shelf", async () => {
      await go(base, `!!document.querySelector(".hero-note h1")`);
      assert.equal(
        await evaluate(`document.querySelector(".hero-note h1").textContent`),
        "关于方案的完成度",
      );
      assert.equal(await evaluate(`document.querySelector("#pair-count").textContent`), "01 / 06");
      assert.equal(await evaluate(`document.querySelectorAll(".shelf .tile").length`), 10);
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll(".machine-controls button, .machine-controls a")].map((node) => node.textContent.trim())`,
        ),
        ["换一组 ↻", "看看关联 ↗", "自己选择材料 ↗"],
      );
    });

    await t.test("shuffle cycles all six pairs and returns to the first", async () => {
      const seen = new Set();
      for (let index = 0; index < 6; index += 1) {
        const pair = await evaluate(
          `({ count: document.querySelector("#pair-count").textContent, a: document.querySelector("#mat-a strong").textContent, b: document.querySelector("#mat-b strong").textContent })`,
        );
        assert.match(pair.count, /^0[1-6] \/ 06$/);
        seen.add(`${pair.a}|${pair.b}`);
        await click("#shuffle");
      }
      assert.equal(seen.size, 6);
      assert.equal(await evaluate(`document.querySelector("#pair-count").textContent`), "01 / 06");
    });

    await t.test("reveal shows a relation and hides again", async () => {
      assert.equal(await evaluate(`document.querySelector("#result").hidden`), true);
      await click("#reveal");
      const shown = await evaluate(
        `({ hidden: document.querySelector("#result").hidden, text: document.querySelector("#result").textContent.trim(), expanded: document.querySelector("#reveal").getAttribute("aria-expanded") })`,
      );
      assert.equal(shown.hidden, false);
      assert.ok(shown.text.length > 8);
      assert.equal(shown.expanded, "true");
      await click("#reveal");
      assert.equal(await evaluate(`document.querySelector("#result").hidden`), true);
    });

    await t.test("play view selects and handles an unpaired choice", async () => {
      await go(`${base}?view=play`, `!!document.querySelector("#choose-a")`);
      assert.equal(await evaluate(`document.querySelectorAll("#choose-a option").length`), 13);
      for (let index = 0; index < 6; index += 1) {
        const state = await evaluate(
          `({ count: document.querySelector("#pair-count").textContent, a: document.querySelector("#choose-a").value, b: document.querySelector("#choose-b").value })`,
        );
        assert.match(state.count, /^0[1-6] \/ 06$/);
        assert.ok(state.a && state.b, `empty select at ${state.count}`);
        await click("#shuffle");
      }
      await evaluate(`(() => {
        const a = document.querySelector("#choose-a");
        const b = document.querySelector("#choose-b");
        const value = a.options[1].value;
        a.value = value;
        a.dispatchEvent(new Event("change"));
        b.value = value;
        b.dispatchEvent(new Event("change"));
      })()`);
      await click("#reveal");
      assert.match(
        await evaluate(`document.querySelector("#result").textContent`),
        /这次还没有关联/,
      );
    });

    await t.test("every edition item renders with a source", async () => {
      for (const item of edition.items) {
        await go(`${base}?item=${encodeURIComponent(item.id)}`, `!!document.querySelector(".detail h1")`);
        assert.equal(
          await evaluate(`document.querySelector(".detail h1").textContent`),
          item.title,
        );
        assert.ok(
          (await evaluate(`document.querySelector(".detail .source p").textContent.trim()`)).length > 0,
          `missing source for ${item.id}`,
        );
        assert.equal(
          await evaluate(`!!document.querySelector('[role="alert"]')`),
          false,
        );
        if (item.image) {
          await waitFor(
            `(() => { const image = document.querySelector(".detail img"); return image && image.complete && image.naturalWidth > 0; })()`,
          );
        }
        if (item.url) {
          const href = await evaluate(`document.querySelector(".detail .source a").href`);
          assert.ok(href, `missing source link for ${item.id}`);
        }
      }
    });

    await t.test("index search and type filter narrow the list", async () => {
      await go(`${base}?view=index`, `!!document.querySelector("#rows .row")`);
      assert.equal(await evaluate(`document.querySelectorAll("#rows .row").length`), 15);
      await evaluate(
        `(() => { const query = document.querySelector("#query"); query.value = "椅子"; query.dispatchEvent(new Event("input")); })()`,
      );
      await sleep(200);
      assert.equal(await evaluate(`document.querySelectorAll("#rows .row").length`), 1);
      await evaluate(
        `(() => { const query = document.querySelector("#query"); query.value = "zzzzzz"; query.dispatchEvent(new Event("input")); })()`,
      );
      await sleep(200);
      assert.match(await evaluate(`document.querySelector("#rows").textContent`), /没有匹配的材料/);
      await evaluate(
        `(() => { const query = document.querySelector("#query"); query.value = ""; query.dispatchEvent(new Event("input")); const kind = document.querySelector("#kind"); kind.value = "外部材料"; kind.dispatchEvent(new Event("change")); })()`,
      );
      await sleep(200);
      assert.equal(await evaluate(`document.querySelectorAll("#rows .row").length`), 2);
    });

    await t.test("legacy hashes hand over to the preserved reader", async () => {
      await go(
        `${base}#chapter-01`,
        `location.pathname.endsWith("reader.html") && !!document.querySelector("#reading-title")?.textContent`,
      );
      assert.equal(
        await evaluate(`document.querySelector("#reading-title").textContent`),
        content.chapters[0].title,
      );
      await go(
        `${base}#sparks`,
        `location.pathname.endsWith("reader.html") && document.body.innerText.includes("片段与摘录")`,
      );
      await go(
        `${base}#contents`,
        `location.pathname.endsWith("reader.html") && document.body.innerText.includes("GRAYBOX")`,
      );
    });

    await t.test("mobile layout has no horizontal overflow", async () => {
      await send("Emulation.setDeviceMetricsOverride", {
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        mobile: true,
      });
      await go(base, `!!document.querySelector(".hero-note h1")`);
      const layout = await evaluate(
        `({ inner: innerWidth, scroll: document.documentElement.scrollWidth })`,
      );
      assert.ok(layout.scroll <= layout.inner, `overflow ${layout.scroll} > ${layout.inner}`);
      assert.equal(
        await evaluate(`!!document.querySelector("#shuffle") && !!document.querySelector("#reveal")`),
        true,
      );
    });

    await t.test("reduced motion stops the orbit animation", async () => {
      await send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: "reduce" }],
      });
      await go(base, `!!document.querySelector(".orbit g")`);
      assert.equal(
        await evaluate(`getComputedStyle(document.querySelector(".orbit g")).animationName`),
        "none",
      );
      await send("Emulation.setEmulatedMedia", { features: [] });
    });

    await t.test("the page logged no runtime errors", () => {
      assert.deepEqual(failures, []);
    });
  } finally {
    socket?.close();
    if (browser && browser.exitCode === null) {
      browser.kill("SIGTERM");
      await Promise.race([
        new Promise((resolve) => browser.once("exit", resolve)),
        sleep(3000),
      ]);
    }
    server?.close();
    await fs.rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
});
