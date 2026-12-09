"use strict";
import { renderDiagram, manuscripts } from "./reading-diagrams.js";
import { createSparkDial } from "./optical-desk.js";
let dial = null;
let homeChapter = 0;
const $ = (id) => document.getElementById(id);
const exportURL = new URL("../exports/graybox/content.json", location.href);
const assetBase = new URL("./", exportURL);
const pad = (n) => String(n).padStart(2, "0");
let chapters = [],
  cur = 0,
  x = 72,
  y = 45,
  drag = false,
  homeScroll = 0,
  mode = "spread",
  readingOpen = false,
  returnTarget = null;
// Only break positions are authored; every character comes from the current exported title.
const titleBreaks = [[3, 6], [5, 9], [4], [2], [3, 6], [3], [6, 11], [3, 6]];
const stage = $("stage"),
  lens = $("lens");
let preface = null,
  activeDocument = null,
  tocObserver = null,
  restoreHomePosition = false;
const narrowReading = matchMedia("(max-width:700px)");
const tocDisclosure = document.querySelector(".toc-disclosure");
tocDisclosure.open = !narrowReading.matches;
narrowReading.addEventListener("change", (e) => {
  tocDisclosure.open = !e.matches;
});
function place() {
  stage.style.setProperty("--x", x + "%");
  stage.style.setProperty("--y", y + "%");
  $("lens-position").textContent =
    "X " + pad(Math.round(x)) + " / Y " + pad(Math.round(y));
}
function reset() {
  x = 72;
  y = 45;
  place();
}
function select(i) {
  cur = (i + chapters.length) % chapters.length;
  const d = chapters[cur];
  $("headline").replaceChildren();
  const titleCharacters = [...d.title];
  titleCharacters.forEach((character, index) => {
    if ((titleBreaks[cur] || []).includes(index))
      $("headline").append(document.createElement("br"));
    $("headline").append(document.createTextNode(character));
  });
  $("alt").textContent = d.question;
  $("question-line").textContent = d.title + " — " + d.question;
  $("fig").textContent = "FIG. " + pad(cur + 1) + " / " + pad(chapters.length);
  $("count").textContent = pad(cur + 1) + "/" + pad(chapters.length);
  document.querySelectorAll(".frag").forEach((b, i) => {
    b.classList.toggle("selected", i === cur);
    b.setAttribute("aria-pressed", String(i === cur));
  });
  stage.dataset.chapter = String(cur + 1);
}
function renderRead(d = chapters[cur]) {
  if (sparkCurrent >= 0) dial?.syncSector(sparkCurrent);
  activeDocument = d;
  document.title = d.title + " — Spark";
  $("reading-group").textContent = d.group || "GRAYBOX / 序言";
  $("progress").hidden = false;
  $("reading-no").textContent =
    d.id === "preface"
      ? "PREFACE"
      : "ESSAY " + pad(cur + 1) + " / " + pad(chapters.length);
  $("reading-title").textContent = d.title;
  $("reading-question").textContent = d.question;
  const t = document.createElement("template");
  t.innerHTML = d.bodyHtml;
  const allowed = new Set([
    "P",
    "H2",
    "H3",
    "H4",
    "EM",
    "STRONG",
    "B",
    "I",
    "UL",
    "OL",
    "LI",
    "BLOCKQUOTE",
    "FIGURE",
    "FIGCAPTION",
    "IMG",
    "A",
    "BR",
    "HR",
    "CODE",
    "PRE",
    "TABLE",
    "THEAD",
    "TBODY",
    "TR",
    "TH",
    "TD",
    "SUP",
    "SUB",
  ]);
  for (const el of [...t.content.querySelectorAll("*")]) {
    if (!allowed.has(el.tagName)) {
      el.remove();
      continue;
    }
    for (const a of [...el.attributes]) {
      if (
        ![
          "href",
          "src",
          "alt",
          "title",
          "loading",
          "decoding",
          "class",
        ].includes(a.name)
      )
        el.removeAttribute(a.name);
    }
    for (const attr of ["href", "src"]) {
      if (!el.hasAttribute(attr)) continue;
      if (attr === "href" && el.getAttribute(attr).startsWith("#")) continue;
      try {
        const u = new URL(el.getAttribute(attr), assetBase);
        if (
          !["http:", "https:"].includes(u.protocol) ||
          (attr === "src" &&
            (u.origin !== assetBase.origin ||
              !u.pathname.startsWith(assetBase.pathname + "assets/")))
        )
          el.removeAttribute(attr);
        else el.setAttribute(attr, u.href);
      } catch {
        el.removeAttribute(attr);
      }
    }
  }

  $("prose").replaceChildren(t.content);
  // Original captions stay with their original image, not in the editorial supplement.
  for (const figure of $("prose").querySelectorAll("figure")) {
    const next = figure.nextElementSibling;
    if (
      next?.tagName === "P" &&
      next.children.length === 1 &&
      next.firstElementChild.tagName === "EM"
    ) {
      const caption = document.createElement("figcaption");
      caption.textContent = next.textContent;
      const credit = document.createElement("span");
      credit.textContent = " 来源：Spark / Graybox 第四篇原稿配图。";
      caption.append(credit);
      figure.append(caption);
      next.remove();
    }
  }
  const words = $("prose").textContent.replace(/\s/g, "").length;
  $("reading-time").textContent =
    "约 " + Math.max(1, Math.ceil(words / 420)) + " 分钟";
  const sourcePath = d.id === "preface" ? "00-preface.md" : manuscripts[cur];
  $("essay-source").href =
    "https://github.com/PseudoPau/Spark/blob/main/writings/graybox/" +
    sourcePath;
  $("essay-credit").textContent =
    "Spark · Graybox / " +
    (d.id === "preface"
      ? "序言与目录"
      : "第 " + pad(cur + 1) + " 篇 · " + d.title) +
    "。正文来自已发布原稿。";
  const supplement = $("essay-visual");
  supplement.replaceChildren();
  supplement.hidden = true;
  renderDiagram(supplement, d.id, $("essay-source").href);
  buildToc(d);
  const isPreface = d.id === "preface";
  $("read-prev").disabled = false;
  $("read-prev").hidden = isPreface;
  $("read-prev").textContent =
    cur === 0 ? "← 序言" : "← " + chapters[Math.max(0, cur - 1)].title;
  $("read-next").disabled = !isPreface && cur === chapters.length - 1;
  $("read-next").textContent =
    !isPreface && cur === chapters.length - 1
      ? "已读至最后一篇"
      : (isPreface
          ? chapters[0].title
          : chapters[Math.min(cur + 1, chapters.length - 1)].title) + " →";
  $("home").hidden = true;
  $("reading").hidden = false;
  readingOpen = true;
  window.scrollTo(0, 0);
  $("reading-title").focus({ preventScroll: true });
  updateProgress();
}

