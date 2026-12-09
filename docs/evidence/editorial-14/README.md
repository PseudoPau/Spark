# Editorial 14 · 阅读与发现 · 实际验证

2026-12-09。源自作者对页面长度、体验节奏、重点及入口的直接询问，以及“来源与制作整个模块要去掉”的明确要求。实现巨大字标/整幅透镜之后的四视图内容区；默认保留首版不对称文章目录。访客来源/制作模块、方法折叠区及独立重复摘录已删除；仓库历史和正文出处保留。

## 可见结果

- [桌面默认首页](full-home.png)、[手机默认首页](full-mobile.png)、[不对称目录](contents.png)。
- [桌面短想法视图](1440-spark-machine-view.png)、[手机短想法视图](390-spark-machine-view.png)：入口、当前选择和真实拨盘同时可见。
- [桌面作品视图](1440-artifact-view.png)、[手机作品视图](390-artifact-view.png)：真实 Eveneedle 预览、正式入口与相关正文。
- [关联实验](connection.png)、[完整阅读](reader.png)、[手机阅读](mobile-reader.png)。
- [实际交互录屏](interaction.webm)：正常运动拨盘提交、透镜拖动与阅读返回。录制中内容由实际输入更新。

## 页面高度

用 Chrome、相同默认内容和 reduced-motion，分别构建上一版 `e867a7e` 与本轮产物，等待内容完成后读取 `document.documentElement.scrollHeight`。这些是默认首页的页面高度，不是性能或用户偏好指标。[原始数值](length.json)。

| 视口 | 上一版 | 本轮 | 减少 |
| --- | ---: | ---: | ---: |
| 1440 × 1000 | 4968px | 2540px | 49% |
| 390 × 844 | 4890px | 1721px | 65% |

减少来自移除重复/制作模块和一次只显示一个内容视图；不是删除八篇正文或缩小封面字号。切换短想法、关联或作品后高度按所选内容变化。

## 检查与结果

```
node --test tests/content-admin.mjs tests/optical-model.mjs
# 2 passed
python3 -m unittest discover -s tests -p 'test_*.py'
# 7 passed
python3 scripts/build.py --check
# Spark export matches all sources and assets.
PLAYWRIGHT_MODULE=/Users/zhwei/Documents/dev/graybox/eyes/node_modules/playwright/index.mjs \
CHROME_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' \
node tests/publication-browser.mjs
# 18 browser check groups passed; exceptions/resource errors []
git diff --check
# passed
```

[浏览器完整报告](report.json) 记录实际 Chrome 版本与检查组。覆盖单一可见面板、tab 状态/方向键/Home/End、直达刷新/浏览器返回、选中内容和关联展开在切换/阅读返回时保留、真实拨盘刻度与文章对应、透镜鼠标/键盘/触控模拟、八篇完整现行正文、三幅有出处的 Diagram、原图图注、序言/段落/连续阅读、320/390/768px 无横向溢出、reduced-motion 与正常运动提交时机。

一次检查在 hash 已改变但路由尚未处理完时立即断言 Spark 010，观察到旧条目；检查现等待实际条目更新后再断言，未放宽内容预期。最终完整检查通过。

这是工程与实际渲染证据，不代表作者最终审美接受。没有执行外部发布留言、修改其他仓库、引入服务或伪造来源。上线状态另由 GitHub Pages 的实际部署结果确认。
