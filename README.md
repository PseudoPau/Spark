# Spark ⁕
**From material to new material.**  
**Notes, essays & other accidents.**

思想并不止于它被表达的那一刻。

Spark 是一项关于 **AI、思考与创造** 的方法论实验：让已有的写作、图像、项目、代码、观察与经验，在人与 AI 的协作中发生新的联系，生长出新的问题、认识、实验与作品。对外，它是一份可以阅读、探索与游玩的独立出版物；对内，它探索可追溯的思想再生产流程。

*An experimental methodology for growing new material out of existing material, through AI-assisted thinking, creative connections, human judgment and publication.*

[在线阅读 Spark](https://pseudopau.github.io/Spark/) · [阅读原型源码](editorial-preview/index.html) · [首批 Sparks](editorial-preview/sparks.json) · [设计来源与原创性记录](DESIGN-NOTES.md)

> **Status / Editorial 06 — Thinking in Connections**  
> 当前是 AI 协作编辑、静态内容与可交互出版界面的原型。尚未接入运行时 LLM、外部知识库或自主再生产 Agent。独立出版界面已部署至 GitHub Pages。

## 01 / WHAT — 素材如何继续生长？

![Spark generative loop: writing, images, projects and experience enter an AI-human thinking loop, producing questions, insights, experiments and works that can return as input.](docs/diagrams/spark-loop.svg)

**Input → Thinking → Output → New Input**

输入不只包括完整作品，也包括未完成的文字、失败方案、实验记录、过去的对话与问题。输出不必是文章，也可以是一个新的问题、关系、假说或可运行的实验。输出再次成为材料，供下一轮创作使用。

Spark 不要求每个想法都得到解决，更不要求每个材料都被加工。保留不确定性、允许拒绝与搁置，本身也是这个方法的一部分。

## 02 / WHY — 从知识保存走向知识再生产

知识库通常用于保存、索引和检索已有信息。Spark 研究的是另一件事：已有的信息如何参与尚未发生的创造。

AI 降低了检索、比较、组合和制作的成本，但更多内容并不自动意味着更好的思考。Spark 把问题定义、认知增量、反例、证据与作者判断视为核心，而不是把生成速度或文章数量当作成功。

| 保存与检索 | Spark 的研究方向 |
| --- | --- |
| 我曾经知道什么？ | 这些材料还能让我想到什么？ |
| 寻找与当前问题相关的内容 | 主动发现跨项目的联系、冲突与新问题 |
| 输出答案或摘要 | 形成可以讨论、检验和继续创作的提案 |
| 保存完成品 | 保存产物、来源、判断与未完成的问题 |

**知识再生产不是无限改写。** 新问题与假说可以是有效的创造结果，但只有在证据、反驳、实验或严谨论证支持下，才可以把新认识称作知识。未验证的推论必须保持其状态。

## 03 / HOW — AI × Human

![Proposed five-stage pipeline: observe, represent, create, judge and produce; review can send proposals back for revision, and output returns as material.](docs/diagrams/spark-pipeline.svg)

五种能力构成一个循环，而不是只能向前的工作流。

| 阶段 | AI / 工具的职责 | 人的职责 | Output |
| --- | --- | --- | --- |
| Observe / 观看 | 检索授权素材、抽取事实与原始问题 | 确认语境与来源 | Material |
| Represent / 表征 | 比较、分类、发现关系与矛盾 | 确认关系是否真实、有意义 | Connection |
| Create / 创造 | 生成新的问题、假说、实验或表达提案 | 质疑其价值与前提 | Proposal |
| Judge / 判断 | 补充证据、提出反例、检验一致性 | 接受、反驳、修订、搁置或拒绝 | Reviewed decision |
| Produce / 生产 | 辅助写作、绘图、编码、制作与整理 | 对观点、作品与公开发表负责 | New material |

判断不是机械批准；可以回到任意阶段，也可以终止一条推演。正式发表的内容与生成过程有明确来源。私有材料不自动进入公开出版物。

## 04 / A CONNECTION — 第一次再生产实验

![Example of an editorial connection between Create Junior and Graybox, leading to the question of what becomes expensive when making becomes cheap.](docs/diagrams/spark-connection.svg)

- **Material A**：Create Junior 的创作探索，降低开始设计与学习工具的困难，保留对设计是否合适的判断。
- **Material B**：Graybox 原稿《创作者也在被创造》，探讨工具与熟练程度如何反过来塑造创作者。
- **New question**：当制作变得廉价，什么变得昂贵？
- **Hypothesis**：AI 也可能降低实现错误判断的成本，判断成为新的瓶颈。
- **Counterpoint**：快速原型本身也可以帮助发现错误。因此应检验何时生成过程提高判断质量，何时只是在替代判断。

上述假说是 AI 参与提出的编辑提案，不是已经证实的事实，也不代表作者已形成最终结论。关联入口见 [Spark 001](editorial-preview/sparks.json) 及 [原稿](writings/graybox/01-discipline-and-agency.md)。图中椅子为原创示意，而非真实项目照片。

另外两个现有选题：Spatial Canvas × Graybox（浏览历史是不是一种数字身体？）；Atlas × SiteScout（为什么有些探索需要迷路，而有些不能？）。

## 05 / OUTPUT — 独立出版物

| 形态 | 用途 | 当前 |
| --- | --- | --- |
| **Sparks** | 短问题、观察、片段、编辑提案 | 首批 10 条，含 8 条编辑整理、1 条 AI 新提议、1 条原文摘录 |
| **Notes** | 阶段性认识、随笔与论述 | 预留组织层，尚无确认的独立随笔 |
| **Experiments** | 可运行的交互、视觉与代码实验 | 现有实验设想；独立实验作品待补充 |
| **Issues** | 专题出版与完整阅读 | Graybox 第一期，8 篇原稿、序言及原作坐标图 |

首页按照读者的认知过程，而不是后台生产流程编排：

**Cover → Unexpected Connection → Spark Machine → In the Making → Selected Publications → Behind the Scenes → Archive**

先让访客亲眼看到材料发生联系，再允许随机探索、深度阅读，最后解释方法。浏览时可以玩，阅读时保持安静。

视觉参考为 [Sutéra](https://www.sutera.ch/)，暂定艺术指导为 Controlled Accident。精确的编辑网格、自由构图、字体尺度反差及轻量动效。图形与代码独立制作；设计来源、素材边界及尚未完成的相似性审查见 [DESIGN-NOTES.md](DESIGN-NOTES.md)。

## 06 / WHAT EXISTS — 目前究竟做到了什么？

| 层级 | 当前实现 | 边界 |
| --- | --- | --- |
| Materials | Markdown 原稿、JSON 导出、图片、私有 Markdown 捕捉 | 尚未统一索引其他项目与知识库 |
| Spark Machine | 从公开 JSON 加载条目，随机洗牌抽取、回看、类型筛选 | 抽取不是 AI 生成；范围受已发表条目限制 |
| Connections | 3 组写入网页代码的关联提案；每条 Spark 的关联问题预先编辑 | 不会在运行时主动发现新关系 |
| Publication | 可操作首页、透镜、原稿阅读、索引与直达链接 | 已部署，浏览器回归待完成 |
| Authoring | 本地写作编辑、快速记录到私有 Markdown | 公开短内容仍需手动审核并编辑 JSON |

这里的 UI 状态切换与数据读取是真实实现；认知层再生产目前由对话中的人与 AI 共同完成，再把结果编入网站。转盘不是整个方法的智能核心。

**已观察到的产出：** 10 条短内容、3 个跨材料新问题、1 个交互出版原型。尚未测量认知质量、生产时间节省、长期持续性或自动再生产效果。不能将示范的提案数量等同于新增知识的数量。

## 07 / NEXT — 接入知识库与 AI

以下为拟议架构，不是已实现功能。

```mermaid
flowchart LR
    M["Material store<br/>Markdown · images · project records"] --> R["Retrieve + relate"]
    Q["Open questions"] --> R
    R --> A["AI editorial proposals"]
    A --> H{"Human judgment<br/>Evidence · counterexamples"}
    H -->|Revise| R
    H -->|Reject or hold| D["Decision log"]
    H -->|Accept| P["Produce + review"]
    P --> O["Published Sparks / Notes / Experiments / Issues"]
    O --> M
    classDef material fill:#eeede6,stroke:#171717,color:#171717
    classDef ai fill:#d7f746,stroke:#171717,color:#171717
    classDef judge fill:#ff4e27,stroke:#171717,color:#171717
    classDef output fill:#171717,stroke:#171717,color:#eeede6
    class M,Q,R,D material
    class A ai
    class H judge
    class P,O output
```

先用现有文件与 Git 版本记录作为材料层，补充稳定材料 ID、来源定位、可见性与版本；再接入检索及模型，要求提案携带原始证据、关系、假说、反例、未解决问题和来源。作者决定哪些可以进入生产与发表。未验证的 AI 提议不作为事实反复输入，也不自动发表。以后再根据真实规模决定是否需要向量索引、图数据库或多 Agent 调度。

评估至少三个真实的再生产周期：新认识是否超出简单摘要？原始材料是否可复核？是否经得起反例？作者投入是否更多用于判断而非整理？新产物是否值得发表？先验证方法，再扩大自动化。

---

## Run / Author / Publish

### 快速记录（本机）

运行 `node server.mjs`，打开 [http://127.0.0.1:4340/editor/capture.html](http://127.0.0.1:4340/editor/capture.html)，也可以由原编辑器的「+ 新 Spark」进入。提交会生成独立 Markdown 草稿到 Git 忽略的 `private/sparks/`；不调用模型，不自动发布。正式发表需要另行编辑与审核。公开 Pages 构建不包含此入口及草稿目录。

### 本地体验

在仓库根目录运行：

```sh
python3 -m http.server 4341 --bind 127.0.0.1
```

浏览器打开 [http://127.0.0.1:4341/editorial-preview/](http://127.0.0.1:4341/editorial-preview/)。

预览仅读取已有的公开导出包，不修改原稿、不调用模型。仅在本地可信环境运行该静态服务器；后续公开部署应仅打包出版界面及经过确认的公开内容，不发布本地编辑器或私有目录。

### 发布准备

使用 Python 3.9+，先验证现有内容导出，再构建独立的静态站点目录（指定一个尚不存在的输出目录）：

```sh
python3 scripts/build.py --check
python3 scripts/build-pages.py --output ../spark-pages-preview
python3 -m http.server 4341 --bind 127.0.0.1 --directory ../spark-pages-preview
```

打开 [http://127.0.0.1:4341/](http://127.0.0.1:4341/) 验收发布包。构建脚本对公开内容执行 manifest SHA-256 校验，只复制网页、已确认的 Sparks JSON、八篇正文 JSON、序言及原作坐标图，并生成静态入口。不将本地编辑器、备份、私有目录或整个仓库根目录作为部署产物。

GitHub Pages 已通过 GitHub Actions 发布上述构建产物。实际浏览器测试及设计相似性复核尚待完成。

## 创作系统的边界

- **Spark**：独立写作、阅读与实验性出版，维护原稿、目录、作者配图和修订；也可向下游提供可追溯的材料。
- **Atlas**：个人作品与探索的漫游索引。它可以链接 Spark 和 Graybox，但有独立的视觉与交互体系。
- **[Graybox](https://github.com/PseudoPau/graybox)**：独立作品。World 是可进入、可改变、持续演化的世界；项目主页用于介绍作品与提供体验入口。相关复盘、论述可在 Spark 独立发表并被引用。
- **[Studio](https://github.com/PseudoPau/graybox/tree/codex/explore-studio)**：生产基础设施，负责组合、制作、修改、试错与周期生产，选取固定文章版本作为材料，不修改 Spark 原稿。

同一正文只在 Spark 维护。下游保存可追溯快照，可以离线运行；保存文章不会直接发布 Graybox，也不会调用模型。Spark 的公开阅读体验不承担 Graybox 世界模拟，也不复制 Atlas 的地图导航。

## 目录

```text
writings/graybox/       序言与八切片原稿，另含该文集的 TEXT-PLAN.md
writings/notes/         后续独立笔记的约定位置
assets/                原稿引用的作者配图
collections.json        文集索引与状态
scripts/build.py        当前 Graybox 文集的导出适配器
scripts/build-pages.py  仅含公开出版内容的静态发布包构建器
exports/graybox/        可再生成的公开内容包，禁止直接编辑
public/editor/         从 Graybox 迁入的本机正文编辑器
public/reader/         导出内容的本机阅读预览
editorial-preview/     独立出版物、Spark Machine 和公开短内容
docs/diagrams/         README 原创矢量图解
spark-capture.mjs       本机私有 Markdown 草稿保存接口
private/sparks/         未发表的短内容草稿（Git 忽略）
content-admin.mjs       保存、修订冲突、备份和失败回滚
MIGRATION.json          首批原稿的来源提交与逐文件摘要
```

本仓库公开，提交进 Git 的草稿也会公开。未准备公开的写作放在被忽略的 `private/`，不加入公开导出。`draft` 标签不是访问控制。

## 写作与预览

需要 Node 和 Python 3，无额外 npm 依赖。

```sh
node server.mjs
```

打开 `http://127.0.0.1:4340/` 编辑已有八篇文章，`/reader/index.html` 阅读导出版本。用 `SPARK_PORT` 指定端口，用 `SPARK_PYTHON` 指定 Python 解释器。

也可直接编辑 Markdown，再执行：

```sh
python3 scripts/build.py
python3 scripts/build.py --check
```

编辑器维护当前 Graybox 文集的标题、问题、分组和正文；保存前备份到忽略目录 `data/text-backups/`。导出失败会恢复本次原稿与上一个完整内容包。新增文章可直接写 Markdown；当前界面不负责新建、删除或重排文章。自动导出目前只适配已有 Graybox 文集，其他写作可先独立存放，不会被默认发布。

## 导出契约

`exports/graybox/manifest.json` 使用 `spark-export-v1`：记录文集 ID、来源文件摘要、来源总摘要和每个输出文件的 SHA-256。

- `content.json`：`spark-reader-v1`，提供稳定 `chapter-01`—`chapter-08`、标题、问题、分组、摘要与经过转义的正文 HTML。
- `GRAYBOX.md`：完整连续阅读版。
- `writings/`：这次导出的原稿快照。
- `assets/`：该版本需要的配图。

构建不读取其他仓库、不请求网络、不调用模型。新包完整生成后再替换旧包，避免半成品成为下游输入。校验和用于检测内容变化，不是署名认证。

## 更新 Graybox

在 Spark 构建成功后，在同级 Graybox 仓库执行：

```sh
python3 scripts/sync-spark.py --source ../spark/exports/graybox
python3 scripts/sync-spark.py --check
```

然后分别提交 Spark 原稿与 Graybox 更新后的快照。两边不要求同时部署。Graybox 的策展参照、展品档案和场景不属于 Spark。

## 首批迁移与验证

首批为 Graybox 序言、八切片、原作坐标图和文集写作计划。序言、八篇正文和坐标图逐文件保持原始字节；来源记录在 `MIGRATION.json`。旧 Git 历史仍在 Graybox，不伪造迁移前的 Spark 提交。

```sh
node --test tests/content-admin.mjs
python3 -m unittest discover -s tests -p 'test_*.py'
python3 scripts/build.py --check
```