function buildToc(d) {
  tocObserver?.disconnect();
  const nav = $("read-toc");
  nav.replaceChildren();
  const headings = [...$("prose").querySelectorAll("h2,h3")];
  if (!$("essay-visual").hidden)
    headings.push($("essay-visual").querySelector("h2"));
  for (const [i, h] of headings.entries()) {
    h.id = "section-" + (i + 1);
    h.tabIndex = -1;
    const a = document.createElement("a");
    a.href = "#" + d.id + "/" + h.id;
    a.textContent = h.textContent;
    nav.append(a);
  }
  if (!headings.length) nav.textContent = "完整阅读";
  tocObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((x) => x.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!visible) return;
      for (const a of nav.children)
        a.toggleAttribute(
          "data-current",
          a.hash.endsWith("/" + visible.target.id),
        );
      for (const a of nav.children) {
        if (a.hasAttribute("data-current"))
          a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      }
    },
    { rootMargin: "0px 0px -60% 0px" },
  );
  headings.forEach((h) => tocObserver.observe(h));
}

function showPreface() {
  if (!preface) return;
  if (!readingOpen) {
    homeScroll = window.scrollY;
    returnTarget = document.activeElement;
  }
  renderRead(preface);
}

async function loadPreface() {
  const response = await fetch(new URL("writings/00-preface.md", assetBase));
  if (!response.ok) throw Error("Preface HTTP " + response.status);
  const markdown = await response.text();
  const body = document.createElement("div");
  for (const block of markdown
    .trim()
    .split(/\n\s*\n/)
    .slice(1)) {
    const match = /^(#{2,4}) (.+)$/.exec(block);
    const element = document.createElement(match ? "h" + match[1].length : "p");
    element.textContent = match ? match[2] : block;
    if (match?.[1] === "####") {
      const n = /^(\d{2})/.exec(match[2]);
      if (n) {
        const a = document.createElement("a");
        a.href = "#chapter-" + n[1];
        a.textContent = match[2];
        element.replaceChildren(a);
      }
    }
    body.append(element);
  }
  preface = {
    id: "preface",
    title: "Graybox · 序言与阅读索引",
    question: "关于观看、替身、表征与造世界",
    group: "ISSUE 001 / GRAYBOX",
    bodyHtml: body.innerHTML,
  };
}
function read(i = cur) {
  const index = (i + chapters.length) % chapters.length;
  if (!readingOpen) {
    homeScroll = window.scrollY;
    returnTarget = document.activeElement;
    homeChapter = cur;
  }
  const hash = "#" + chapters[index].id;
  if (location.hash === hash) {
    select(index, false);
    renderRead();
  } else location.hash = hash;
}
function home() {
  document.title = "Spark ✳ — Notes, essays & other accidents";
  $("progress").hidden = true;
  if (!readingOpen) {
    $("home").hidden = false;
    return;
  }
  $("reading").hidden = true;
  $("home").hidden = false;
  readingOpen = false;
  select(homeChapter, false);
  window.scrollTo(0, homeScroll);
  (returnTarget && returnTarget.isConnected ? returnTarget : $("read")).focus({
    preventScroll: true,
  });
}
function updateProgress() {
  if (!readingOpen) return;
  const h = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width =
    (h > 0 ? Math.min(100, Math.max(0, (scrollY / h) * 100)) : 100) + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
function route() {
  const [documentId, section] = location.hash.slice(1).split("/");
  const i = chapters.findIndex((d) => d.id === documentId);
  if (i >= 0 || documentId === "preface") {
    if (!readingOpen) {
      homeScroll = window.scrollY;
      returnTarget = document.activeElement;
      homeChapter = cur;
    }
    if (activeDocument?.id !== documentId || !readingOpen) {
      if (i >= 0) {
        select(i, false);
        renderRead();
      } else showPreface();
    }
    if (!section) window.scrollTo(0, 0);
    if (section && /^section-\d+$/.test(section))
      document.getElementById(section)?.scrollIntoView({ block: "start" });
    return;
  }
  home();
  const h = location.hash;
  if (["#archive", "#colophon", "#method"].includes(h)) {
    // Retired process routes return home; no hidden source/process module survives.
    history.replaceState(null, "", "#home");
    showPanel("issue", false);
    window.scrollTo(0, 0);
    return;
  }
  if ((h === "#home" || !h) && !restoreHomePosition) {
    showPanel("issue", false);
    window.scrollTo(0, 0);
  }
  restoreHomePosition = false;
  const destinations = {
    "#contents": "issue",
    "#issue": "issue",
    "#spark-machine": "spark-machine",
    "#sparks": "spark-machine",
    "#featured": "featured",
    "#artifact": "artifact",
  };
  if (destinations[h]) {
    showPanel(destinations[h]);
    if (h === "#sparks") {
      openArchive(true);
      $("spark-archive").scrollIntoView({ block: "start" });
    }
  } else if (["#explore", "#making"].includes(h)) {
    $("explore").scrollIntoView({ block: "start" });
  } else if (h.startsWith("#spark-")) {
    const j = sparks.findIndex((d) => "#" + d.id === h);
    if (j >= 0) {
      showPanel("spark-machine");
      showSpark(j, true);
    }
  }
}
const panelIds = ["issue", "spark-machine", "featured", "artifact"];
function showPanel(id, scroll = true) {
  for (const panelId of panelIds) {
    const active = panelId === id;
    $(panelId).hidden = !active;
    const tab = $("tab-" + panelId);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  $("browse").dataset.panel = id;
  if (scroll) $("browse").scrollIntoView({ block: "start" });
}
for (const tab of document.querySelectorAll(".browse-tabs [role=tab]")) {
  tab.addEventListener("click", (e) => {
    // Same-hash activation still selects and scrolls the panel.
    if (location.hash === tab.hash) {
      e.preventDefault();
      showPanel(tab.getAttribute("aria-controls"));
    }
  });
  tab.addEventListener("keydown", (e) => {
    if (e.key === " ") {
      e.preventDefault();
      tab.click();
      return;
    }
    const tabs = [...document.querySelectorAll(".browse-tabs [role=tab]")];
    const current = tabs.indexOf(tab);
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? tabs.length - 1
          : e.key === "ArrowRight"
            ? (current + 1) % tabs.length
            : e.key === "ArrowLeft"
              ? (current - 1 + tabs.length) % tabs.length
              : null;
    if (next === null) return;
    e.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  });
}
function setMode(v) {
  mode = v;
  $("collection").dataset.view = mode;
  $("compose").setAttribute("aria-pressed", String(mode === "spread"));
  $("compose").textContent = mode === "index" ? "网格视图 ↗" : "列表视图 ↗";
}
$("prev").onclick = () => select(cur - 1);
$("next").onclick = () => select(cur + 1);
$("read").onclick = () => read();
$("reset").onclick = reset;
$("back").onclick = () => {
  restoreHomePosition = true;
  location.hash = "home";
};
$("read-prev").onclick = () => {
  if (cur === 0) location.hash = "preface";
  else read(cur - 1);
};
$("read-next").onclick = () =>
  read(activeDocument?.id === "preface" ? 0 : cur + 1);
$("compose").onclick = () => setMode(mode === "spread" ? "index" : "spread");
function showIndex(e) {
  if (e) e.preventDefault();
  if (location.hash === "#contents") showPanel("issue");
  else location.hash = "contents";
}
$("index").onclick = showIndex;
$("reading-index").onclick = showIndex;
$("preface-original").href = new URL("writings/00-preface.md", assetBase).href;
$("pause").onclick = () => {
  const p = document.body.classList.toggle("paused");
  $("pause").textContent = p ? "PLAY" : "PAUSE";
  $("pause").setAttribute("aria-label", p ? "播放动态" : "暂停动态");
  $("pause").setAttribute("aria-pressed", String(p));
};
lens.addEventListener("pointerdown", (e) => {
  drag = true;
  stage.classList.add("dragging");
  lens.setPointerCapture(e.pointerId);
});
lens.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const r = stage.getBoundingClientRect();
  x = Math.max(5, Math.min(95, ((e.clientX - r.left) / r.width) * 100));
  y = Math.max(5, Math.min(95, ((e.clientY - r.top) / r.height) * 100));
  place();
});
["pointerup", "pointercancel", "lostpointercapture"].forEach((n) =>
  lens.addEventListener(n, () => {
    drag = false;
    stage.classList.remove("dragging");
  }),
);
lens.addEventListener("keydown", (e) => {
  const d = {
    ArrowLeft: [-5, 0],
    ArrowRight: [5, 0],
    ArrowUp: [0, -5],
    ArrowDown: [0, 5],
  }[e.key];
  if (d) {
    e.preventDefault();
    x = Math.max(5, Math.min(95, x + d[0]));
    y = Math.max(5, Math.min(95, y + d[1]));
    place();
  } else if (e.key === "Enter") {
    reset();
  }
});
const featureEntries = [
  {
    a: "CREATE JUNIOR",
    aText: "制作的门槛正在降低。",
    aLink: "spark-001",
    b: "GRAYBOX",
    bText: "创作者也在被创造。",
    bLink: "chapter-01",
    bNote: "ESSAY 01 / 阅读原稿 ↗",
    q: "当制作变得廉价，什么变得昂贵？",
    summary: "或许真正昂贵的，正在从制作转向判断。",
    hypothesis:
      "假说：AI 降低制作成本的同时，也可能让错误的判断更容易被迅速实现。",
    counter:
      "反例：快速原型本身也能帮助人发现错误。什么样的生成过程提高了判断质量，什么样的过程只是在替代判断？",
    diagram: "chair",
  },
  {
    a: "SPATIAL CANVAS",
    aText: "浏览的痕迹也可以被重新使用。",
    aLink: "spark-004",
    b: "GRAYBOX",
    bText: "无法切除的替身。",
    bLink: "chapter-03",
    bNote: "ESSAY 03 / 阅读原稿 ↗",
    q: "浏览历史是不是一种数字身体？",
    summary: "一段探索结束之后，它留下的结构是否仍在替我们发生作用？",
    hypothesis: "假说：浏览痕迹不仅记录过去，也可以成为下一次探索的起点。",
    counter:
      "反例：记录只保存了部分行为，并不等于认知。哪些痕迹值得保留，哪些应该允许被遗忘？",
    diagram: "network",
  },
  {
    a: "ATLAS",
    aText: "有时候，迷路本身就是体验。",
    aLink: "spark-003",
    b: "SITESCOUT",
    bText: "探索也需要降低不确定性。",
    bLink: "spark-005",
    bNote: "SPARK 005 / 查看相关材料 ↗",
    q: "为什么有些探索需要迷路，而有些不能？",
    summary: "同一种空间探索机制，在不同的决策情境里可能具有相反的价值。",
    hypothesis:
      "假说：偶然性只有在试错代价可承受时，才更容易成为一种体验价值。",
    counter:
      "反例：过早消除不确定性也可能让选址者错过更好的选择。如何在探索自由与决策风险之间建立边界？",
    diagram: "routes",
  },
];
let featureIndex = 0;
const chairDiagram = $("feature-figure").innerHTML;
const featureDiagrams = {
  chair: chairDiagram,
  network:
    '<svg viewBox="0 0 300 150" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M35 28L150 76 260 32M150 76L224 130M150 76L68 128M68 128L224 130"/><rect x="18" y="15" width="34" height="26"/><rect x="243" y="19" width="34" height="26"/><rect x="51" y="115" width="34" height="26"/><rect x="207" y="117" width="34" height="26"/></g><circle cx="150" cy="76" r="13" fill="#ff4e27"/></svg>',
  routes:
    '<svg viewBox="0 0 300 150" aria-hidden="true"><g stroke="currentColor" fill="none" stroke-width="1.5"><path d="M20 124H280M20 24H280M40 15V137M130 15V137M220 15V137" opacity=".3"/><path d="M40 124L130 124 130 24 220 24" stroke-dasharray="6 4"/><path d="M40 124L40 75 220 75 220 24" stroke="#ff4e27" stroke-width="3"/></g><circle cx="40" cy="124" r="6" fill="currentColor"/><circle cx="220" cy="24" r="7" fill="#d7f746" stroke="currentColor"/></svg>',
};
function showFeature(i) {
  featureIndex = (i + featureEntries.length) % featureEntries.length;
  const d = featureEntries[featureIndex];
  document.querySelector(".feature-layout").dataset.pair = String(featureIndex);
  $("feature-number").textContent =
    "EDITORIAL PROPOSAL / " + String(featureIndex + 1).padStart(3, "0");
  $("feature-citation").href = "#" + d.bLink;
  $("feature-citation").textContent =
    featureIndex === 2
      ? "依据：Atlas × SiteScout 编辑整理"
      : "依据：Graybox 第 " +
        (featureIndex === 0 ? "一" : "三") +
        " 篇及相关项目编辑整理";
  $("feature-count").textContent =
    pad(featureIndex + 1) + " / " + pad(featureEntries.length);
  $("feature-a-label").textContent = "MATERIAL A / " + d.a;
  $("feature-a-text").textContent = d.aText;
  $("feature-a-link").href = "#" + d.aLink;
  $("feature-b-label").textContent = "MATERIAL B / " + d.b;
  $("feature-b-text").textContent = d.bText;
  $("feature-b-link").href = "#" + d.bLink;
  $("feature-b-note").textContent = d.bNote;
  $("feature-figure").innerHTML = featureDiagrams[d.diagram];
  $("featured-question").textContent = d.q;
  $("feature-summary").textContent = d.summary;
  $("feature-hypothesis").textContent = d.hypothesis;
  $("feature-counter").textContent = d.counter;
  $("feature-result").dataset.tone = String(featureIndex);
  $("feature-detail").hidden = true;
  $("feature-follow").setAttribute("aria-expanded", "false");
}
$("feature-prev").onclick = () => showFeature(featureIndex - 1);
$("feature-next").onclick = () => showFeature(featureIndex + 1);
$("feature-follow").onclick = () => {
  const open = $("feature-detail").hidden;
  $("feature-detail").hidden = !open;
  $("feature-follow").setAttribute("aria-expanded", String(open));
};
showFeature(0);

let sparks = [],
  sparkCurrent = -1,
  draws = 0,
  bag = [],
  sparkHistory = [];
const originLabel = {
  editorial: "基于既有项目与讨论的编辑整理",
  proposal: "AI 编辑新提议 · 非作者原话",
  quote: "作者原文摘录",
};
function openArchive(open) {
  $("spark-archive").hidden = !open;
  $("all-sparks").setAttribute("aria-expanded", String(open));
  $("all-sparks").textContent = open ? "收起索引 ↑" : "全部 10 条 ↗";
}
function showSpark(i, record = false) {
  if (i < 0 || i >= sparks.length) return;
  const d = sparks[i];
  sparkCurrent = i;
  if (record && sparkHistory.at(-1) !== i) sparkHistory.push(i);
  $("spark-meta").textContent = "#" + d.id.slice(6) + " / " + d.type;
  $("spark-section-title").textContent = d.title;
  $("spark-body").textContent = d.body;
  $("spark-source").textContent = d.source + " · " + originLabel[d.origin];
  $("spark-direct").href = "#" + d.chapter;
  $("spark-card").dataset.tone = String(i % 3);
  $("connection-question").textContent = d.question;
  const c = chapters.find((c) => c.id === d.chapter);
  $("connection-link").href = "#" + d.chapter;
  $("connection-link").textContent =
    "关联原稿 / " + (c?.title || d.chapter) + " ↗";
  $("spark-previous").disabled = sparkHistory.length < 2;
  $("connection").hidden = true;
  $("spark-recompose").setAttribute("aria-expanded", "false");
  const chapterIndex = chapters.findIndex((c) => c.id === d.chapter);
  if (chapterIndex >= 0) select(chapterIndex);
  dial?.syncSector(i);
}
function drawSpark() {
  if (!sparks.length) return;
  if (!bag.length) {
    bag = sparks.map((_, i) => i).filter((i) => i !== sparkCurrent);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
  }
  const i = bag.pop();
  if (i === undefined) return;
  dial?.spinTo(i, 2);
}
function renderSparkList() {
  const filter = $("spark-filter").value;
  const list = $("spark-list");
  list.replaceChildren();
  for (const d of sparks.filter((d) => filter === "ALL" || d.type === filter)) {
    const a = document.createElement("a");
    a.className = "spark-row";
    a.href = "#" + d.id;
    const k = document.createElement("small");
    k.textContent = "#" + d.id.slice(6) + " / " + d.type;
    const t = document.createElement("strong");
    t.textContent = d.title;
    const src = document.createElement("span");
    src.textContent = d.source;
    a.append(k, t, src);
    list.append(a);
  }
}
async function initSparks() {
  try {
    const r = await fetch(new URL("sparks.json", location.href));
    if (!r.ok) throw Error("HTTP " + r.status);
    const data = await r.json();
    if (data.schema !== "spark-fragments-v1" || !Array.isArray(data.items))
      throw Error("Invalid Spark fragments");
    sparks = data.items.filter((d) => d.status === "published");
    if (!sparks.length) throw Error("No published fragments");
    for (const type of [...new Set(sparks.map((d) => d.type))].sort()) {
      const o = document.createElement("option");
      o.value = type;
      o.textContent = type;
      $("spark-filter").append(o);
    }
    $("spark-filter").onchange = renderSparkList;
    renderSparkList();
    for (const id of [
      "spin-wheel",
      "spark-next",
      "spark-recompose",
      "all-sparks",
    ])
      $(id).disabled = false;
    dial = createSparkDial({
      items: sparks,
      onSpin: drawSpark,
      onSelect: (i) => {
        draws++;
        $("draw-count").textContent = "DRAW / " + pad(draws);
        showSpark(i, true);
      },
    });
    $("spark-next").onclick = drawSpark;
    $("spark-previous").onclick = () => {
      if (sparkHistory.length < 2) return;
      sparkHistory.pop();
      showSpark(sparkHistory.at(-1));
    };
    $("spark-recompose").onclick = () => {
      const open = $("connection").hidden;
      $("connection").hidden = !open;
      $("spark-recompose").setAttribute("aria-expanded", String(open));
    };
    $("all-sparks").onclick = () => openArchive($("spark-archive").hidden);
    showSpark(0, true);
    place();
  } catch (e) {
    $("spark-error").hidden = false;
    $("spark-error").textContent = "短内容暂时无法加载：" + e.message;
    $("spark-body").textContent = "文集仍然可以正常阅读。";
  }
}
async function init() {
  try {
    const r = await fetch(exportURL);
    if (!r.ok) throw new Error("HTTP " + r.status);
    const data = await r.json();
    if (
      data.schema !== "spark-reader-v1" ||
      !Array.isArray(data.chapters) ||
      !data.chapters.length
    )
      throw new Error("Invalid Spark export");
    chapters = data.chapters;
    $("pieces-total").textContent = pad(chapters.length);
    chapters.forEach((d, i) => {
      const b = document.createElement("button");
      b.dataset.span = String([4, 2, 2, 4, 4, 2, 2, 4][i] || 3);
      b.className = "frag";
      const a = document.createElement("span");
      a.className = "idx";
      const n = document.createElement("span");
      n.textContent = pad(i + 1);
      const arrow = document.createElement("span");
      arrow.textContent = "↗";
      a.append(n, arrow);
      const t = document.createElement("span");
      t.className = "name";
      t.textContent = d.title;
      b.append(a, t);
      b.onclick = () => read(i);
      $("collection").append(b);
    });
    $("status").hidden = true;
    $("home").hidden = false;
    select(0);
    setMode("spread");
    await loadPreface();
    await initSparks();
    route();
    window.addEventListener("hashchange", route);
  } catch (e) {
    $("status").textContent =
      "无法读取公开导出包：" +
      e.message +
      "。请在仓库根目录启动静态 HTTP 服务，再打开 editorial-preview/。";
  }
}
init();
