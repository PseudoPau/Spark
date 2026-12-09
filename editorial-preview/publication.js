"use strict";
import { renderDiagram, manuscripts } from "./reading-diagrams.js";

const $ = (id) => document.getElementById(id);
const exportURL = new URL("../exports/graybox/content.json", location.href);
const assetBase = new URL("./", exportURL);
const pad = (n) => String(n).padStart(2, "0");

let chapters = [],
  sparks = [],
  cur = 0,
  x = 72,
  y = 45,
  mode = "spread",
  readingOpen = false,
  returnView = "home",
  returnScroll = 0,
  activeDocument = null,
  tocObserver = null,
  preface = null;
let sparkQuery = "",
  sparkOrigin = "all",
  sparkLimit = 6,
  sparkOpen = -1;
let sparkMomentBag = [];
let sparkMomentFx = -1;
let sparkMomentTimer = null;

// Only break positions are authored; the cover is fixed to the first essay.
const titleBreaks = [[3, 6], [5, 9], [4], [2], [3, 6], [3], [6, 11], [3, 6]];
const spanPattern = [4, 2, 2, 4, 4, 2, 2, 4];
const originLabel = {
  quote: "原文摘录",
  editorial: "编辑整理",
  proposal: "开放提议",
};
const EVENEEDLE_URL = "https://pseudopau.github.io/Eveneedle/";
const sparkFx = ["fx-rise", "fx-blur", "fx-pop", "fx-shift", "fx-reveal", "fx-flash"];

const stage = $("stage"),
  lens = $("lens");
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
function resetLens() {
  x = 72;
  y = 45;
  place();
}

// ---- Cover story (fixed to essay 01) ----
function renderCover() {
  const d = chapters[0];
  $("headline").replaceChildren();
  [...d.title].forEach((character, index) => {
    if ((titleBreaks[0] || []).includes(index))
      $("headline").append(document.createElement("br"));
    $("headline").append(document.createTextNode(character));
  });
  $("alt").textContent = d.question;
  $("question-line").textContent = d.title + " — " + d.question;
  $("fig").textContent = "FIG. 01 / " + pad(chapters.length);
  place();
}

// ---- Issue directory ----
function renderIssues() {
  $("collection").replaceChildren();
  chapters.forEach((d, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "frag";
    b.dataset.span = String(spanPattern[i] || 3);
    const idx = document.createElement("span");
    idx.className = "idx";
    idx.append(
      document.createTextNode(pad(i + 1)),
      Object.assign(document.createElement("span"), { textContent: "↗" }),
    );
    const name = document.createElement("span");
    name.className = "name";
    name.textContent = d.title;
    const q = document.createElement("span");
    q.className = "frag-question";
    q.textContent = d.question;
    b.append(idx, name, q);
    b.onclick = () => openChapter(i);
    $("collection").append(b);
  });
  setMode(mode);
}
function setMode(v) {
  mode = v;
  $("collection").dataset.view = mode;
  $("compose").setAttribute("aria-pressed", String(mode === "list"));
  $("compose").textContent = mode === "spread" ? "列表视图 ↗" : "网格视图 ↗";
}

// ---- Fragments & excerpts ----
const entryLabel = d => d.status === "archived" ? "已归档" : d.review === "candidate" ? "编辑候选" : originLabel[d.origin];
const filtered = () =>
  sparks
    .map((d, i) => ({ d, i }))
    .filter(
      ({ d }) =>
        d.status === "published" && (sparkOrigin === "all" || d.origin === sparkOrigin) &&
        [d.title, d.body, d.source]
          .join(" ")
          .toLocaleLowerCase()
          .includes(sparkQuery.trim().toLocaleLowerCase()),
    );
