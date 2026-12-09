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
