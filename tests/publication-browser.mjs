/** Build the public allowlist and exercise the rendered publication.
 * PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs CHROME_PATH=/path/to/chrome node tests/publication-browser.mjs
 * No project dependency is installed; uses an existing Playwright and Chrome.
 */
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import http from "node:http";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE
    ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href
    : "playwright"
);
const work = await fs.mkdtemp(path.join(os.tmpdir(), "spark-publication-"));
const output = path.join(work, "site");
const result = spawnSync(
  "python3",
  [path.join(root, "scripts/build-pages.py"), "--output", output],
  { encoding: "utf8" },
);
assert.equal(result.status, 0, result.stderr);
const evidence = path.join(root, "runtime-work/editorial-10");
await fs.mkdir(evidence, { recursive: true });
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".md": "text/plain",
};
const server = http.createServer(async (req, res) => {
  try {
    let name = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    if (name.endsWith("/")) name += "index.html";
    const file = path.resolve(output, "." + name);
    if (!file.startsWith(output + path.sep))
      throw Error("outside public package");
    const bytes = await fs.readFile(file);
    res.writeHead(200, {
      "Content-Type": types[path.extname(file)] || "application/octet-stream",
    });
    res.end(bytes);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}/editorial-preview/`;
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : {}),
});
const checks = [],
  errors = [];
const check = (name) => {
  checks.push(name);
  console.log("PASS", name);
};
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
});
const page = await context.newPage();
page.on("pageerror", (e) => errors.push(e.message));
page.on("response", (r) => {
  if (r.status() >= 400 && !r.url().endsWith("favicon.ico"))
    errors.push(`${r.status()} ${r.url()}`);
});
try {
  await page.goto(base);
  await page.locator("#collection .frag").last().waitFor();
  await page.waitForFunction(
    () =>
      document.getElementById("status").hidden &&
      !document.getElementById("spin-wheel").disabled,
  );
  assert.equal(await page.locator("#collection .frag").count(), 8);
  assert.deepEqual(
    await page
      .locator("#home > section")
      .evaluateAll((els) => els.map((e) => e.id || e.className)),
    ["mast", "explore", "issue", "archive"],
  );
  check(
    "Home hierarchy, eight essays and ten public Sparks load from the allowlisted package",
  );
  assert.equal(
    await page.evaluate(() => scrollY),
    0,
    "Initial publication opens at its masthead",
  );
  await page.screenshot({ path: path.join(evidence, "desktop.png") });
  await page.screenshot({
    path: path.join(evidence, "full-home.png"),
    fullPage: true,
  });
  await page.locator("#feature-next").click();
  assert.match(
    await page.locator("#featured-question").innerText(),
    /数字身体/,
  );
  await page.locator("#feature-follow").click();
  await page.locator("#feature-detail").waitFor({ state: "visible" });
  await page
    .locator("#featured")
    .screenshot({ path: path.join(evidence, "connection.png") });
  check(
    "Connection controls update materials, citation and hypothesis together",
  );
  const before = await page.locator("#spark-meta").innerText();
  await page.locator("#spark-next").click();
  await page.waitForFunction(
    (before) => document.getElementById("spark-meta").textContent !== before,
    before,
  );
  assert.notEqual(await page.locator("#spark-meta").innerText(), before);
  await page.locator("#spark-previous").click();
  assert.equal(await page.locator("#spark-meta").innerText(), before);
  await page.locator("#spark-recompose").click();
  await page.locator("#connection").waitFor({ state: "visible" });
  check("Spark draw, history and source-linked connection work");
  await page.goto(base + "#explore");
  await page.locator("#spin-wheel").focus();
  await page.keyboard.press("Home");
  await page.waitForFunction(
    () => document.getElementById("spin-wheel").dataset.sector === "0",
  );
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction(() =>
    document.getElementById("spark-meta").textContent.startsWith("#002"),
  );
  assert.equal(
    await page.locator("#spin-wheel").getAttribute("data-sector"),
    "1",
  );
  assert.equal(await page.locator("#stage").getAttribute("data-chapter"), "5");
  assert.match(
    await page.locator("#headline").innerText(),
    /建筑、绘图与造世界/,
  );
  const dialBox = await page.locator("#spin-wheel svg").boundingBox();
  const cx = dialBox.x + dialBox.width / 2,
    cy = dialBox.y + dialBox.height / 2,
    rad = dialBox.width * 0.36;
  await page.mouse.move(cx + rad, cy);
  await page.mouse.down();
  await page.mouse.move(cx, cy - rad, { steps: 15 });
  await page.mouse.up();
  const selectedSector = Number(
    await page.locator("#spin-wheel").getAttribute("data-sector"),
  );
  await page.waitForFunction(
    (index) =>
      document
        .getElementById("spark-meta")
        .textContent.startsWith("#" + String(index + 1).padStart(3, "0")),
    selectedSector,
  );
  assert.equal(
    await page.locator("#dial-picked").textContent(),
    String(selectedSector + 1).padStart(2, "0"),
  );
  const detent = await page.locator("#spin-wheel").evaluate((wheel) => {
    const sector = Number(wheel.dataset.sector);
    const line = wheel.querySelector(
      `#wheel-rotor [data-sector="${sector}"] line`,
    );
    const tip = new DOMPoint(
      Number(line.getAttribute("x2")),
      Number(line.getAttribute("y2")),
    ).matrixTransform(line.getScreenCTM());
    const center = new DOMPoint(120, 120).matrixTransform(
      wheel.querySelector("svg").getScreenCTM(),
    );
    return { dx: tip.x - center.x, dy: tip.y - center.y };
  });
  assert(
    Math.abs(detent.dx) < 1 && detent.dy < 0,
    "The actual rendered selected spoke must meet the fixed top pointer",
  );
  // Default observation is unambiguous: one visible source, four named selectors.
  assert.equal(
    await page.locator("#desk-world .desk-object:visible").count(),
    1,
  );
  assert.equal(await page.locator("[data-pick]").count(), 4);
  await page.locator('[data-pick="frame"]').click();
  assert.match(await page.locator("#desk-focus-name").innerText(), /绘图/);
  assert.equal(
    await page.locator('[data-pick="frame"]').getAttribute("aria-pressed"),
    "true",
  );
  assert.equal(
    await page.locator("#desk-world .desk-object:visible").count(),
    1,
  );
  const frame = page.locator('#desk-world [data-material="frame"]');
  await frame.scrollIntoViewIfNeeded();
  const frameBox = await frame.boundingBox();
  const frameStyle = await frame.getAttribute("style");
  await page.mouse.move(
    frameBox.x + frameBox.width * 0.4,
    frameBox.y + frameBox.height * 0.8,
  );
  await page.mouse.down();
  await page.mouse.move(
    frameBox.x + frameBox.width * 0.4 + 34,
    frameBox.y + frameBox.height * 0.8 - 22,
    { steps: 10 },
  );
  await page.mouse.up();
  assert.notEqual(await frame.getAttribute("style"), frameStyle);
  const fragmentBefore = await page.locator("#spark-meta").innerText();
  const map = page.locator('#desk-world [data-material="map"]');
  const poseBefore = await map.getAttribute("style");
  await page.locator('[data-pick="map"]').click();
  assert.equal(
    await page.locator('[data-pick="map"]').getAttribute("aria-pressed"),
    "true",
  );
  await map.focus();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("r");
  assert.notEqual(await map.getAttribute("style"), poseBefore);
  const matrix = await map.getAttribute("style");
  assert.equal(
    await page
      .locator('#lens-world [data-material="map"]')
      .getAttribute("style"),
    matrix,
  );
  const thread = await page.locator("#desk-threads").getAttribute("d");
  await page.keyboard.press("ArrowDown");
  assert.notEqual(
    await page.locator("#desk-threads").getAttribute("d"),
    thread,
  );
  await page.locator("#desk-recompose").click();
  assert.equal(
    await page.locator("#stage").getAttribute("data-composition"),
    "1",
  );
  assert.equal(await page.locator("#spark-meta").innerText(), fragmentBefore);
  assert.equal(
    await page.locator("#desk-world .desk-object:visible").count(),
    4,
  );
  assert.equal(
    await page.locator("#desk-recompose").getAttribute("aria-pressed"),
    "true",
  );
  const boxes = await page
    .locator("#desk-world .desk-object")
    .evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { left: r.left, right: r.right };
      }),
    );
  for (let i = 1; i < boxes.length; i++)
    assert(
      boxes[i - 1].right < boxes[i].left,
      "Comparison starts with distinct, nonoverlapping materials",
    );
  await page.screenshot({ path: path.join(evidence, "comparison.png") });
  await page.locator("#reset").click();
  assert.equal(
    await page.locator("#stage").getAttribute("data-composition"),
    "0",
  );
  check(
    "Dial sector selects the actual Spark and article; dragging/rotation, shared lens geometry, explicit single/comparison modes retain source identity",
  );
  const chapters = JSON.parse(
    await fs.readFile(path.join(root, "exports/graybox/content.json"), "utf8"),
  ).chapters;
  for (const d of chapters) {
    await page.goto(base + "#" + d.id);
    await page.locator("#reading").waitFor({ state: "visible" });
    assert.equal(await page.locator("#reading-title").innerText(), d.title);
    const expected = await page.evaluate((html) => {
      const t = document.createElement("template");
      t.innerHTML = html;
      return [...t.content.querySelectorAll("p,h2")].map((e) => e.textContent);
    }, d.bodyHtml);
    const actual = await page.locator("#prose").innerText();
    for (const text of expected)
      assert(
        actual.includes(text),
        `Missing original prose in ${d.id}: ${text.slice(0, 30)}`,
      );
    assert.match(
      await page.locator("#essay-source").getAttribute("href"),
      /github.com\/PseudoPau\/Spark\/blob\/main\/writings/,
    );
    assert.equal(
      await page.locator("#read-toc a").count(),
      (await page.locator("#prose h2,#prose h3").count()) +
        ((await page.locator("#essay-visual").isVisible()) ? 1 : 0),
    );
  }
  check(
    "All eight direct article routes retain complete prose, section navigation and canonical source links",
  );
  for (const id of ["chapter-01", "chapter-04", "chapter-05"]) {
    await page.goto(base + "#" + id);
    await page.locator(".diagram-controls button").last().waitFor();
    const before = await page.locator(".diagram-canvas").innerHTML();
    await page.locator(".diagram-controls button").last().click();
    assert.notEqual(await page.locator(".diagram-canvas").innerHTML(), before);
    assert.equal(
      await page
        .locator(".diagram-controls button")
        .last()
        .getAttribute("aria-pressed"),
      "true",
    );
    await page.locator(".diagram-controls button").first().focus();
    await page.keyboard.press("Enter");
    assert.equal(
      await page
        .locator(".diagram-controls button")
        .first()
        .getAttribute("aria-pressed"),
      "true",
    );
    assert.match(await page.locator(".diagram-citation").innerText(), /依据/);
  }
  check(
    "Three original diagrams switch geometry by pointer and keyboard, with explicit citations",
  );
  await page.locator("#essay-visual").scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(evidence, "diagram.png") });
  await page.goto(base + "#chapter-04/section-4");
  await page.locator("#reading").waitFor({ state: "visible" });
  await page.waitForFunction(
    () =>
      Math.abs(
        document.getElementById("section-4").getBoundingClientRect().top - 24,
      ) < 50,
  );
  assert.equal(await page.locator("#prose figure figcaption").count(), 1);
  await page.locator("#prose img").scrollIntoViewIfNeeded();
  await page.waitForFunction(() =>
    [...document.querySelectorAll("#prose img")].every(
      (i) => i.complete && i.naturalWidth > 0,
    ),
  );
  check(
    "Section deep link scrolls correctly; original image loads with its attached caption",
  );
  await page.goto(base + "#chapter-04");
  await page.locator("#reading-title").waitFor({ state: "visible" });
  await page.waitForFunction(() => scrollY < 10);
  await page.screenshot({ path: path.join(evidence, "reader.png") });
  await page.goto(base + "#preface");
  await page.locator("#reading-title").waitFor({ state: "visible" });
  assert.match(await page.locator("#reading-title").innerText(), /序言/);
  await page.locator('#prose a[href="#chapter-01"]').click();
  await page.waitForURL("**/#chapter-01");
  await page.locator("#read-prev").click();
  await page.waitForURL("**/#preface");
  await page.locator("#read-next").click();
  await page.waitForURL("**/#chapter-01");
  check(
    "Preface shares article format and links to essays; continuous reading includes the preface",
  );
  await page.locator("#reading-index").click();
  await page.waitForURL("**/#contents");
  await page.locator("#collection").waitFor({ state: "visible" });
  await page.locator("#compose").click();
  assert.equal(
    await page.locator("#collection").getAttribute("data-view"),
    "spread",
  );
  await page.locator("#compose").click();
  await page.goto(base + "#explore");
  await page.locator("#lens").focus();
  await page.keyboard.press("ArrowLeft");
  assert.match(await page.locator("#lens-position").innerText(), /X 67/);
  await page.keyboard.press("Enter");
  assert.match(await page.locator("#lens-position").innerText(), /X 72/);
  await page.locator("#collection .frag").nth(2).scrollIntoViewIfNeeded();
  const returnY = await page.evaluate(() => scrollY);
  await page.locator("#collection .frag").nth(2).click();
  await page.locator("#reading").waitFor({ state: "visible" });
  await page.locator("#back").click();
  await page.locator("#home").waitFor({ state: "visible" });
  assert(
    Math.abs((await page.evaluate(() => scrollY)) - returnY) < 200,
    `returned ${await page.evaluate(() => scrollY)} expected ${returnY}`,
  );
  check(
    "Index/grid, front-page lens keyboard input, return scroll and focus remain usable",
  );
  await page.goto(base + "#chapter-03");
  await page.locator("#reading").waitFor({ state: "visible" });
  await page.locator("#read-next").click();
  await page.waitForURL("**/#chapter-04");
  await page.goBack();
  await page.locator("#reading-title").waitFor({ state: "visible" });
  assert.equal(
    await page.locator("#reading-title").innerText(),
    chapters[2].title,
  );
  check("Browser history restores the previous essay");
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    for (const hash of ["#home", "#chapter-04", "#preface"]) {
      await page.goto(base + hash);
      await page.waitForFunction(
        () => document.getElementById("status").hidden,
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        `Horizontal overflow ${width} ${hash}`,
      );
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + "#home");
  await page.locator("#home").waitFor({ state: "visible" });
  await page.screenshot({ path: path.join(evidence, "mobile.png") });
  await page.screenshot({
    path: path.join(evidence, "full-mobile.png"),
    fullPage: true,
  });
  await page.goto(base + "#chapter-04");
  await page.locator("#reading").waitFor({ state: "visible" });
  await page.screenshot({ path: path.join(evidence, "mobile-reader.png") });
  assert.equal(
    await page
      .locator(".star")
      .evaluate((e) => getComputedStyle(e).animationName),
    "none",
  );
  check(
    "320/390/768 layouts have no horizontal overflow; reduced-motion disables decorative animation",
  );
  const touchContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  const touchPage = await touchContext.newPage();
  touchPage.on("pageerror", (e) => errors.push(e.message));
  await touchPage.goto(base + "#explore");
  await touchPage.waitForFunction(
    () => !document.getElementById("spin-wheel").disabled,
  );
  await touchPage.locator("#lens").scrollIntoViewIfNeeded();
  const lensBox = await touchPage.locator("#lens").boundingBox();
  const initialLens = await touchPage.locator("#lens-position").innerText();
  const session = await touchContext.newCDPSession(touchPage);
  const tx = lensBox.x + lensBox.width / 2,
    ty = lensBox.y + lensBox.height / 2;
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: tx, y: ty }],
  });
  for (let i = 1; i <= 8; i++)
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: tx - i * 5, y: ty - i * 2 }],
    });
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  assert.notEqual(
    await touchPage.locator("#lens-position").innerText(),
    initialLens,
  );
  const touchSpark = await touchPage.locator("#spark-meta").innerText();
  await touchPage.locator("#spin-wheel").tap();
  await touchPage.waitForFunction(
    (before) => document.getElementById("spark-meta").textContent !== before,
    touchSpark,
  );
  await touchPage.locator("#desk-recompose").tap();
  assert.equal(
    await touchPage.locator("#stage").getAttribute("data-composition"),
    "1",
  );
  assert.equal(
    await touchPage.locator("#desk-world .desk-object:visible").count(),
    4,
  );
  await touchPage
    .locator(".optical-desk")
    .screenshot({ path: path.join(evidence, "mobile-comparison.png") });
  await touchContext.close();
  check(
    "Touch-emulated lens drag, dial tap and material recomposition work on a 390px viewport",
  );
  const motionContext = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "no-preference",
    recordVideo: { dir: evidence, size: { width: 1152, height: 800 } },
  });
  const motionPage = await motionContext.newPage();
  motionPage.on("pageerror", (e) => errors.push(e.message));
  await motionPage.goto(base + "#explore");
  await motionPage.waitForFunction(
    () => !document.getElementById("spin-wheel").disabled,
  );
  await motionPage.locator("#spin-wheel").click();
  await motionPage.locator("#stage.is-turning").waitFor();
  assert.match(await motionPage.locator("#spark-meta").innerText(), /#001/);
  await motionPage.waitForFunction(
    () => !document.getElementById("spin-wheel").hasAttribute("aria-busy"),
  );
  assert.doesNotMatch(
    await motionPage.locator("#spark-meta").innerText(),
    /#001/,
  );
  const lens = motionPage.locator("#lens");
  await lens.scrollIntoViewIfNeeded();
  const lb = await lens.boundingBox();
  await motionPage.mouse.move(lb.x + lb.width / 2, lb.y + lb.height / 2);
  await motionPage.mouse.down();
  await motionPage.mouse.move(
    lb.x + lb.width / 2 - 170,
    lb.y + lb.height / 2 - 45,
    { steps: 36 },
  );
  await motionPage.mouse.up();
  await motionPage.locator("#desk-recompose").click();
  await motionPage.waitForTimeout(650);
  await motionPage.locator("#desk-rotate").click();
  await motionPage.waitForTimeout(650);
  const preserved = await motionPage
    .locator('#desk-world [data-material="map"]')
    .getAttribute("style");
  await motionPage.locator("#read").click();
  await motionPage.locator("#reading").waitFor({ state: "visible" });
  await motionPage.locator("#back").click();
  await motionPage.locator("#home").waitFor({ state: "visible" });
  assert.equal(
    await motionPage
      .locator('#desk-world [data-material="map"]')
      .getAttribute("style"),
    preserved,
  );
  await motionPage.screenshot({
    path: path.join(evidence, "desktop-play.png"),
  });
  const movie = motionPage.video();
  await motionContext.close();
  await movie.saveAs(path.join(evidence, "interaction.webm"));
  check(
    "Normal-motion dial commits content at its physical detent; manual composition survives reading and return; actual interaction video recorded",
  );
  const { createSparkServer } = await import("../server.mjs");
  const local = createSparkServer({ port: 0 });
  await new Promise((resolve) => local.server.listen(0, "127.0.0.1", resolve));
  try {
    await page.goto(
      `http://127.0.0.1:${local.server.address().port}/reader/index.html`,
    );
    await page.locator("#reader article").last().waitFor();
    assert.equal(await page.locator("#reader article").count(), 8);
    assert.equal(
      await page.locator("#reader .prose figure figcaption").count(),
      1,
    );
    assert.equal(
      await page
        .locator(".prose")
        .first()
        .evaluate((e) => getComputedStyle(e).fontSize),
      "17px",
    );
    check(
      "Local export reader loads eight articles with shared typography and an attached original caption",
    );
  } finally {
    await local.close();
  }
  const all = await page
    .locator("[id]")
    .evaluateAll((els) => els.map((e) => e.id));
  assert.equal(new Set(all).size, all.length, "Duplicate HTML IDs");
  assert.deepEqual(errors, []);
  check("No duplicate IDs, browser exceptions or failed publication resources");
  await fs.writeFile(
    path.join(evidence, "report.json"),
    JSON.stringify(
      { date: "2026-12-09", browser: await browser.version(), checks, errors },
      null,
      2,
    ) + "\n",
  );
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
  await fs.rm(work, { recursive: true, force: true });
}
