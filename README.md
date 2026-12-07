# Spark ⁕
**From material to new material.**  
**Notes, essays & other accidents.**

思想并不止于它被表达的那一刻。

Spark 是一项关于 **AI、思考与创造** 的方法论实验：让已有的写作、图像、项目、代码、观察与经验，在人与 AI 的协作中发生新的联系，生长出新的问题、认识、实验与作品。对外，它是一份可以阅读、探索与游玩的独立出版物；对内，它探索可追溯的思想再生产流程。

*An experimental methodology for growing new material out of existing material, through AI-assisted thinking, creative connections, human judgment and publication.*

[阅读原型源码](editorial-preview/index.html) · [首批 Sparks](editorial-preview/sparks.json) · [设计来源与原创性记录](DESIGN-NOTES.md)

> **Status / Editorial 06 — Thinking in Connections**  
> 当前是 AI 协作编辑、静态内容与可交互出版界面的原型。尚未接入运行时 LLM、外部知识库或自主再生产 Agent；本分支已配置 Pages 发布流程，实际发布状态以工作流记录为准。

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
| Publication | 可操作首页、透镜、原稿阅读、索引与直达链接 | 浏览器回归仍待完成；发布状态以工作流记录为准 |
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


## 内容来源与边界

`editorial-preview/sparks.json` 是公开短内容的单一来源，摘录、编辑整理和 AI 新提议分别标明。关联选题与示意图属于编辑提案，私有草稿不自动发表；`draft` 标签不是访问控制。

## 本地使用

需要 Node 与 Python 3，无额外 npm 依赖：

```sh
node server.mjs
```

- [正文编辑器](http://127.0.0.1:4340/)：编辑现有八篇文章，保存时备份、校验版本并重建导出。
- 出版预览：按下方命令构建静态包后，在 4341 端口阅读；编辑服务只提供编辑器与导出阅读器。
- [快速记录](http://127.0.0.1:4340/editor/capture.html)：保存到 Git 忽略的 `private/sparks/`，不自动发布。
- [导出阅读器](http://127.0.0.1:4340/reader/index.html)：查看固定正文版本。

`SPARK_PORT` 与 `SPARK_PYTHON` 可指定端口和 Python。编辑器维护当前文集，不负责新建、删除或重排文章；新原稿可先写 Markdown，其他文集不会自动进入现有导出器。

## 构建与验证

```sh
python3 scripts/build.py
python3 scripts/build.py --check
node --test tests/content-admin.mjs
python3 -m unittest discover -s tests -p 'test_*.py'
# --output 必须是尚不存在的目录
python3 scripts/build-pages.py --output ../spark-pages-preview
python3 -m http.server 4341 --bind 127.0.0.1 --directory ../spark-pages-preview
```

打开 [静态发布包](http://127.0.0.1:4341/)。若同名目录已存在，另选新的输出目录；不覆盖已有预览。

公开包只含出版页面、已确认的 Sparks、正文 JSON、序言、坐标图与入口。构建按 manifest 验证 SHA-256，不复制本地编辑器、私有草稿或备份；不能把仓库根目录直接作为公开部署产物。

## 下一步

先用三个真实再生产周期检验新问题、证据、反例与作者判断的价值，再收敛首页文本和内容机制，并完成桌面 / 手机、键盘 / 触控、reduced-motion、直达链接和历史返回的实际浏览器验收，再确认发布候选；本分支的 Pages 工作流只构建白名单公开包，正式发布状态以实际运行记录为准。新增 Notes 和可运行实验须有真实原稿或产物，不为填满页面而生成；不把本地记录做成自动发表。

## 原稿、导出与下游

| 位置 | 职责 |
| --- | --- |
| `writings/` / `assets/` / `collections.json` | 唯一原稿、作者配图、文集索引 |
| `editorial-preview/` | 出版界面与公开短内容 |
| `public/editor/` / `public/reader/` | 本机编辑、快速记录和阅读工具 |
| `content-admin.mjs` / `spark-capture.mjs` | 保存、冲突检查、备份、回滚与私有记录 |
| `scripts/` | 文集导出、校验与公开发布包 |
| `exports/graybox/` | 可再生成的固定快照，禁止直接编辑 |
| `MIGRATION.json` | 首批原稿来源提交与逐文件摘要 |

导出契约 `spark-export-v1` 保存来源文件和输出摘要；`spark-reader-v1` 保持稳定的 `chapter-01`—`chapter-08`。构建离线运行，完整生成后再替换旧包，失败恢复上一个完整版本。重复的导出文件是离线发布与下游复现所需，不能当作无用副本删除。

更新 Graybox 时，在同级 Graybox 仓库运行：

```sh
python3 scripts/sync-spark.py --source ../spark/exports/graybox
python3 scripts/sync-spark.py --check
```

分别提交原稿与下游快照，不要求同时部署。Graybox 的场景、策展档案与 Reference Book 由其自身维护；Studio 是独立生产探索，不是 Spark 运行或发表的前提。原稿、配图、迁移记录和导出契约继续保留。
