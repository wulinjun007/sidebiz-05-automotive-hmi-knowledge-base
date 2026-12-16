# 方向 05 完整长文报告

> 站点：https://wulinjun007.github.io/sidebiz-05-automotive-hmi-knowledge-base/
> 仓库：https://github.com/wulinjun007/sidebiz-05-automotive-hmi-knowledge-base
> 本地：/workspace/sidebiz-sites/05-automotive-hmi-knowledge-base/
> 检索与核验时区：2026-12-16 America/Los_Angeles

## 证据口径（必须先读）

- 分组：核心精选｜证据类型：**邻近外推**（见 `30_direction_task_briefs.md` 方向 05）。
- 国内平台**未找到**汽车 HMI 模板或知识库的**直接成交**证据。
- 邻近参照（第三方榜单累计已售，≠全站/月销，≠本方向收入）：知识库类中位约 69 元；品牌方案库约 199 元档等。
- 目标人群规模、付费意愿、可接受价格：**未知**。
- 本报告不编造实车标定数据、销量或 Stars 以外的「营收」。

## 第一件事：专家四点 + 重写需求

### ① 顶尖专家会多做的事
NHTSA/ISO 15007 视线离开、误触与认知负荷验收；驾驶相关 vs 信息娱乐的显示权责（ASIL 语境意识）；多模态语音打断仲裁；弱网/传感器降级与冷启动帧率；可复现 Eval，而非观感评审。

### ② 一手素材
脱敏实车录屏与逐帧日志、授权范围内量产规范、法规标准原文、CAN/状态机日志、眼动与任务时间原始表、OTA 前后对照——不是自媒体拼盘。

### ③ 方法与工具
任务分析、状态机、对抗红队、基线对照。工具：Kanzi/Unity/Unreal/ProtoPie/Figma、人因台架、LangGraph/Dify、Promptfoo、AAOS 多屏模拟等。

### ④ 客观依据
状态机节点哈希复现、故意违规检出率、公开 commit 与试跑指令、标准条文引用、来源截图哈希；缺凭证标未验证。

### 重写需求（摘要）
7 天验证结构化拆解知识库；MVP 按场景×交互维度；每篇含来源/状态机/人因表/失败案例；价格仅邻近假设；禁止未授权资产与伪数据。

## 第二件事：年薪分层 AI

| 层级 | AI 角色 | 方向 05 |
|---|---|---|
| 30–80w | 效率放大器 | 拆帧摘要、状态表草稿、作品集骨架；人审全量 |
| 100–300w | 自动化实验台 | Agent 流水线 + Eval + 多模型复核 |
| 500w–千万 | 假设+红队 | 新可测性标尺；叫停堆截图路线 |
| 上亿 | 路线沙盘 | 资源下注；AI 只做反证（非本阶段） |

可迁移结论：先写裁判（2s/误触/语音抢占），再让 AI 批量拆解；失败案例进作品集。

## 第三件事：GitHub ×18

- 统一样题见 `samples/verified-repos.json`。
- 查询词：automotive HMI cockpit UI、smart cockpit agent、qt automotive HMI、langgraph multi agent、ragflow knowledge base、multimodal voice agent interrupt 等。
- Top3：`yancent-dao/cockpit-agent-sim`（源码可见）、`langchain-ai/langgraph`（实测受限）、`promptfoo/promptfoo`（实测受限）。
- 最值得移植：人因红线 Eval 子集 + LangGraph checkpoint 恢复。
- 本机缺完整 Docker/模型 Key：Top 工作流标「实测受限」，附可复制复现命令。

## 第四件事：7 问结论
先做可复现条目与 Eval；砍无来源炫图；护城河在迭代与投递闭环；7 天公开 5 篇+校验台；坏消息（无人付费）可接受则验证，否则停。

## 第五件事：站点与部署
- 视觉：哑光钛黑/炭金属 + 琥珀仪表橙 + 告警红 + 冷白数据（区别于 01–04）。
- 交互：分心约束校验台（ADAS/语音/隧道/盲操空调）+ 三分支图 + 18 SVG。
- 部署：public 仓库；`main` + `gh-pages`；**无**自定义 Actions；Pages 用 `gh-pages` 根目录。

## 第六件事：100×（不改代码）
杠杆在规则引擎前置、Eval 优化提示、checkpoint 续跑、模拟器批量标注、知识图谱关联；「100×」待实验验证，不把换大模型当主杠杆。

## 第七–十件事
20 风险表、20 思维模型 + 车载补充模型、5 轮去 AI 味（见 `iterations/ROUND_LOG.md`）、验证说明仅在站点 `#verify`。

## 限制（如实）
- GitHub MCP 曾触发速率限制；部分仓库经 `cursor-github` / 先前 `listCommits` 核验。
- 未在本机完整跑通 Dify/RAGFlow Docker 全链路（缺环境/Key）→ 标实测受限。
- 校验台数值为教学示意，非实车标定。
