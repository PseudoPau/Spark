# Editorial 09 · 透镜与素材桌的实际验证

2026-12-08。从 `3f8f84e` / Editorial 08 继续，依据作者 13:50 的直接反馈恢复透镜与丰富交互，重组框架。当前结构与素材优先级见 [OPTICAL-ARCHITECTURE](../../OPTICAL-ARCHITECTURE.md)。

## 最终本地检查

| 检查 | 命令与结果 |
| --- | --- |
| 原稿与导出 | `python3 scripts/build.py --check` / 匹配；本轮没有改写八篇正文 |
| 编辑器与角度/构图模型 | `node --test tests/content-admin.mjs tests/optical-model.mjs` / 4 tests PASS |
| 导出与白名单边界 | `python3 -m unittest discover -s tests -p 'test_*.py'` / 6 tests OK |
| 真实浏览器 | `PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs CHROME_PATH=/absolute/path/to/chrome node tests/publication-browser.mjs` / 15 组 PASS，Chrome 158.0.8127.108 |
| 修改检查 | `git diff --check` / PASS |

[机器报告](report.json)。浏览器检查从实际 allowlist 发布包运行，实际鼠标、键盘与 Chrome 触控模拟都作用于页面，不使用测试专用选择 API。

- 转盘的渲染后选中辐条端点确实位于固定顶部指针；十扇区映射到实际 Spark，再联动关联文章与构图。正常运动中，内容在停靠时提交。
- 素材拖动、R 键旋转、位置边界、关系线端点和透镜层共享位置均检查。重组保留素材 ID、当前 Spark 与来源。
- 透镜方向键、真实触控拖动、转盘触控点击、触控重组可用。暂停/reduced motion 保留结果，不依赖持续动画理解内容。
- 进入文章再返回，手动摆放保持；旧章节/序言/目录/历史/段落直达继续工作。八篇完整正文、图注、三幅正文 Diagram 与本地阅读器检查继续通过。
- 320 / 390 / 768px 无文档横向溢出；没有重复 ID、浏览器异常或失败公开资源。

## 实际画面与录屏

- [桌面初始构图](desktop.png)
- [实际交互后的构图](desktop-play.png)
- [手机首页](mobile.png)
- [安静阅读](reader.png) / [手机正文](mobile-reader.png)
- [正文图解](diagram.png)
- [实际交互录屏](interaction.webm)：正常运动的转盘停靠、透镜拖动、材料重组/旋转、进入正文与原位返回。由实际浏览器录制，未拼接成模拟动画。

图像和视频呈现一次实际运行；抽取结果会因公开条目的选择而不同。源材料和扇区关系不随此变化。触控为 Chrome 模拟，不是实体手机或 Safari 验证；没有把测试、截图、录屏当作作者对构图与趣味性的艺术验收。

## 来源与保留

事件图是既有原稿配图；椅子/空间线稿是明确标注的编辑示意。Spark 010 的摘录在当前第七篇中已改写，因此桌面将其标为旧稿，并将出处直达已核对的 `e1e98c9...` 首段。逐项来源见 [FIGURE-SOURCES](../../FIGURE-SOURCES.md)。原有 Editorial 08 证据、原稿、图像与历史分支继续保留。

没有新增依赖、第三方图像、物理引擎、运行时模型或通用效果背景。原有 Pages 工作流保持不变；最终合并与部署以远端 PR / Actions 和线上复查为准。
