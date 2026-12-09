# Editorial 12 · 首版排版，现行新版文字

2026-12-09。作者在确认首版排版后提醒“但是文本要替换成新的文本”。核对结果：八篇正文自 `8b3c088` 起一直使用 2026-12-07 修订稿；Editorial 11 恢复版式时带回的首页摘录及部分透镜短标题仍来自旧文案。本轮清除这些显示层残留，正文不重新撰写，也不回退。

- 透镜的每个字符直接取自当前导出的完整题名，仅配置断行位置；问题与正文来自同一份导出。
- 首页摘录和 Spark 010 共用新版第七篇“玩心让困惑成为探索”下的原文，出处直达该段落。旧“十分钟也好”不再出现在当前页面或短内容 JSON 中。
- 原作图旁标题改为新版第四篇“我是坐标原点，世界却不属于我”；原图不改动。
- Pages 构建器对 `quote` 类型核对实际章节可见文本，旧引语不在当前原文中会在输出之前失败。
- 首版布局、CSS、八篇原稿、导出、图片与既有发布工作流无改动。前一版及其历史来源记录保留。

## 实际检查

| 命令 | 结果 |
| --- | --- |
| `node --test tests/content-admin.mjs tests/optical-model.mjs` | 2 tests PASS |
| `python3 -m unittest discover -s tests -p 'test_*.py'` | 7 tests OK；包含旧引语不可发布的负向检查 |
| `python3 scripts/build.py --check` | 当前原稿、导出与素材匹配 |
| `PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs CHROME_PATH=/absolute/path/to/chrome node tests/publication-browser.mjs` | 16 组 PASS；Chrome 158.0.8127.108 |
| `git diff --check` | PASS |

[实际浏览器报告](report.json) 记录全部八篇完整正文、每个透镜标题/问题、共享引语逐字一致性、目录、图注、Diagram、拨盘、读后返回、正常/reduced motion 与 320/390/768px 检查。没有浏览器异常或失败公开资源。触控为 Chrome 模拟，未声称实体手机或 Safari 验证。

- [首屏排版](desktop.png)
- [替换后的新版摘录](current-quote.png)
- [第二篇新版正文](chapter-02.png)

这是文字与工程核对；作者选中的首版版式仍为基底，不将检查结果视为完成效果的审美验收。线上合并与部署以对应 PR / Actions 为准。