function sparkRow(d, i) {
  const el = document.createElement("article");
  el.className = "spark-row";
  const meta = document.createElement("small");
  meta.textContent = d.id.toUpperCase() + " / " + entryLabel(d);
  const heading = document.createElement("h3");
  heading.textContent = d.title;
  const body = document.createElement("p");
  body.textContent = d.body;
  const button = document.createElement("button");
  button.textContent = "读这条 ↗";
  button.onclick = () => openSpark(i);
  el.append(meta, heading, body, button);
  return el;
}
function renderSparks() {
  const hits = filtered();
  $("spark-results").textContent =
    "显示 " + Math.min(sparkLimit, hits.length) + " / " + hits.length + " 条 · 收录顺序";
  $("spark-list").replaceChildren(
    ...hits.slice(0, sparkLimit).map(({ d, i }) => sparkRow(d, i)),
  );
  $("spark-empty").hidden = hits.length > 0;
  $("spark-more").hidden = hits.length <= sparkLimit;
  $("spark-clear").hidden = !sparkQuery && sparkOrigin === "all";
  $("spark-random").disabled = !hits.length;
}
function openSpark(i) {
  if (i < 0 || i >= sparks.length) return;
  const d = sparks[i];
  if (location.hash !== "#" + d.id) { location.hash = d.id; return; }
  sparkOpen = i;
  $("spark-detail-meta").textContent = d.id.toUpperCase() + " / " + entryLabel(d);
  $("spark-detail-title").textContent = d.title;
  $("spark-detail-body").textContent = d.body;
  $("spark-detail-source").textContent = "来源：" + d.source + (d.archiveReason ? " · " + d.archiveReason : d.review === "candidate" ? " · AI 协作编辑提议，尚未定稿。" : "");
  $("spark-detail-read").hidden = !d.chapter;
  $("sparks-browse").hidden = true;
  $("spark-detail").hidden = false;
  $("sparks-back").hidden = false;
  document.title = d.title + " — Spark";
  $("sparks").scrollIntoView({ block: "start" });
}
function closeSpark() {
  sparkOpen = -1;
  $("sparks-browse").hidden = false;
  $("spark-detail").hidden = true;
  $("sparks-back").hidden = true;
}
function nextSparkMoment() {
  if (!sparks.some(d => d.status === "published")) return;
  if (!sparkMomentBag.length) {
    sparkMomentBag = sparks.flatMap((d, i) => d.status === "published" ? [i] : []);
    for (let i = sparkMomentBag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [sparkMomentBag[i], sparkMomentBag[j]] = [sparkMomentBag[j], sparkMomentBag[i]];
    }
  }
  const i = sparkMomentBag.pop();
  const d = sparks[i];
  $("spark-moment-no").textContent = "#" + d.id.slice(6) + (d.review === "candidate" ? " / 编辑候选" : "");
  $("spark-moment-title").textContent = d.title;
  $("spark-moment-body").textContent = d.body;
  // pick a different entry motion each time
  let fx;
  do {
    fx = Math.floor(Math.random() * sparkFx.length);
  } while (sparkFx.length > 1 && fx === sparkMomentFx);
  sparkMomentFx = fx;
  const root = $("spark-moment");
  root.classList.remove(...sparkFx);
  void root.offsetWidth;
  root.classList.add(sparkFx[fx]);
  scheduleSparkMoment();
}
function scheduleSparkMoment() {
  clearTimeout(sparkMomentTimer);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Reading remains stable until the reader requests another fragment.
}

