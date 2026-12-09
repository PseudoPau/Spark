# Spark ⁕

**Notes, essays & other accidents.**

一份关于尚未成形的思想的独立出版物。通过写作、观察与材料之间的联系，让新的问题继续发生。

[阅读 Spark](https://pseudopau.github.io/Spark/editorial-preview/) · [Graybox 文集](https://pseudopau.github.io/Spark/editorial-preview/#contents) · [短内容档案](https://pseudopau.github.io/Spark/editorial-preview/#sparks) · [图像与来源](docs/FIGURE-SOURCES.md)

当前版本 **Editorial 14 — Read and discover**：保留首版巨大字标、整幅文字透镜、不对称目录与新版文字。首页从串联所有模块的长页，收敛为阅读封面与“文章 / 短想法 / 关联 / 作品”四个可切换入口。“来源与制作”整个访客模块及独立重复摘录已移除；正文出处、原图与仓库档案保留。作品仍进入 [Eveneedle](https://pseudopau.github.io/Eveneedle/)。

[当前内容层次与入口](docs/OPTICAL-ARCHITECTURE.md) · [实际截图与检查](docs/evidence/editorial-14/README.md)

## 阅读与编辑

公开出版物由白名单静态包发布。仓库根目录含本地写作工具，不能直接作为公开网站。

```sh
python3 scripts/build.py --check
# 输出目录须不存在；不覆盖已有预览
python3 scripts/build-pages.py --output /tmp/spark-pages-review
python3 -m http.server 4341 --bind 127.0.0.1 --directory /tmp/spark-pages-review
```

打开 [本地出版物](http://127.0.0.1:4341/)。文章链接使用 `#chapter-01`—`#chapter-08`，目录为 `#contents`，原稿目录为 `#preface`，段落直达如 `#chapter-04/section-2`。

```sh
node server.mjs
```

本地写作工具位于 [4340](http://127.0.0.1:4340/)：编辑器保存时备份、校验修订并重建导出；[快速记录](http://127.0.0.1:4340/editor/capture.html) 写入被 Git 忽略的私有材料；[导出阅读器](http://127.0.0.1:4340/reader/index.html) 使用与公开出版物相同的正文排版。`SPARK_PORT` / `SPARK_PYTHON` 可覆盖默认配置。

## 仓库结构

| 位置 | 职责 |
| --- | --- |
| `writings/graybox/`、`assets/`、`collections.json` | 原稿、原作配图与文集索引 |
| `editorial-preview/index.html` | 出版页面结构；保留既有公开地址 |
| `editorial-preview/publication.css`、`publication.js` | 布局、浏览与阅读交互 |
| `editorial-preview/optical-model.js`、`optical-desk.js`、`optical-desk.css` | 首版首页排版、拨盘输入与扇区角度映射 |
| `editorial-preview/reading-diagrams.js` | 原创图解、切换状态与引用依据 |
| `editorial-preview/eveneedle-preview.png` | 用户指定 Eveneedle 公开页面的实际截图，仅作作品入口预览 |
| `editorial-preview/sparks.json` | 公开短内容的单一来源 |
| `public/reader/typography.css` | 公开出版物与本地阅读器共用的正文排版 |
| `public/editor/`、`content-admin.mjs`、`spark-capture.mjs` | 本地编辑、备份、回滚与私有捕捉 |
| `scripts/`、`exports/graybox/` | 可复现导出、摘要校验与白名单发布 |
| `docs/` | [文档索引](docs/README.md)、来源、历史与实际验证记录 |

`exports/graybox/` 是离线发布与下游使用所需的生成快照，不是待删除的重复原稿。`MIGRATION.json` 保留首批材料的来源摘要。私有草稿、备份、编辑器与运行记录不进入 Pages 产物。没有新增 npm 运行依赖。

## 检查

```sh
python3 scripts/build.py --check
node --test tests/content-admin.mjs tests/optical-model.mjs
python3 -m unittest discover -s tests -p 'test_*.py'
# 使用本机已有 Playwright 和 Chrome；不增加项目依赖
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs \
CHROME_PATH=/absolute/path/to/chrome node tests/publication-browser.mjs
```

浏览器检查覆盖巨大字标/整幅透镜的实际比例、不对称目录无空格、真实文字透镜拖动、拨盘、触控模拟、正常运动的提交时机及录屏；继续检查八篇正文、原作图注、序言、段落直达、键盘/历史/返回、320/390/768px 与 reduced motion。[本次检查记录](docs/evidence/editorial-14/README.md) 区分技术验证与作者审美判断。

## 发布与关联档案

`main` 的推送触发现有 Pages 工作流：先验证正文，再构建白名单并部署。旧开发分支保留为版本历史。公开入口使用上述稳定 URL，不再链接到旧设计分支。

- [Atlas](https://pseudopau.github.io/Atlas/)：作品与项目入口；Spark 保持独立出版。
- [Graybox](https://github.com/PseudoPau/graybox)：独立数字艺术项目，读取固定的写作快照。
- [Studio 历史生产探索](https://github.com/PseudoPau/graybox/tree/codex/explore-studio)：不是 Spark 的运行依赖。
- [设计说明](DESIGN-NOTES.md)、[方法论历史原文](docs/archive/EDITORIAL-06-README.md)、[来源清单](docs/FIGURE-SOURCES.md)。

更新文章后，在 Graybox 中显式导入并校验；页面布局与图解的变化不要求重新同步正文：

```sh
python3 scripts/sync-spark.py --source ../spark/exports/graybox
python3 scripts/sync-spark.py --check
```

Spark 维护原稿；Graybox 维护场景与策展。两者分别提交，不互相覆盖。
