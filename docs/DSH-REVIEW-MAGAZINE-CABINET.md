# 已确认 A / 深松绿工作台 · 2026-12-10

作者确认 A 原型。已整合至开发分支：深松绿 #344842 固定外壳、满视口 FIG、底部八章数字轨道、按需目录、鼠标进入 FIG 即随动透镜、离开停留、关闭/全图/复位、触屏与键盘备选。保留独立文章链接、原有研究页与索引、旧路由及文章返回选择。原型配色选择器和占位研究区不进入正式代码。模拟 DOM 读取实际正文和图解，八章切换及对应阅读链接、关闭/全图/恢复关闭状态通过。更新 tests/optical-browser.mjs 的契约（旧拖拽、固定 800×440、右侧列表断言已不适用）；尚未执行新整合版真实浏览器和发布构建。请对照确认过的 A 原型检查 1440×900、390×844、320px、鼠标离开、触屏和键盘、URL 恢复。暂不合并 main。

## 八篇正文图解的编辑审查（待作者确认后修改）

审查的是 reading-diagrams.js 中的正文补充图，不是首页透镜底图；现行插入位置为对应论述段落后。原稿不改。
1. 工具与判断：目前缺外部评价节点，反馈环仅回工具。建议以同一记忆研究的不同交付形式或具体建模选择说明什么在形成草图前被筛掉。
2. 走廊：身体路径穿过示意墙线，必须先修正真实可通行的平面。用同一空间的镜头覆盖和身体可达区域对比，不要只改变线条。
3. 替身：时间线方向成立，但旧记录影响现在的箭头没有明确指向接收者/合作机会；用旧履历仍被第三方调用的具体事件表现不同步。
4. 投影：同批事件两种排列成立，但日期顺序为示意；原作图应保留。建议使原点可变并说明距离定义，不能把任意坐标称为实际数据。
5. 绘图：平面与剖面未由共同三维构造推导，楼梯在平面中缺失，切线与剖面不对应。优先以 Mind Cube 的空间路径验证图上相邻与实际可达的差异，或从同一模型生成对应投影。
6. 时间：版本树需要真正解释停止条件；现有标签只是虚构原因。可引入真实废案（有记录时）或把同一示意分支与待回答的问题对应。
7. 玩心：切换音符不是体验陌生感。可做点击触发声音的虚拟模型，明确实体未制作；先让读者体验再解释。不要伪造观众反馈。
8. 句子：当前“放大局部”只叠加格线，未实际放大。应呈现可辨认的细节变化，并严格保持画外信息未知，不用生成画外内容冒充证据。

目前只审查，未改写正文图解。建议不强制八篇使用同一双状态按钮模板，优先解决 02/05/08 的图形逻辑，再深化 03/06/07 的体验。图注只解释看到的差异，出处、原创示意与未验证状态保留在小字处。未经作者确认不要自行重写文章。

---

# 首页减密 / 2026-12-10

作者最新截图反馈：封面与八篇索引区域文字密度过高，体验局促。仅调整这一块，不动正文、研究页面和整体架构。

首页八篇索引只留编号、标题及透镜预览图标，原文导读移至完整索引。当前项只在编号及预览图标使用酸绿，不再整行铺色。控制区移除可见坐标、弱化按钮边框。默认封面只留一条文章问题及简短图解出处，详细图解说明在切换全图后出现。扩大左右间隔，保留可直接拖拽透镜、八篇独立阅读、切换、复位和键盘操作。透镜焦点使用原有圆形 rim，不再显示额外矩形 outline。

远端读回：JS 语法通过；首页索引生成八个正文链接、八个预览入口、零导读；完整索引八个导读保留；全图切换同步显示说明。未实测浏览器。请 DSH 以截图中的同一视口及 320/390px 重新检查间距、标题换行、预览图标可理解性、触屏、键盘圆形焦点与全图复位。不要通过压缩字号来追求所有内容挤在首屏。未经确认不合并或部署。

---

# Optical Edition · 阅读深化 / 2026-12-10

本轮根据作者确认的 review 继续调整，不重做信息架构。保留八篇文章主体、双层透镜及六则创作研究。

- 首页：每篇入口增加逐字来自现行原文的一句导读，保留独立阅读全文与封面预览。透镜仍直接拖拽，增加可逆的「全图 / 透镜」查看方式；复位恢复原有透镜。移动端限制网格最小宽度、导航可换行，避免历史截图中的裁切。
- 八篇正文：原有三幅交互图保留，新增五幅分别关于镜头/身体、两条时间线、版本树、发声模型、清晰度/画外语境的双状态示意。把图解插入与原文论述对应的位置，保留原文导出及原图不动。旧正文标题段落 ID 分配保持不变；图解 heading 仍分配在原有标题序列之后。切换文章前先从正文中取回图解节点，避免替换原文时删除它。所有新增图形明确标注为示意、未制作或非实测。
- 研究子页：统一编辑规范不变，Woods 大幅面；Mehretu、Munari 两幅参考图并置；Kulper、Tschumi 图像与观察并列；Perec 书封与观察文字并列但更窄。Mehretu、Munari 既有状态切换补充随状态改变的解释。未增加未经验证的研究结果，也未引入新外链图像。