// ---- Reader ----
function renderRead(d = chapters[cur]) {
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
  showReadingView();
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

async function loadPreface() {
  const response = await fetch(new URL("writings/00-preface.md", assetBase));
  if (!response.ok) throw Error("Preface HTTP " + response.status);
  const markdown = await response.text();
  const body = document.createElement("div");
  for (const block of markdown.trim().split(/\n\s*\n/).slice(1)) {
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
function showPreface() {
  if (!preface) return;
  captureReturn();
  cur = -1;
  renderRead(preface);
}

// ---- View switching ----
function showPanel(view) {
  $("play-panel").hidden = view !== "play";
  $("note-panel").hidden = view !== "note";
  if (view === "play") $("play-dock").append($("machine"));
  else if (view === "home") $("machine-dock").append($("machine"));
  $("home").hidden = view !== "home";
  $("issues").hidden = view !== "issues";
  $("sparks").hidden = view !== "sparks";
  $("reading").hidden = true;
  $("progress").hidden = true;
  readingOpen = false;
}
function showReadingView() {
  $("play-panel").hidden = true;
  $("note-panel").hidden = true;
  $("home").hidden = true;
  $("issues").hidden = true;
  $("sparks").hidden = true;
  $("reading").hidden = false;
  readingOpen = true;
}
function captureReturn() {
  if (readingOpen) return;
  returnScroll = window.scrollY;
  if (!$("issues").hidden) returnView = "issues";
  else if (!$("sparks").hidden) returnView = "sparks";
  else if (!$("play-panel").hidden) returnView = "play";
  else if (!$("note-panel").hidden) returnView = "note";
  else returnView = "home";
}

function openChapter(target) {
  captureReturn();
  if (target === "preface") {
    if (location.hash === "#preface") showPreface();
    else location.hash = "preface";
    return;
  }
  cur = target;
  const hash = "#" + chapters[cur].id;
  if (location.hash === hash) renderRead();
  else location.hash = hash;
}

function back() {
  document.title = "Spark — Notes, essays & other accidents";
  if (returnView === "sparks") closeSpark();
  showPanel(returnView);
  const hash =
    returnView === "issues" ? "#contents" : returnView === "sparks" ? "#sparks" : returnView === "play" ? "#play" : returnView === "note" ? "#note-completeness" : "#home";
  history.replaceState(null, "", hash);
  requestAnimationFrame(() => window.scrollTo(0, returnScroll));
}

function updateProgress() {
  if (!readingOpen) return;
  const h = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width =
    (h > 0 ? Math.min(100, Math.max(0, (scrollY / h) * 100)) : 100) + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);

// ---- Routing ----
function route() {
  const [documentId, section] = location.hash.slice(1).split("/");
  const i = chapters.findIndex((d) => d.id === documentId);
  if (documentId === "preface" || i >= 0) {
    if (!readingOpen) captureReturn();
    if (i >= 0) {
      cur = i;
      if (activeDocument?.id !== documentId || !readingOpen) renderRead();
    } else showPreface();
    if (!section) window.scrollTo(0, 0);
    if (section && /^section-\d+$/.test(section))
      document.getElementById(section)?.scrollIntoView({ block: "start" });
    return;
  }
  if (documentId && documentId.startsWith("spark-")) {
    const j = sparks.findIndex((s) => s.id === documentId);
    if (j >= 0) {
      showPanel("sparks");
      openSpark(j);
      return;
    }
  }
  const h = location.hash;
  let view;
  if (["#home", ""].includes(h)) view = "home";
  else if (["#contents", "#issue"].includes(h)) view = "issues";
  else if (["#sparks", "#archive"].includes(h)) view = "sparks";
  else if (["#play", "#spark-machine", "#featured"].includes(h)) view = "play";
  else if (h === "#note-completeness") view = "note";
  else if (["#colophon", "#method"].includes(h)) {
    history.replaceState(null, "", "#home");
    view = "home";
  } else view = "home";
  document.title = "Spark — Notes, essays & other accidents";
  showPanel(view);
  if (view === "note") document.title = "关于方案的完成度 — Spark";
  if (view === "play") document.title = "素材关联 — Spark";
  if (view === "sparks") closeSpark();
  if (h === "#artifact") document.querySelector(".cabinet-work")?.scrollIntoView({block:"start"});
  else if (view !== "sparks") window.scrollTo(0, 0);
}

// ---- Wire up events ----
lens.addEventListener("pointerdown", (e) => {
  stage.classList.add("dragging");
  lens.setPointerCapture(e.pointerId);
});
lens.addEventListener("pointermove", (e) => {
  if (!lens.hasPointerCapture(e.pointerId)) return;
  const r = stage.getBoundingClientRect();
  x = Math.max(5, Math.min(95, ((e.clientX - r.left) / r.width) * 100));
  y = Math.max(5, Math.min(95, ((e.clientY - r.top) / r.height) * 100));
  place();
});
["pointerup", "pointercancel", "lostpointercapture"].forEach((n) =>
  lens.addEventListener(n, () => stage.classList.remove("dragging")),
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
    resetLens();
  }
});
$("read").onclick = () => openChapter(0);
$("reset").onclick = resetLens;
$("compose").onclick = () => setMode(mode === "spread" ? "list" : "spread");
$("back").onclick = back;
$("reading-index").onclick = () => {
  location.hash = "contents";
};
$("read-prev").onclick = () => {
  if (cur === 0) location.hash = "preface";
  else openChapter(cur - 1);
};
$("read-next").onclick = () =>
  openChapter(activeDocument?.id === "preface" ? 0 : cur + 1);
$("preface-original").href = new URL("writings/00-preface.md", assetBase).href;

// sparks controls
$("spark-search").oninput = (e) => {
  sparkQuery = e.target.value;
  sparkLimit = 6;
  renderSparks();
};
$("spark-filter").onchange = (e) => {
  sparkOrigin = e.target.value;
  sparkLimit = 6;
  renderSparks();
};
$("spark-clear").onclick = () => {
  sparkQuery = "";
  sparkOrigin = "all";
  sparkLimit = 6;
  $("spark-search").value = "";
  $("spark-filter").value = "all";
  renderSparks();
};
$("spark-more").onclick = () => {
  sparkLimit += 6;
  renderSparks();
};
$("spark-random").onclick = () => {
  const hits = filtered();
  const other = hits.filter((x) => x.i !== sparkOpen);
  const pool = other.length ? other : hits;
  if (pool.length) openSpark(pool[Math.floor(Math.random() * pool.length)].i);
};
$("sparks-back").onclick = () => {
  location.hash = "sparks";
};
$("spark-detail-read").onclick = () => {
  const d = sparks[sparkOpen];
  const i = chapters.findIndex((c) => c.id === d.chapter);
  if (i >= 0) openChapter(i);
};
$("spark-moment-next").onclick = nextSparkMoment;
const sparkMomentEl = $("spark-moment");
sparkMomentEl.addEventListener("mouseenter", () => clearTimeout(sparkMomentTimer));
sparkMomentEl.addEventListener("mouseleave", scheduleSparkMoment);
$("spark-moment-next").addEventListener("focus", () => clearTimeout(sparkMomentTimer));
$("spark-moment-next").addEventListener("blur", scheduleSparkMoment);

// ---- Selected readings (essays 04 & 05) ----
function renderTeasers() {
  const wrap = $("teasers");
  wrap.replaceChildren();
  [3, 4].forEach((index) => {
    const el = document.createElement("article");
    el.className = "teaser";
    const small = document.createElement("small");
    small.className = "kicker";
    small.textContent = "ESSAY " + pad(index + 1);
    const title = document.createElement("h3");
    title.textContent = chapters[index].title;
    const question = document.createElement("p");
    question.textContent = chapters[index].question;
    el.append(small, title, question);
    if (index === 3) {
      const link = document.createElement("a");
      link.className = "project-preview";
      link.href = EVENEEDLE_URL;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", "查看配图项目 Eveneedle");
      const img = document.createElement("img");
      img.src = "./eveneedle-preview.png";
      img.alt = "Eveneedle 项目实际页面：以时间、距离和方位组织的暗场星图";
      img.width = 1280;
      img.height = 800;
      img.loading = "lazy";
      img.decoding = "async";
      const caption = document.createElement("small");
      caption.textContent = "配图：Eveneedle · 查看项目 ↗";
      link.append(img, caption);
      el.append(link);
    }
    const open = document.createElement("button");
    open.textContent = "读这篇 ↗";
    open.onclick = () => openChapter(index);
    el.append(open);
    wrap.append(el);
  });
}

// ---- Init ----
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
    renderCover();
    renderIssues();
    renderTeasers();
    try {
      const sr = await fetch(new URL("sparks.json", location.href));
      if (!sr.ok) throw new Error("HTTP " + sr.status);
      const sdata = await sr.json();
      if (sdata.schema !== "spark-fragments-v1" || !Array.isArray(sdata.items))
        throw new Error("Invalid Spark fragments");
      sparks = sdata.items.filter((d) => ["published", "archived"].includes(d.status));
    } catch (e) {
      sparks = [];
      console.warn("Fragments unavailable:", e);
    }
    renderSparks();
    if (sparks.length) nextSparkMoment();
    else $("spark-moment").hidden = true;
    await loadPreface();
    $("status").hidden = true;
    $("home").hidden = false;
    route();
    window.addEventListener("hashchange", route);
  } catch (e) {
    $("status").textContent =
      "无法读取公开导出包：" +
      e.message +
      "。请在仓库根目录启动静态 HTTP 服务，再打开 editorial-preview/。";
  }
}

