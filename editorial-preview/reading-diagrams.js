// Original editorial diagrams. All numerical geometry is schematic, not measured project data.
export const manuscripts = [
  "01-discipline-and-agency.md",
  "02-screen-and-cloud.md",
  "03-doubles-and-territories.md",
  "04-representation-and-situated-worlds.md",
  "05-architecture-drawing-and-worldmaking.md",
  "06-time-and-unfinished.md",
  "07-strangeness-and-address.md",
  "08-fragments-and-open-claims.md",
];
const ink = "#1c1c1a",
  orange = "#ff4e27",
  acid = "#d7f746";
const text = (x, y, value, size = 14) =>
  `<text x="${x}" y="${y}" fill="${ink}" font-size="${size}" font-family="Arial, PingFang SC, sans-serif">${value}</text>`;
const line = (x1, y1, x2, y2, color = ink, dash = "") =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.5" ${dash ? 'stroke-dasharray="' + dash + '"' : ""}/>`;
const box = (x, y, w, h, label, fill = "none") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${ink}"/>${text(x + 16, y + h / 2 + 5, label)}`;

const diagrams = {
  "chapter-01": {
    title: "工具与判断，怎样相互塑造？",
    section: "工具与评价如何塑造判断",
    modes: ["顺着工具", "回看判断"],
    captions: [
      "当熟练的表达成为默认路径，工具与产出形成一个自我强化的循环。容易完成的事，可能逐渐替代原先想做的事。",
      "把判断重新放进循环：回看产出是否仍回应原来的问题。此处表示一种阅读路径，不是经过测量的因果模型。",
    ],
    draw(mode) {
      return (
        box(25, 65, 135, 70, "想做的事") +
        box(225, 65, 135, 70, "表达工具", acid) +
        box(425, 65, 135, 70, "形成的作品") +
        line(160, 100, 225, 100) +
        line(360, 100, 425, 100) +
        `<path d="M490 135V205H290V135" fill="none" stroke="${mode ? ink : orange}" stroke-width="2"/>` +
        text(317, 232, "熟练 → 习惯 → 再使用", 12) +
        (mode
          ? `<path d="M490 65V30H90V65" fill="none" stroke="${orange}" stroke-width="2"/>` +
            text(215, 23, "回看：是否仍回应问题？", 13)
          : text(25, 35, "默认路径 / DEFAULT", 12))
      );
    },
  },
  "chapter-04": {
    title: "同一组材料，两种组织方式。",
    section: "表达是一种选择；我是坐标原点，世界却不属于我",
    modes: ["顺序排列", "关系排列"],
    captions: [
      "按先后顺序排列时，事件之间首先显现时间关系。图中只有示意位置，没有使用原作中的日期或距离。",
      "以“此刻的位置”为参照，事件可以按远近与方向重新组织。出现新的关系，也舍弃了线性顺序的清晰度。此图不是原作的复绘。",
    ],
    draw(mode) {
      const points = mode
        ? [
            [110, 76, "家"],
            [450, 70, "航班"],
            [380, 220, "毕业"],
            [90, 215, "公共事件"],
          ]
        : [
            [60, 135, "家"],
            [210, 135, "航班"],
            [360, 135, "毕业"],
            [510, 135, "公共事件"],
          ];
      let svg = mode
        ? line(25, 150, 555, 150, ink, "4 5") +
          line(290, 25, 290, 255, ink, "4 5")
        : line(45, 135, 535, 135);
      for (const [x, y, label] of points) {
        if (mode) svg += line(290, 150, x, y, orange);
        svg +=
          `<circle cx="${x}" cy="${y}" r="6" fill="${orange}"/>` +
          text(x - 20, y - 18, label, 13);
      }
      return (
        svg +
        (mode
          ? `<circle cx="290" cy="150" r="12" fill="${acid}" stroke="${ink}"/>` +
            text(306, 174, "此刻的位置", 12)
          : text(400, 215, "先后顺序 →", 12))
      );
    },
  },
  "chapter-05": {
    title: "一处空间，能被怎样表达？",
    section: "绘图参与思考",
    modes: ["平面 / PLAN", "剖面 / SECTION"],
    captions: [
      "平面保留同一高度的墙体、入口与连接关系，便于比较组织与路径；高度与身体经验则退到画面之外。",
      "剖面保留高度、层次与上下关系，但无法同时说明所有方向。切换的是同一虚构构造的表达方式，不是现实建筑项目。",
    ],
    draw(mode) {
      if (!mode)
        return (
          `<path d="M100 45H480V235H100V45M280 45V110M280 160V235M100 140H200M350 140H480" stroke="${ink}" stroke-width="4" fill="none"/>` +
          `<path d="M280 160A50 50 0 0 0 330 110L280 110" stroke="${orange}" stroke-width="1.5" fill="none"/>` +
          line(65, 140, 515, 140, orange, "6 5") +
          text(65, 130, "A", 12) +
          text(505, 130, "A", 12) +
          text(110, 267, "示意切线 A—A", 12)
        );
      return (
        `<path d="M100 235V75H480V235M100 140H200M350 140H480M100 235H480" stroke="${ink}" stroke-width="4" fill="none"/>` +
        `<path d="M200 235L350 140" stroke="${orange}" stroke-width="2" fill="none"/>` +
        line(80, 75, 80, 235, ink, "3 5") +
        text(30, 165, "高度", 12) +
        text(110, 267, "沿同一平面切线 A—A 观察", 12)
      );
    },
  },
};

export function renderDiagram(root, chapterId, sourceURL) {
  const data = diagrams[chapterId];
  if (!data) return;
  root.hidden = false;
  const label = document.createElement("span");
  label.className = "eyebrow";
  label.textContent = "READING STUDY / 原创编辑交互图";
  const heading = document.createElement("h2");
  heading.textContent = data.title;
  const controls = document.createElement("div");
  controls.className = "diagram-controls";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "切换图解视角");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("diagram-canvas");
  svg.setAttribute("viewBox", "0 0 580 290");
  svg.setAttribute("role", "img");
  const caption = document.createElement("p");
  caption.className = "diagram-caption";
  caption.setAttribute("aria-live", "polite");
  const citation = document.createElement("p");
  citation.className = "diagram-citation";
  citation.append("图解：Spark / AI 辅助原创编辑示意，2026。依据：");
  const source = document.createElement("a");
  source.href = sourceURL;
  source.textContent = "《" + data.section + "》相关段落 ↗";
  citation.append(source, "。不属于原稿插图；示意数值与布局不代表实测。");
  function select(mode) {
    svg.innerHTML = data.draw(mode);
    svg.setAttribute(
      "aria-label",
      data.title + " " + data.modes[mode] + "：" + data.captions[mode],
    );
    caption.textContent = data.captions[mode];
    [...controls.children].forEach((b, i) =>
      b.setAttribute("aria-pressed", String(i === mode)),
    );
  }
  data.modes.forEach((name, i) => {
    const b = document.createElement("button");
    b.textContent = name;
    b.type = "button";
    b.onclick = () => select(i);
    controls.append(b);
  });
  if (chapterId === "chapter-05") {
    citation.append(" 补充阅读：");
    const related = document.createElement("a");
    related.href = sourceURL.replace(manuscripts[4], manuscripts[3]);
    related.textContent = "第四篇《多个视角如何相互校正》 ↗";
    citation.append(related);
  }
  root.append(label, heading, controls, svg, caption, citation);
  select(0);
}
