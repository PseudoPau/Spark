/** Browser smoke for the Optical edition.
 *
 * Builds the public allowlist, serves it locally, drives the installed Chrome
 * over the DevTools protocol, and asserts the optical lens, eight plates,
 * six studies, mobile layout, and reading return keep working.
 * No npm dependency; needs Node 22+ and a local Chrome.
 *
 *   node --test tests/optical-browser.mjs
 *   CHROME_PATH="/path/to/Chrome" node --test tests/optical-browser.mjs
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
const tag = "spark-optical-browser-";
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
    throw new Error(`Chrome not found at ${binary}. Set CHROME_PATH.`);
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
      if (!file.startsWith(site)) return response.writeHead(403).end();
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

test("optical edition keeps the lens, eight plates and six studies", { timeout: 180000 }, async (t) => {
  const work = await fs.mkdtemp(path.join(os.tmpdir(), tag));
  const site = path.join(work, "site");
  const binary = await assertChromeExists();
  let server, origin, browser, socket;

  try {
    const build = spawnSync("python3", [path.join(root, "scripts/build-pages.py"), "--output", site], { encoding: "utf8" });
    assert.equal(build.status, 0, `build-pages failed:\n${build.stderr}`);

    ({ server, origin } = await serve(site));
    const base = `${origin}/editorial-preview/`;
    const port = await freePort();
    browser = spawn(binary, [
      "--headless", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
      "--disable-background-networking", "--remote-debugging-port=" + port,
      "--user-data-dir=" + path.join(work, "chrome"), "about:blank",
    ], { stdio: "ignore" });
    const cdp = `http://127.0.0.1:${port}`;
    await waitJson(`${cdp}/json/version`);
    const target = await (await fetch(`${cdp}/json/new?about:blank`, { method: "PUT" })).json();
    socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => {
      socket.addEventListener("open", res, { once: true });
      socket.addEventListener("error", rej, { once: true });
    });

    let id = 0;
    const pending = new Map();
    const failures = [];
    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id && pending.has(message.id)) {
        pending.get(message.id)(message);
        pending.delete(message.id);
        return;
      }
      if (message.method === "Runtime.exceptionThrown") {
        failures.push("exception: " + (message.params.exceptionDetails.exception?.description || "").slice(0, 160));
      }
      if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
        failures.push("console: " + message.params.args.map((a) => a.value ?? a.description).join(" ").slice(0, 160));
      }
    });

    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const requestId = ++id;
        pending.set(requestId, (message) =>
          message.error ? reject(new Error(`${method}: ${message.error.message}`)) : resolve(message.result),
        );
        socket.send(JSON.stringify({ id: requestId, method, params }));
      });

    const evaluate = async (expression) => {
      const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) throw new Error("evaluate: " + (result.exceptionDetails.exception?.description || result.exceptionDetails.text));
      return result.result.value;
    };
    const waitFor = async (expression, timeout = 8000) => {
      const start = Date.now();
      while (Date.now() - start < timeout) {
        try { if (await evaluate(expression)) return; } catch {}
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
    const mask = () => evaluate(`(() => { const m = document.querySelector('#lens-mask'); return [Math.round(+m.getAttribute('cx')), Math.round(+m.getAttribute('cy'))]; })()`);

    await send("Page.enable");
    await send("Runtime.enable");
    await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    await t.test("home shows the lens, eight essays and six studies", async () => {
      await go(base, `!!document.querySelector("#plate") && !!document.querySelector("#diagram-title")`);
      assert.equal(await evaluate(`document.querySelectorAll("[data-essay]").length`), 8);
      assert.equal(await evaluate(`document.querySelectorAll(".study-teaser").length`), 6);
      assert.equal(await evaluate(`document.querySelector("#diagram-title").textContent`), "工具与判断的反馈");
      assert.deepEqual(await mask(), [500, 218]);
    });

    await t.test("lens follows the pointer directly, no jump and stops on release", async () => {
      const rect = await evaluate(`(() => { const r = document.querySelector('#plate').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
      const sx = (x) => rect.x + (x / 800) * rect.w;
      const sy = (y) => rect.y + (y / 440) * rect.h;
      // grab the rim (+40px right of center), drag +60/+50, release
      await send("Input.dispatchMouseEvent", { type: "mousePressed", x: sx(540), y: sy(218), button: "left", clickCount: 1 });
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: sx(600), y: sy(268), button: "left" });
      assert.deepEqual(await mask(), [560, 268]);
      await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: sx(600), y: sy(268), button: "left", clickCount: 1 });
      await sleep(150);
      assert.deepEqual(await mask(), [560, 268]);
      // moving without the button must not drag
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: sx(700), y: sy(300) });
      await sleep(120);
      assert.deepEqual(await mask(), [560, 268]);
    });

    await t.test("lens clamps to the plate and keyboard resets", async () => {
      const rect = await evaluate(`(() => { const r = document.querySelector('#plate').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
      const sx = (x) => rect.x + (x / 800) * rect.w;
      const sy = (y) => rect.y + (y / 440) * rect.h;
      await send("Input.dispatchMouseEvent", { type: "mousePressed", x: sx(500), y: sy(218), button: "left", clickCount: 1 });
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: sx(-500), y: sy(-500), button: "left" });
      assert.deepEqual(await mask(), [24, 24]);
      await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: sx(-500), y: sy(-500), button: "left", clickCount: 1 });
      await evaluate(`document.querySelector('#lens-handle').focus()`);
      await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter" });
      await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter" });
      await sleep(100);
      assert.deepEqual(await mask(), [500, 218]);
    });

    await t.test("all eight plates switch and keep distinct drawings", async () => {
      const titles = [];
      for (let index = 0; index < 8; index += 1) {
        const state = await evaluate(
          `({ title: document.querySelector('#diagram-title').textContent, surface: document.querySelector('#surface').innerHTML.length, under: document.querySelector('#under').innerHTML.length })`,
        );
        assert.ok(state.surface > 400, `empty surface at ${state.title}`);
        assert.ok(state.under > 500, `empty under at ${state.title}`);
        titles.push(state.title);
        await click("#next");
      }
      assert.equal(new Set(titles).size, 8);
    });

    await t.test("six studies render with a source and two are interactive", async () => {
      await go(`${base}?study=woods`, `!!document.querySelector(".study-title")`);
      assert.equal(await evaluate(`document.querySelector(".study-title").textContent`), "在房间尺度上画一张图");
      assert.ok((await evaluate(`document.querySelector(".source p").textContent.trim()`)).length > 0);
      await go(`${base}?study=mehretu`, `!!document.querySelector("[data-mode]")`);
      const before = await evaluate(`document.querySelector('#study-figure svg').innerHTML.length`);
      await evaluate(`document.querySelectorAll('[data-mode]')[2].click()`);
      await sleep(150);
      const after = await evaluate(`document.querySelector('#study-figure svg').innerHTML.length`);
      assert.ok(after !== before, "Mehretu mode did not redraw");
    });

    await t.test("article link opens the reader and back returns to the optical home", async () => {
      await go(base, `!!document.querySelector("[data-essay] a")`);
      const href = await evaluate(`document.querySelector('[data-essay="3"] a').getAttribute("href")`);
      assert.match(href, /reader\.html#chapter-04/);
      await go(`${base}${href}`, `!!document.querySelector("#reading-title")?.textContent`);
      assert.equal(await evaluate(`document.querySelector("#reading-title").textContent`), "投影与位置");
      await click("#back");
      await waitFor(`location.pathname.endsWith("/editorial-preview/")`);
      assert.match(await evaluate(`location.search`), /essay=04/);
    });

    await t.test("mobile layouts have no horizontal overflow", async () => {
      for (const width of [390, 320]) {
        await send("Emulation.setDeviceMetricsOverride", { width, height: 844, deviceScaleFactor: 2, mobile: true });
        await go(base, `!!document.querySelector("#plate")`);
        const layout = await evaluate(`({ inner: innerWidth, scroll: document.documentElement.scrollWidth })`);
        assert.ok(layout.scroll <= layout.inner, `overflow at ${width}: ${layout.scroll} > ${layout.inner}`);
      }
    });

    await t.test("the page logged no runtime errors", () => {
      assert.deepEqual(failures, []);
    });
  } finally {
    socket?.close();
    if (browser && browser.exitCode === null) {
      browser.kill("SIGTERM");
      await Promise.race([new Promise((r) => browser.once("exit", r)), sleep(3000)]);
    }
    server?.close();
    await fs.rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
});
