// Local export reader: the same type hierarchy as the public publication, without the browsing experiments.
fetch("/exports/graybox/content.json")
  .then((r) => {
    if (!r.ok) throw Error("请先运行 python3 scripts/build.py");
    return r.json();
  })
  .then((data) => {
    const root = document.getElementById("reader");
    root.replaceChildren();
    const index = document.createElement("section");
    index.className = "reader-index";
    const heading = document.createElement("h1");
    heading.textContent = "Graybox · 阅读索引";
    index.append(heading);
    for (const chapter of data.chapters) {
      const a = document.createElement("a");
      a.href = "#" + chapter.id;
      a.textContent =
        String(chapter.index + 1).padStart(2, "0") + " / " + chapter.title;
      index.append(a);
    }
    root.append(index);
    for (const chapter of data.chapters) {
      const article = document.createElement("article");
      article.id = chapter.id;
      article.className = "read-body";
      const header = document.createElement("header");
      header.className = "essay-header";
      const meta = document.createElement("p");
      meta.className = "read-meta";
      meta.textContent = chapter.group;
      const title = document.createElement("h1");
      title.textContent = chapter.title;
      const question = document.createElement("p");
      question.className = "question";
      question.textContent = chapter.question;
      header.append(meta, title, question);
      const body = document.createElement("div");
      body.className = "prose";
      body.innerHTML = chapter.bodyHtml;
      body.querySelectorAll("img").forEach((img) => {
        img.src = "/exports/graybox/" + img.getAttribute("src");
      });
      body.querySelectorAll("figure").forEach((figure) => {
        const p = figure.nextElementSibling;
        if (
          p?.tagName === "P" &&
          p.children.length === 1 &&
          p.firstElementChild.tagName === "EM"
        ) {
          const caption = document.createElement("figcaption");
          caption.textContent = p.textContent;
          figure.append(caption);
          p.remove();
        }
      });
      const source = document.createElement("p");
      source.className = "source";
      const original = document.createElement("a");
      original.href =
        "/exports/graybox/writings/" +
        [
          "01-discipline-and-agency.md",
          "02-screen-and-cloud.md",
          "03-doubles-and-territories.md",
          "04-representation-and-situated-worlds.md",
          "05-architecture-drawing-and-worldmaking.md",
          "06-time-and-unfinished.md",
          "07-strangeness-and-address.md",
          "08-fragments-and-open-claims.md",
        ][chapter.index];
      original.textContent = "Spark / Graybox · 查看本地原稿 ↗";
      const back = document.createElement("a");
      back.href = "#reader";
      back.textContent = "返回索引 ↑";
      source.append(original, " · ", back);
      article.append(header, body, source);
      root.append(article);
    }
  })
  .catch((error) => {
    document.getElementById("reader").textContent = error.message;
  });