本轮检查：远端读回四个 JS 模块，语法编译通过；八个原文段落锚点精确匹配，八组图解双状态均生成不同 SVG 内容；六个研究详情模拟渲染正常，两个交互研究存在状态说明。导读均与对应原文逐字匹配。**尚未运行真实浏览器、移动端或完整发布构建**。

DSH 请用真实浏览器 review：1440×900、390×844、320px；验证首页标题/导读/导航不溢出、全图与透镜反复切换及复位、直接拖拽手感不退化。检查八篇正文的图解真实位置、连续阅读切换时节点没有丢失、旧 section 深链接、TOC、原图和正文；检查研究图片加载/失败状态、双图排列、状态按钮与说明同步。更新相应测试和截图。此前的第三方图片展示权限仍未核实；未经作者确认不要合并 main 或正式发布。不要将模拟渲染结果当成实际视觉验收。

---

# 创作研究修订：作品先于方法 / 2026-12-09

作者反馈：研究列表大小交错缺乏可识别的层次；内部页面排版不统一；缺少典型作品例证。

本轮保留八篇文章、透镜及主体架构不变。研究列表改为等宽双列（窄屏单列），统一 4:3 图像容器，使用原比例 contain。六篇详情使用同一阅读顺序：标题与引言 → 01 作品（实际作品参考图、作者/年代/出处、具体观察）→ 02 创作方法 → 03 延伸实验（Spark 自制图解及待执行实验）→ 04 出处与阅读 → 上一篇/下一篇。删除原先按作者随机变更左右栏/纵向的布局逻辑。

新增六个作品案例：Woods《Conflict Space 4》、Kulper《David’s Island, Strategic Plot Drawing》、Tschumi《The Manhattan Transcripts — Episode 1: The Park》、Mehretu《Stadia II》（含局部）、Munari《Libro Illeggibile N.Y. 1》（含另一视角）、Perec《An Attempt at Exhausting a Place in Paris》（英译本封面与出版社对观察记录的说明）。更新作品观察和参考书目。外部图片采用资料站点的 URL，不下载、不在仓库中复制。图注区分真实作品、出版物封面与 Spark 原创示意；外部资源加载失败时有文字和出处链接。**注意：引用不等于取得转载许可。仅为编辑审阅而设；正式公开发布前需确认作品图像展示权限或以获授权材料替换。** Kulper 的预览来自媒体裁切版本，需优先换成完整获授权图。

验证：从远端读回两模块，模拟 DOM 执行首页、研究目录及六篇详情路由，无运行错误；首页仍有八篇正文入口，研究目录六个等权入口，六篇详情均有四个研究段落和作品图像引用（共八个）。未运行真实浏览器，尚未确认外链图片实际加载、图片像素/完整性、移动端视觉或版权许可。

DSH：先在实际浏览器检查两列对齐、长标题、图像自然比例、图片失败状态、手机阅读；检查作品图与作品名称一一对应，并确认展示权。不要恢复无明确层级依据的大小交错，不要将原创示意当原作。请保留八篇主体与双层透镜，未经作者确认不合并 main、不部署。

---

# Optical edition / 最新作者确认方向

**优先于以下所有历史记录。** 本轮作者确认恢复双层透镜：上层文字编辑版面、下层各篇文章的独立图形世界；直接拖拽，不要滑杆、惯性、缓动或回弹。八篇文章是主体。Sparks 是关于具体创作方法、艺术与设计研究的有出处内容，不再推荐旧的零碎设计观点。第四篇不具有特殊首页权重。

## 当前实现
- `editorial-preview/index.html`：新的独立出版物外壳。
- `optical-edition.css`：上方品牌、完整透镜封面与并列的八篇文章索引；下方不对称研究版面。手机端适配。
- `optical-edition.js`：八篇均可直接进入完整原文；选择“透镜”或上一/下一封面可切换两层图形。SVG 固定坐标系内双层画面用 clipPath 遮罩；pointerdown 记住抓取偏移，pointermove 同步更新遮罩和手柄；pointerup/cancel/lostcapture 停止更新，无惯性或过渡。支持键盘方向键、回车复位；可移动至边缘。选择篇目保存在 URL，便于返回与刷新。旧片段/文集路径保留，旧机器入口跳转新的研究目录。
- `optical-content.js`：八幅依据正文的原创图解、八组图解说明，六篇完整研究稿与六幅独立方法示意。Woods、Kulper、Tschumi、Mehretu、Munari、Perec 均有作者原文或机构资料链接与 Chicago 风格书目。Mehretu 图层实验和 Munari 翻页实验有可操作状态；其余为原创静态示意。并非原作品复绘，不冒充真实实验，未获授权的第三方艺术图像不转载。
- `reader.html`、正文导出、原作坐标图保持原样；`publication.js` 修改从直接进入的文章返回新版首页。原有正文图解和阅读导航保留。
- `scripts/build-pages.py` 把三个新资产纳入原有白名单。旧 edition-next.json 和 sparks.json 留存，尚未从 legacy reader 的历史入口中彻底撤下。

