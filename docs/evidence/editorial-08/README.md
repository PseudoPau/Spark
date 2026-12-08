# Editorial 08 · 实际验证

2026-12-08。基于 `editorial-07` / `b219ea5` 进行布局与阅读整理；其中 2026-12-07 已编辑的八篇原稿随该分支进入本次合并，不将其记成本轮新写正文。布局阶段没有改写原稿或原作图像。

## 最终本地结果

| 检查 | 命令 / 结果 |
| --- | --- |
| 原稿与生成快照 | `python3 scripts/build.py --check` / 一致 |
| 编辑器保存、修订冲突、备份与回滚 | `node --test tests/content-admin.mjs` / 1 个测试文件通过，内部检查通过 |
| 导出与白名单边界 | `python3 -m unittest discover -s tests -p 'test_*.py'` / 6 tests OK |
| 实际浏览器 | `PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs CHROME_PATH=/absolute/path/to/chrome node tests/publication-browser.mjs` / 12 组检查通过；Chrome 158.0.8127.108 |
| 修改检查 | `git diff --check` / 通过 |
| 相关公开入口 | Spark / Atlas / Graybox 的 HTTPS 入口均返回 200 |
| Graybox 固定快照 | 在隔离链接修改副本中运行 `python3 scripts/sync-spark.py --check` / 一致，未同步或改写正文 |

浏览器从实际白名单包启动，没有只对仓库根目录截图。覆盖：首页顺序与数据加载；关联题目、来源与假说切换；Sparks 抽取与回看；八篇原文完整保留；正文目录与原稿出处；三幅图解的鼠标/键盘切换；原作图片与图注；序言和连续阅读；段落直达；目录网格/列表；透镜键盘控制；返回位置；浏览器历史；320/390/768px 无横向溢出；reduced motion；本地阅读器共享排版；无重复 ID、浏览器异常或失败资源。机器记录见 [report.json](report.json)。

## 实际截图

- [桌面首页](desktop.png)
- [桌面正文](reader.png)
- [平面/剖面交互图](diagram.png)
- [390px 首页](mobile.png)
- [390px 正文与折叠目录](mobile-reader.png)

这些是实际 headless Chrome 输出。没有以截图或技术测试宣称作者已接受全部视觉设计；Safari、Firefox、实体触屏和访客理解测试没有在本轮执行。公开 Pages 的最终结果以对应工作流和线上复查为准。

## 来源与清理

单文件页面拆成结构、样式、交互、图解数据；正文排版由公开出版物和本地阅读器共用。Pages 继续只发布显式白名单，并增加缺失资源/摘要损坏/意外私有文件的边界检查。README 收敛为当前入口与操作说明；原方法论 README 保存在 `docs/archive/`。原稿、配图、迁移摘要、生成导出、本地编辑功能和旧分支保留；没有新增运行依赖或第三方图片。

图解与原作的逐项依据见 [FIGURE-SOURCES](../../FIGURE-SOURCES.md)。关联库更新：[Atlas #1](https://github.com/PseudoPau/Atlas/pull/1)、[Graybox #14](https://github.com/PseudoPau/graybox/pull/14)、[Studio #15](https://github.com/PseudoPau/graybox/pull/15)。Graybox 链接修改只针对现有开发/历史分支，不包含 Graybox main 合并或作品部署。
