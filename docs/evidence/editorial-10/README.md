# Editorial 10 · 清晰分区与单件观察

2026-12-09。从 Editorial 09 / `0cda955` 继续。作者直接反馈场景太花哨、分块/构成/可交互性不清晰，因此本轮明确选择区、观察台、操作条和来源信息，保留透镜与拨盘，收束叠压和装饰。当前结构见 [交互框架](../../OPTICAL-ARCHITECTURE.md)；[Editorial 09 实际记录](../editorial-09/README.md) 原样保留。

## 实际检查

| 检查 | 命令 / 结果 |
| --- | --- |
| 编辑器与扇区/构图 | `node --test tests/content-admin.mjs tests/optical-model.mjs` / 4 tests PASS |
| 原稿与公开导出 | `python3 scripts/build.py --check` / 匹配，未改写正文或原作文件 |
| 白名单与导出边界 | `python3 -m unittest discover -s tests -p 'test_*.py'` / 6 tests OK |
| 浏览器交互 | `PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs CHROME_PATH=/absolute/path/to/chrome node tests/publication-browser.mjs` / 15 组 PASS，Chrome 158.0.8127.108 |
| 修改检查 | `git diff --check` / PASS |

[机器报告](report.json)。浏览器从实际白名单发布包运行，没有测试专用选择 API。

- 首次打开处于页首；桌面分成观察区与拨盘/选中 Spark 同栏。默认只有一份可见材料，四个具名按钮可切换，并同步选中状态、说明与来源。
- 真实鼠标拖动、键盘移动/旋转及共享透镜坐标通过；明确的单件/并置按钮切换四件材料，并保持当前 Spark。桌面初始并置对象的实际边界不相交；手机为两行布局。
- 拨盘仍校验实际渲染辐条对齐固定指针，扇区对应 JSON；正常运动时，停靠才提交内容。透镜触控拖动、拨盘触控点按、并置触控按钮通过 Chrome 模拟。
- 进入文章再返回保留手动位置；八篇完整正文、章节锚点、图注、正文三幅交互图、序言、连续阅读、浏览器历史与本地阅读器继续通过。
- 320/390/768px 页面无水平溢出；reduced motion 可用。没有重复 ID、浏览器异常或失败公开资源。

## 实际截图与录屏

- [桌面初始页](desktop.png) / [四件并置](comparison.png)
- [手机单件观察](mobile.png) / [手机并置及下接选择区](mobile-comparison.png)
- [稳定对齐的关联区](connection.png)
- [正文](reader.png) / [手机正文](mobile-reader.png) / [正文 Diagram](diagram.png)
- [实际交互录屏](interaction.webm)：拨盘、透镜、并置、旋转、进入文章及返回，由浏览器实际录制。

截图与视频是一次实际运行，抽取内容会变化；不代表作者审美验收。触控为 Chrome 模拟，未声称实体手机或 Safari 检查。正文、原图、引用、旧证据与历史分支保留；没有新增运行依赖或外部素材。最终合并与部署以远端 PR / Actions 为准。
