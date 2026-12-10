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

  "chapter-02": {
    title:"同一条走廊，两种观看",
    section:"为镜头而建的空间",
    modes:["镜头","身体"],
    captions:["镜头沿中轴记录对称、纵深和终点。侧门仍然存在，却落在画面之外。","身体可以离开中轴，停在侧门前或者回头。同一空间并没有被改建，获得的信息却变了。"],
    draw(mode){
      return '<rect x="40" y="23" width="500" height="240" fill="#eeede6" stroke="'+ink+'"/><path d="M40 90H200V23M40 190H200V263M540 90H380V23M540 190H380V263" stroke="'+ink+'" stroke-width="3" fill="none"/>'+
      (mode?'<path d="M290 245Q135 245 135 139T220 60" stroke="'+orange+'" stroke-width="5" fill="none"/><circle cx="135" cy="139" r="9" fill="'+acid+'" stroke="'+ink+'"/>'+text(55,127,"停留 / 侧门",13)+text(205,51,"转身",13):'<path d="M290 245L206 23H374Z" fill="'+acid+'" fill-opacity=".75" stroke="'+ink+'"/><path d="M290 245V23" stroke="'+orange+'" stroke-width="3" stroke-dasharray="5 4"/>'+text(306,164,"视锥",13)+text(55,127,"画面之外",13))+
      text(252,282,"同一平面 / 示意",12);
    }
  },
  "chapter-03": {
    title:"哪一个时间属于我？",
    section:"共同的记忆，不同的时间",
    modes:["当时","现在"],
    captions:["当作品集刚被发表，记录与作者此时的方向大致重合。","作者已经转向另一个方向，旧作品集依然可能引来原来的合作机会。这里不模拟真实个人数据。"],
    draw(mode){
      let v=text(24,36,"身体 / 持续变化",14)+line(65,85,525,85,ink)+text(24,173,"公开记录 / 独立留存",14)+line(65,220,525,220,ink);
      const x=mode?470:135;
      v+=line(135,85,135,220,orange,"5 5")+box(88,59,94,52,"发表",mode?"none":acid)+box(88,194,94,52,"旧作品集",acid);
      if(mode)v+=box(423,59,94,52,"新方向",acid)+'<path d="M182 220H480V143" stroke="'+orange+'" stroke-width="2" fill="none"/>'+text(365,132,"旧记录仍影响现在",13);
      else v+=text(210,141,"当时的表达与现在一致",13);
      return v+'<path d="M'+x+' 21V265" stroke="'+ink+'" stroke-dasharray="3 5" opacity=".35"/>';
    }
  },
  "chapter-06":{
    title:"一件成品，有多少条没有走完的路？",
    section:"中间态所保存的经验",
    modes:["只看成品","恢复过程"],
    captions:["只保留最终版本，能够看到选择的结果，不能看出为什么这么选。","恢复废案与中间态之后，可以追问不同分支的停止条件。图示为虚构版本树，不是实际项目记录。"],
    draw(mode){
      let v='<path d="M45 145H190L280 195H405L535 145" stroke="'+orange+'" stroke-width="4" fill="none"/>'+text(28,128,"起点",13)+text(482,130,"发表",13);
      if(mode)v+='<g fill="none" stroke="'+ink+'" stroke-dasharray="5 4"><path d="M190 145L260 60H405M280 195L340 260H460M405 195L460 75H530"/></g>'+text(264,49,"结构未验证",13)+text(330,282,"成本超出预算",13)+text(431,64,"改变方向",13);
      return v+[[45,145],[190,145],[280,195],[405,195],[535,145]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+orange+'"/>').join("");
    }
  },
  "chapter-07":{
    title:"一座模型，两个预期",
    section:"陌生感如何改变观看",
    modes:["静止的模型","想象它发声"],
    captions:["看到建筑模型，我们很容易开始判断形态、尺度和空间。","如果它突然播放生日歌，原本的观看预期就被打断。此处仅为无声示意；模型尚未制作，未收集观众反馈。"],
    draw(mode){
      let v='<g stroke="'+ink+'" stroke-width="1.8" fill="none"><path d="M85 195L280 122 480 195 285 270Z M85 195V208L285 283 480 208V195M285 270V283M170 165V65L280 20 390 65V164M170 65L280 110 390 65M280 110V235"/><circle cx="340" cy="146" r="14"/><circle cx="340" cy="146" r="7"/></g>';
      if(mode)v+='<g fill="none" stroke="'+orange+'" stroke-width="3"><path d="M360 130Q388 146 360 162M370 118Q420 146 370 174M380 105Q450 146 380 187"/></g>'+text(430,95,"♫",35)+text(440,125,"生日歌",14);
      return v+text(25,26,"概念模型 / 未制作",12);
    }
  },
  "chapter-08":{
    title:"清晰度和语境，是两回事",
    section:"清晰不等于完整",
    modes:["看见细节","看见边界"],
    captions:["增加清晰度可以帮助辨认图像中的线条。图中几何形状只是示意，不是修复过的真实照片。","画外的人、快门之前的事情和当事人的理解不在原图之中。需要另外寻找证据，而不是继续放大同一张图。"],
    draw(mode){
      let v='<rect x="120" y="35" width="340" height="215" fill="#eeede6" stroke="'+ink+'" stroke-width="2"/><path d="M121 249L210 140 275 211 345 88 459 249Z" fill="none" stroke="'+ink+'" stroke-width="2"/><circle cx="390" cy="88" r="24" fill="none" stroke="'+ink+'"/>';
      if(mode)v+='<g stroke="'+orange+'" stroke-dasharray="5 5" fill="none"><path d="M120 140H30M460 140H550M290 35V6M290 250V283"/></g>'+text(18,129,"画外",13)+text(490,129,"画外",13)+text(300,19,"此前",13)+text(300,278,"此后",13);
      else{v+='<rect x="240" y="92" width="94" height="94" fill="none" stroke="'+orange+'" stroke-width="3"/>';for(let i=0;i<8;i++)v+=line(246+i*11,98,246+i*11,180,ink,"2 3");v+=text(222,78,"放大局部",13)}
      return v;
    }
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
