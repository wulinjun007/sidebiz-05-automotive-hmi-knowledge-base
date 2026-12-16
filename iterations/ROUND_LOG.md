# 5 轮去 AI 味迭代记录（方向 05）

检索参考（2026-12-16 America/Los_Angeles）：汽车座舱工业仪表 + 人因实验室气质；GitHub 前端克制规范。视觉：哑光钛黑 / 炭金属 / 琥珀仪表橙 / 告警红 / 冷白数据，区别于方向 01（游戏投影）、02（暖石纸墨）、03（米白赤陶）、04（石墨钴蓝蓝图）。

## R1
- 发现：初稿易滑向白底三列 + 紫蓝霓虹「AI 感」
- 改动：`--bg #0e1114`、金属分割线、`--amber #e0892f` / `--alert #d64545`
- 验证：CSS 无 purple/violet/neon/cyber 关键词 → PASS

## R2
- 发现：套话风险（赋能/闭环/一站式/打造）
- 改动：证据口径前置；动作句；已知/未知分列；标明示意≠实车
- 验证：正文避免禁用套话（迭代说明除外）→ PASS

## R3
- 发现：纯静态说明书
- 改动：四场景分心约束校验台 + 三分支可切换文案
- 验证：本地切换 .scene 变更 meter/DOM → PASS

## R4
- 发现：缺结构化图示
- 改动：18 库 SVG + branch-flows；保留 StateGraph/Eval/VHAL 英文名
- 验证：diagrams/*.svg 可被 object 加载 → PASS

## R5
- 发现：现场质感不足；jpg 在 Pages 可能 404
- 改动：三张场景图 + assets-data-*.js base64 回退；等宽 kicker
- 验证：dump-dom 含完整标题与各 section；HTTP 本地 200；本盒 Chrome headless 对复杂页仅绘出背景色（环境限制，与同日方向04对照亦近乎纯色），故以 DOM/资源核验为准，截图仅作流水记录

## 部署约定
- 仓库：https://github.com/wulinjun007/sidebiz-05-automotive-hmi-knowledge-base （main + gh-pages）
- 未创建自定义 Actions workflow；使用 gh-pages 分支静态部署
- 预期：https://wulinjun007.github.io/sidebiz-05-automotive-hmi-knowledge-base/


## 线上核验（America/Los_Angeles 会话当日）
- https://wulinjun007.github.io/sidebiz-05-automotive-hmi-knowledge-base/ → HTTP 200
- styles.css / app.js / report.md / diagrams/repo-01.svg / branch-flows.svg / assets-data-*.js / samples/verified-repos.json / iterations/ROUND_LOG.md → HTTP 200
- 仓库：https://github.com/wulinjun007/sidebiz-05-automotive-hmi-knowledge-base （main + gh-pages）
- 未创建自定义 Actions workflow；使用 gh-pages 分支静态部署
- has_pages=true（公开探测）
