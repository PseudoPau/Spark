# Spark

Spark 是我的写作空间与原稿仓库：保存观察、随笔、设计方法、独立论述、未完成文字及其修订。文章可以短小、粗糙，也可以组成完整文集。

## 与 Graybox、Studio 的边界

- **Spark** 维护独立写作、目录、作者配图和修订，决定哪些内容进入导出包。
- **[Graybox](https://github.com/PseudoPau/graybox)** 组织试作、失败、分支与孵化体验，通过显式同步引用写作版本。
- **[Studio](https://github.com/PseudoPau/graybox/tree/codex/explore-studio)** 制作和修改对象，只把作者选中的文章版本作为工作材料，不修改 Spark 原稿。

同一正文只在 Spark 维护。下游保存可追溯快照，可以离线运行；保存文章不会直接发布 Graybox，也不会调用模型。

## 目录

```text
writings/graybox/       序言与八切片原稿，另含该文集的 TEXT-PLAN.md
writings/notes/         后续独立笔记的约定位置
assets/                原稿引用的作者配图
collections.json        文集索引与状态
scripts/build.py        当前 Graybox 文集的导出适配器
exports/graybox/        可再生成的公开内容包，禁止直接编辑
public/editor/         从 Graybox 迁入的本机正文编辑器
public/reader/         导出内容的本机阅读预览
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