const pairs = [
  {a:"每个变体最多调整三小时。",aLink:"#chapter-06",b:"AI 应该降低开始制作的困难。",bLink:"#spark-001",title:"怎样才算公平地比较方案？",body:"同样的制作时间不一定让不同想法得到同样充分的表达。有些问题用一张图就够了，有些必须做出可操作的模型。可以试着先确定要回答的问题，再决定制作时间。",follow:"#note-completeness"},
  {a:"缩放时，事物的重要程度也在变。",aLink:"#spark-013",b:"一张以个人为原点的事件坐标图。",bLink:"#chapter-04",title:"如果距离不再只是地理距离？",body:"同一组事件可以按空间、时间或个人重要程度重新排列。值得尝试用原始事件材料制作一个能切换距离定义的图。这个实验尚未完成。",follow:"#chapter-04"},
  {a:"一些缺点可能是作品的特点。",aLink:"#spark-012",b:"保存废案时，也留下它可能成功的理由。",bLink:"#spark-017",title:"修改之前，应该保存什么？",body:"如果每轮修改只记录解决了哪些问题，就很难判断失去了什么。可以在两个版本之间比较哪些特征被有意保留，哪些只是随着修复一起消失。",follow:"#spark-012"}
];
let pairIndex=0, pairOpen=false;
function paintPair() {
  const p=pairs[pairIndex];
  $("pair-number").textContent=pad(pairIndex+1)+" / "+pad(pairs.length);
  $("pair-a").textContent=p.a; $("pair-b").textContent=p.b;
  $("pair-a-link").href=p.aLink; $("pair-b-link").href=p.bLink;
  $("pair-title").textContent=p.title; $("pair-body").textContent=p.body; $("pair-follow").href=p.follow;
  $("pair-result").hidden=!pairOpen;
  $("pair-connect").setAttribute("aria-expanded",String(pairOpen));
  $("pair-reveal").setAttribute("aria-expanded",String(pairOpen));
  $("pair-reveal").textContent=pairOpen?"收起关联 ↑":"让它们相遇 ↗";
  $("collision-stage").classList.toggle("joined",pairOpen);
}
function togglePair(){pairOpen=!pairOpen;paintPair()}
$("pair-next").onclick=()=>{pairIndex=(pairIndex+1)%pairs.length;pairOpen=false;paintPair()};
$("pair-connect").onclick=togglePair;
$("pair-reveal").onclick=togglePair;
$("note-back").onclick=e=>{e.preventDefault();if(noteReturn==="play")location.hash="play";else if(noteReturn==="sparks")location.hash="sparks";else location.hash="home"};
let noteReturn="home";
document.addEventListener("click", e=>{const a=e.target.closest("a[href='#note-completeness']");if(a)noteReturn=!$("play-panel").hidden?"play":!$("sparks").hidden?"sparks":"home"});
paintPair();

init();
