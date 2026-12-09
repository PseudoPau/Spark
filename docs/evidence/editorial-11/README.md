# Editorial 11 · 回到作者选中的首版排版

2026-12-09。作者看到仓库首版与这轮修改前封面的实际还原后，明确回答“最早原型：巨大字标＋整幅透镜”。本轮从 `ea42523` 恢复 `28c3780` 的版式基底；后者的 [历史实际画面](baseline-28c3780.png) 由历史 HTML 与同修订导出在浏览器中渲染，不是新生成的参考图。现行正文、引用、阅读改进与下方 Sparks/关联内容保留。

## 实际验证

| 检查 | 命令 / 结果 |
| --- | --- |
| 编辑器及拨盘扇区 | `node --test tests/content-admin.mjs tests/optical-model.mjs` / 2 tests PASS；不再运行已撤下观察台的摆放/边界测试 |
| 原稿与导出 | `python3 scripts/build.py --check` / 匹配，原稿和原图未回退或改写 |
| 白名单与导出边界 | `python3 -m unittest discover -s tests -p 'test_*.py'` / 6 tests OK |
| 真实浏览器 | `PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs CHROME_PATH=/absolute/path/to/chrome node tests/publication-browser.mjs` / 15 组 PASS，Chrome 158.0.8127.108 |
| 修改检查 | `git diff --check` / PASS |

[机器报告](report.json)。检查从真实白名单构建产物运行，使用鼠标、键盘和 Chrome 触控模拟。

- 1440px 下字标实际字号不小于 300px，透镜横跨与刊头相同的出版页宽；目录实际边界形成无空格的连续不对称双列对，宽度比例约 2:1。
- 真实拖镜改变裁剪位置，圆镜问题来自当前文章。复位回到 X72/Y45；方向键、回车、Chrome 触控拖动可用。
- 下方转盘保留实际扇区对齐与停靠提交；选中 Spark 同步文章。触控点按与普通运动时序通过；进入正文再返回保留透镜坐标。
- 八篇完整正文、来源、段落直达、三幅正文 Diagram、原图图注、序言与连续阅读、浏览器历史和本地阅读器继续通过。
- 320/390/768px 无文档横向溢出，reduced motion 停止星号动画；没有重复 ID、浏览器异常或失败公开资源。

## 实际截图与录屏

- [桌面首屏](desktop.png) / [整幅文字透镜](lens.png)
- [不对称目录](contents.png) / [独立原作图](original.png)
- [手机默认首屏](mobile.png) / [手机触控后透镜](mobile-lens.png)
- [统一正文](reader.png) / [阅读 Diagram](diagram.png)
- [实际交互录屏](interaction.webm)：下方拨盘选取、回到文字透镜拖动、进入正文与返回，浏览器实际录制。

手机为 Chrome 模拟，不声称实体手机或 Safari 验证。作者确认的是历史版式基底，工程检查与这组截图不代替本次完成效果的视觉验收。Editorial 08/09/10 记录保留；没有新增外部图像、依赖、服务或改动发布工作流。合并与部署以远端 PR / Actions 为准。