## 本轮内容
八个底层世界分别是：工具与判断反馈、镜头视锥与身体路径、身体和记录的两条时间线、顺序与关系排列、Mind Cube 四层空间路径、版本分支、未制作的发声模型、照片与画外语境。原文不改写，图解明确标注编辑示意。
六篇 Sparks：在房间尺度上画一张图；不先画建筑；把事件画进建筑；让图层拥有不同的时间；一本没有文字的书；什么都没发生的时候。每篇有具体研究对象、方法分析、独立提出的待执行实验和原始资料。它们是待作者 review 的编辑稿，并非宣称已获得作者署名确认。

## 本次检查
从远端读回两个 JS 模块，编译并执行；八个图解及六个研究的三种输入状态共 26 组 SVG 字符串通过标签结构检查。使用模拟 DOM / 实际导出 JSON 运行 12 条路由：默认首页、第八篇选择、索引、研究列表、六篇研究详情、历史 play、旧 map。首页与索引均有八篇独立原文链接，六篇研究可达。模拟透镜抓取位置与初始圆心差 20，20，移动后圆心精确为 380，180，松手后再次 pointermove 仍保持 380，180。未在真实浏览器中执行，不等于实际触屏、视觉与构建验收通过；末尾边缘范围调整未另做浏览器验证。

## DSH 请优先 review
1. 直接运行白名单发布包（不是把仓库根目录作为发布产物）。检查 1440×900、390×844、320px，以及真实鼠标和触屏。验证透镜随指针即时更新、抓取不跳、松手即停、没有滑感；所有八幅图在透镜移动过程中能被揭示，检查边缘、字体、图形碰撞、文字溢出。
2. 检查八篇文章在首页的视觉地位、独立入口、透镜切换、返回、段落直达与浏览器历史；不要把任何一篇固定为大幅 artifact。可根据实测提升构图、图形密度与阅读节奏。
3. 认真读六篇 Sparks，不要增加没内容的短卡片；图解要帮助理解具体方法，不能只装饰。检查所有出处链接、版权与研究状态，必要时补充有权使用的原作图像。不要把示意图当作 Woods/Kulper 等人的作品。
4. 检查原文导出校验、构建白名单及现有测试；旧 browser suite 的结构断言不适配此版，新增对应测试，保留阅读器回归。记录实际截图及交互录屏，修正后推送同一分支。
5. 暂不合并 main，不发布 GitHub Pages。等待作者验收。

---

以下保留此前的历史方案，不代表本轮实现。

# 最新修订 / Reading first — 2026-12-09

**以下优先于后文的第一轮 Magazine + Cabinet 方案。**

作者体验后明确指出：八篇文章才是主体；重复卡片组合令人困惑、厌倦；“桌面上”的素材缺乏意义；详情页没有故事、问题或启发性的笔记。

本轮直接改动：
- 首页以八篇文章为主体，八个标题均直接链接至完整原文。第四篇使用作者原始事件坐标图作为封面视觉；不再以素材机占据首屏。八条导读均从现行正文逐字摘取。
- 主导航改为文章 / 笔记 / 目录。目录以八篇文章为第一层。删除首页的“桌面上”、散乱材料卡片及重复组合交互。旧 ?view=play 仅显示实验暂停说明；原实现保留在 Git 历史与当前未调用的代码中。
- 补充内容只保留《关于方案的完成度》《看照片挑餐厅》两则待审笔记，全文可以直接阅读，不必打开卡片。两则采用不同排版。前者的三小时规则属于早期计划，不是现行第六篇中的文字；后者是明确的假设，未声称已进行实际餐厅调查。
- 其余旧材料不再列入访客目录，不伪造长文或将素材当作独立内容。旧 ?item 路由保留合理去向；旧 reader.html#sparks 仍保留原历史短想法列表，需进一步决定其公开范围。

本轮检验：远端 HTML 的模块通过语法编译；使用模拟 DOM 和实际 JSON 执行七种路由，首页与目录各有八个独立文章链接，公开组合装置不再渲染，笔记路由存在，旧笔记链接及原图链接正确转向；八条导读均与现行正文逐字匹配。**没有真实浏览器渲染，也没有实际执行 Python 发布构建。**

