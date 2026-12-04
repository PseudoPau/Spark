# Spark ✳

**Notes, essays & other accidents.**

一份关于尚未成形的思想的独立出版物，也是我的写作空间。

Spark 保存观察、随笔、设计方法、独立论述、未完成文字、片段、配图及其修订。它不要求每个想法都发展为一个作品。读者可以独立阅读，也可以通过动态排版、图文拼贴与轻量交互，从不同角度接近同一份材料。

## Editorial / 视觉与交互

以 [Sutéra](https://www.sutera.ch/) 为主要视觉参考，采用暂定的艺术指导 **Controlled Accident**：精确的编辑网格、不受网格完全约束的物件、强烈的字体尺度反差，以及灵动、古怪、时髦的交互反馈。浏览时可以玩，阅读时保持安静。

当前实验 **Editorial 06 — Thinking in connections** 使用 Graybox 文集的真实八篇文章、问题和原作坐标图，包含可拖动的观察透镜及实时坐标、动态封面、分组目录重排、完整正文阅读、阅读进度及文章直达链接。

- [原型源文件](editorial-preview/index.html)
- [设计来源与原创性记录](DESIGN-NOTES.md)
- 状态：独立实验分支，尚未发布 GitHub Pages；浏览器兼容性仍待验证。

### 首页的阅读顺序

首页按读者的认知过程编排，而非生产流程或内容类型排列：

1. 封面：思想并不止于它被表达的那一刻。
2. An Unexpected Connection：并置两个已有材料，呈现三个可切换的关联选题、假说及反例。
3. The Spark Machine：随机发现与回看短内容。
4. In the Making：正在思考的实验设想与片段。
5. Selected Publications：Graybox 第一期封面，按需展开原有透镜、正文和目录。
6. Behind the Scenes：解释观看、表征、创造、判断、生产的循环及作者与 AI 的分工。
7. The Archive：按内容类型继续探索。

前三个关联选题是基于既有材料的编辑提案，插图是新绘制的示意图，并非项目实物照片；尚未形成经作者定稿的独立论述。独立 Notes 与可运行 Experiments 在有真实产物后补充。

## Sparks / 思想的再生产

Spark 不只等待新投稿，也可以从已存在的写作、项目、实验、手稿中抽取材料，建立联系，提出新的问题，再由作者判断、修订和发表。

- **Sparks**：短问题、观察、实验与片段。第一批十条支持随机发现、回看、按类型筛选、独立链接和关联原稿。
- **Notes**：独立随笔的组织层，尚无首批经过确认的内容；不以虚构文章填补。
- **Issues**：正式专题文集。Graybox 为第一期，保留八篇原稿、透镜与完整阅读。
- **Make a connection**：每条 Spark 的跨材料关联问题，当前为预先编辑的 AI 提议，并非实时生成，也不代表作者已经接受其观点。

`editorial-preview/sparks.json` 是首批经作者确认进入预览的公开短内容的单一来源。每条含稳定 ID、类型、正文、来源、关联原稿、编辑提问、来源类别及公开状态。原文摘录、编辑整理及 AI 新提议有明确区分。现阶段手动编辑该 JSON 进行发表，不将私有草稿自动加入。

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

GitHub Pages 配置、实际浏览器测试及设计相似性复核尚未完成。正式发布应部署上述构建产物，而非仓库根目录。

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
