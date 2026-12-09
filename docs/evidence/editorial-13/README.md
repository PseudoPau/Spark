# Editorial 13 · 作品入口、分块与重复清理

2026-12-09。作者给定 `https://pseudopau.github.io/Eveneedle/`，并要求在现有 UI 框架和层次里强化视觉、优化分块、减少重复。当前工作从 `6405eef` 继续，保留首版框架与新版文字。

## 实际改动与依据

- 实际访问作者指定的 Eveneedle 页面；标题为“Eveneedle · 暗场星图”。以 1280×800 真实截图作首页项目预览，图片和主按钮都直达该 URL。不是 AI 生成图、历史坐标原作或嵌入式交互；截图文件明确进入静态白名单。
- 首页不再重复铺原坐标图；第四篇原图和图注保留。新的项目预览与次要文章链接承担不同去向。
- 拨盘区收纳唯一的十条索引及筛选；移除下方和来源区的重复索引入口。条目主动作从返回自身改为读相关原稿。
- 合并来源与 colophon，保留旧 `#colophon` 到当前来源区；删除无操作的 RECOMPOSE 连接器，统一后半页编号、细线、间隔与标题角色。
- 首版大字标、整幅透镜、不对称目录与八篇新版原稿不改；没有新增运行依赖、服务、外部项目修改或发布工作流修改。

## 验证

| 命令 | 结果 |
| --- | --- |
| `node --test tests/content-admin.mjs tests/optical-model.mjs` | 2 tests PASS |
| `python3 -m unittest discover -s tests -p 'test_*.py'` | 7 tests OK；白名单含新增截图；当前引语校验继续通过 |
| `python3 scripts/build.py --check` | 当前原稿、导出与原图匹配 |
| `PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs CHROME_PATH=/absolute/path/to/chrome node tests/publication-browser.mjs` | 17 组 PASS，Chrome 158.0.8127.108 |
| `git diff --check` | PASS |

[机器报告](report.json)。新浏览器检查实际操作唯一索引、QUOTE 筛选、选中 Spark 010 后直接阅读第七篇、旧来源锚点及页面边界，同时检查 Eveneedle 两个入口地址和首页不再重复原图。原有全部八篇文字/题名/问题、引语、图注、三个 Diagram、透镜、真实拨盘/触控模拟、阅读返回、320/390/768px 和 reduced motion 检查保留。没有浏览器异常或失败公开资源。

## 实际画面

- [首屏](desktop.png) / [整页](full-home.png)
- [Eveneedle 作品区](project.png) / [手机作品区](mobile-project.png)
- [手机 Sparks 区](mobile-sparks.png) / [手机统一来源区](mobile-sources.png)
- [关联区](connection.png)

截图是实际运行状态。触控为 Chrome 模拟，不声称实体手机或 Safari 验证。工程结果不等同于作者最终审美接受；旧版本及其证据保留。最终合并与线上状态以对应 PR / Actions 和部署后实际核对为准。