DSH 请先 review 当前分支的阅读优先版，不要再恢复首页转盘、素材墙或为内容数量补写空洞片段。重点：
1. 首屏能否同时看到真实图纸、文章标题以及若干具体导读；手机端是否能迅速进入文章列表。核查原图细节和裁切、真实首屏高度、视觉节奏。
2. 逐一点击八篇文章；检查返回、刷新、深链接和目录。
3. 读完两则笔记，判断是否有具体起点、推演与认知增量；若没有，宁可撤下。任何新增内容必须先具备阅读价值，不能为卡片填充内容。
4. 如需进一步提升视觉，优先从文章本身的对象、图纸、叙事、已有交互 Diagram 中发展；不要再添加通用装饰交互。
5. 检查历史短想法入口，明确旧内容归档范围；清理未调用的旧机器代码与 CSS 可作为后续工程工作。运行实际构建及浏览器回归并记录截图。不要自行合并 main 或部署。

---

以下是第一轮历史交接记录，仅供了解之前的实现和测试背景，不再作为当前首页方向。

# DSH review — Spark / Magazine + Cabinet

Branch: `editorial/magazine-cabinet`. Do not merge or deploy until the author accepts the rendered experience.

## Decision

The home is an editorial composition, not the cover of Graybox. Cabinet-like mixed media follows an immediately operable material-pair machine; Graybox is one publication. Keep cream, black, orange and acid green but put real material ahead of a giant logo. The existing reader, lens and chapter routes are retained as reader.html. No new framework or runtime AI.

## Files

- `editorial-preview/index.html`: new home, full explorer, searchable directory, detail routes (`?view=play`, `?view=index`, `?item=...`).
- `editorial-preview/edition-next.json`: 15 items (including 2 external references, 2 real image assets, 2 longer notes, and the existing collection) and 6 curated relations. All text edits/proposals remain explicitly review candidates; no wholesale overwrite of Graybox.
- `editorial-preview/reader.html`: preserved former main index and reading logic. Old chapter / fragment hashes at the new entry redirect here. Logo goes back to the new home.
- `scripts/build-pages.py`: whitelist the two new assets and validate item/pair references; retain existing privacy boundary.

The rejected chair and location-tool prompts are excluded from the new discovery pool. The historical sparks.json is deliberately unchanged because old identifiers and quote validation must remain intact. Old archive/reader URLs can still expose those historical items; decide how to hide them from the legacy public list without breaking incoming links. Do not claim they were removed from all routes.

## Run / review

```sh
git fetch origin
git switch editorial/magazine-cabinet
python3 scripts/build.py --check
python3 scripts/build-pages.py --output /tmp/spark-magazine-review
python3 -m http.server 4341 --bind 127.0.0.1 --directory /tmp/spark-magazine-review
```

Open http://127.0.0.1:4341/editorial-preview/. Use a fresh output directory for subsequent builds.

Please prioritize visual and content judgment over merely making test assertions pass:
1. At 1440x900 and 390x844, does the machine plus note immediately draw attention, and does the first action make sense? Check movement, legibility, overlap, touch and reduced-motion. The orbit is decorative, while actual cards change with real pair input; consider improving that relationship if motion feels superficial.
2. Check next-pair cycle, selecting A/B, no-result path, reveal/hide, links from results to actual materials. Check keyboard operation and browser history.
3. Check every item link, filters, refresh, browser back, old #chapter-01 through #chapter-08, sections, #contents, #sparks. Verify two existing image assets render and Eveneedle link works. Legacy #featured / #artifact / #method currently use the existing reader's fallback, not new standalone equivalents.
4. Review the writing. Keep concrete material, natural Chinese and honest uncertainty. The two external entries have links and bibliographic labels; review the source details and use official records, do not add unlicensed reproductions. Do not treat hypothetical examples as observed experiments.
5. Inspect the build whitelist, run existing tests, add a new browser smoke suite for this edition. Existing publication-browser.mjs references old optical-desk IDs and is already out of sync with the main HTML fetched at the time of this change. Do not blindly loosen those tests; separate preserved reader tests from new homepage tests. README and old architecture records describe Editorial 14, not this new branch; update after direction is accepted.

## Verification and limits

GitHub read-back: new homepage module passed JavaScript syntax compilation; edition JSON parses, contains 15 unique IDs, and all six pair references resolve. Build script updated but Python build, browser render and end-to-end interaction were NOT executed in this session (connected browser unavailable). No claim of visual acceptance or successful deployment. This is a working-source review candidate, not a verified release.

Please capture actual screenshots and a short interaction recording, fix issues on the same branch, and leave a concise review note with remaining trade-offs. Keep main and GitHub Pages unchanged pending author review.
