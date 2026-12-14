# 内容数据源（Source of Truth）

> 本文件由简历 PDF《LLM&Agent 应用工程师.pdf》与 CSDN 博客主页公开信息整理而来，供视觉/体验/工程各阶段共同引用。
> 网站所有文案必须来自本文件，不得虚构经历、数据或联系方式。

## 1. 个人名片

- 姓名：钟亚杰
- 常用昵称：小星 / 开星（项目「小星」以其命名）
- 定位：AI 应用开发工程师 · LLM / Agent 方向 · 工业 × AI 交叉
- 男 | 25 岁 | 籍贯：常德 | 共产党员
- 手机：19974009256
- 邮箱：507838970@qq.com
- CSDN：https://blog.csdn.net/Ernestjackson
- 工作年限：1 年
- 研究方向：人工智能在农业生产中的应用、大模型应用部署、Agent 应用；人工智能在教育中的应用、智能学习系统开发、教育机器人与 Agent 应用

## 2. 教育经历

| 时间 | 学校 | 学历 / 专业 |
|---|---|---|
| 2023–2026 | 湖南农业大学 | 硕士 · 农业工程与信息技术（计算机相关） |
| 2019–2023 | 湖南农业大学 | 本科 · 教育技术学 |

相关课程：Python 编程、机器学习、深度学习、计算机网络、数据库系统、操作系统、农业信息化、精准农业技术、人机交互设计、教育数据挖掘、学习管理系统（LMS）开发、Web 前端与后端开发。

## 3. 专业技能（原文要点）

- 熟悉大语言模型应用开发与 Agent 系统架构，具备 Prompt Engineering、结构化 JSON 输出、多轮对话与长上下文管理经验。
- 掌握 LLM 微调（SFT / LoRA），熟悉基于 LLaMA Factory 的训练、推理与自动化评估流程。
- 深度使用 LangGraph（ReAct）构建智能 Agent，实现任务编排、工具调用与自动化执行。
- 熟悉长上下文优化方案（分层摘要 + 向量检索），有效降低 Token 消耗并保持内容一致性。
- 精通 FastAPI / WebSocket / Celery / Redis，构建高并发、流式推理与异步任务系统。
- 具备从 LLM 原型验证到生产级系统上线的完整工程化交付经验。

建议技能标签分组（仅用于排版，不新增能力）：
- LLM & Agent：LLM 应用开发 / Prompt Engineering / 结构化 JSON / LangGraph ReAct / Function Calling / Mem0 / RAG / 长上下文工程
- 模型工程：SFT / LoRA / LLaMA Factory / BGE 中文 Embedding / ONNX Runtime / PaddleOCR / 自动化评估
- 后端与架构：FastAPI / WebSocket / Celery / Redis / Flask / Pydantic AI /异步任务 / SSE 流式交互
- 工程栈：Python / C# / WPF / ASP.NET Core / SQLite / Docker / MCP 工具封装 / 结构化参数校验

## 4. 工作经历

### 深圳市大梦龙途文化传播有限公司 · AI 工程师 · 2025.09–2026.03

- 参与 AIGC / 大模型应用方向多模态内容生成平台研发，涵盖图像、视频、语音生成与 AI Agent 自动化。
- 参与 ComfyUI 图像生成平台、LoRA 微调 Agent、AI 短剧创作平台、LLM 智能助手等多个平台级项目。
- 基于 FastAPI + WebSocket + Celery + Redis 构建高并发 AI 服务，支持流式生成与异步任务调度。
- 集成 ComfyUI、LangGraph（ReAct），实现多图融合、自动微调与生图工作流编排。
- 负责多模态模型（图像 / 视频 / 语音 / 文本）的部署测试与效果评估。
- 设计并验证多种沉浸式视频生成与内容创作方案，覆盖娱乐、短剧与社交场景。

实习成果（原文数据）：
- 完成 4 个平台级项目落地，实现图像生成、LoRA 微调、长文本生成与智能对话完整闭环。
- 独立完成 20+ 多模态模型 / Pipeline 的部署与测试，并输出模型选型与性能评估报告。
- 图像生成速度提升 70%，大模型二次加载速度提升 10×。
- API 响应时间由 8s 降至 2s，系统支持 1000+ 并发用户。
- 长文本创作 Token 消耗降低 60%，多轮对话成功率 > 95%。
- 系统稳定运行 7×24 小时，整体错误率 < 0.5%。

## 5. 项目经历

### 项目一：PlcAgents（星码）—— 工业自动化 AI 智能体平台
- 角色：负责人（独立完成）
- 时间：2026.09 – 至今
- 内容：面向工业自动化工程场景，独立开发基于大语言模型的 PLC 智能体平台，将自然语言交互与西门子 TIA Portal 工程操作结合，支持 PLC 程序生成、HMI 画面配置、硬件组态及在线监控，构建「需求理解—知识检索—工具执行—编译诊断—反馈修正」的任务闭环。
- 智能体与工具编排：设计「规则优先 + 小模型兜底」的意图识别机制，结合多轮上下文推荐业务工具；实现按需加载工具组、结构化参数校验与角色权限控制，支持工具动态加载及跨轮次能力恢复。
- RAG 与上下文工程：实现多格式文档解析、Token 分块、Embedding 向量检索及关键词 / 数字匹配重排；结合历史摘要、工具结果折叠与 Mem0 长期记忆，管理长对话上下文，避免历史业务数据被错误复用。
- 可靠性与模型评测：构建事实来源校验、数据源路由校验与回复一致性检查，拦截异常结果并触发纠偏；结合主备模型回退、重复输出熔断及调用次数限制，提高智能体运行稳定性。
- 业绩：建立覆盖 125 条用例的评测集，主意图识别准确率 98.4%（123/125）；按需工具组对照评测每组 250 次端到端对话，工具命中率由 86.3% 提升至 90.1%（+3.8pp），CRM 场景平均工具调用次数由 3.15 降至 2.89（-8.3%）。
- 其他：打通「自然语言提问—业务取数 / 文档检索—结果分析—报表生成」流程，支持 PDF、PPT、Excel 输出及项目周报自动生成。
- 技术细节：基于 OpenAI 兼容接口实现多轮 Function Calling 与 SSE 流式交互，100+ 工程操作封装为 MCP 工具；BGE 中文嵌入模型 + ONNX Runtime 本地语义检索；结构化参数转 PLC 工程 XML，支持导入与编译诊断；PaddleOCR ONNX 截图文字提取；C# / WPF / ASP.NET Core / SQLite 桌面端与会话持久化；备用模型切换。
- 状态：已进入 PLC 部门内部试用与联调阶段。

### 项目二：企业级运营 AI Agent 平台（小星）
- 角色：负责人（独立完成）
- 时间：2026.07 – 2026.10
- 内容：面向制造企业运营场景，构建基于 Pydantic AI 与 Flask 的大模型智能体平台，集成 CRM、金蝶 ERP、钉钉及报价系统，实现自然语言驱动的项目工时、成本利润、库存物料查询，以及知识问答、项目周报生成和定时任务执行，提供 Web 与钉钉双端交互。

### 项目三：AI 辅助短剧创作平台
- 角色：负责人（独立完成）
- 时间：2026.01 – 2026.02
- 内容：基于 Claude API 支持故事大纲、人物小传及 80–100 集长篇剧本的自动化生成；通过工作流引擎、分层上下文管理与异步架构，解决长文本上下文窗口受限、生成等待时间长与并发能力不足问题。
- 业绩：单工作流连续生成 80–100 集剧本，分层摘要 + 向量检索使上下文 Token 消耗降低 60%；首字响应 < 500ms，API 响应由 8s 降至 2s（P95 < 3s），支持 1000+ 并发用户，用户感知延迟降低 70%；FastAPI WebSocket 流式推送与断线重连；数据库查询性能提升 80%，测试覆盖率 > 75%；Docker 化部署与异步任务调度；可插拔 Skills 系统与断点续传工作流引擎。

## 6. 荣誉奖项

- 校级 B 类奖学金：2024.09、2025.09
- 第四届人工智能创新大赛二等奖：2023.01
- 校级优秀团员：2022.06
- 校级二等奖学金：2021.09
- 院级三好学生：2020.09
- 「舞林盛典」一等奖：2019.12
- 全国青少年舞蹈比赛「索尔杯」二等奖：2012.10

## 7. 社团与其他经历

- 文娱委员：2019.09–2023.06。策划并执行多场校级活动，负责流程设计与资源协调；组织并编排节目带队参赛，获校级优秀组织奖，班级凝聚力提升 40%+。
- 体舞社团 技术队长：2021.01–2022.01。构建训练与排练流程，负责任务拆解与进度管理；带队参赛获校级团体一等奖（TOP3%），团队成员留存率 100%。

资格证书：计算机二级、CET-4。

## 8. 博客数据（CSDN 公开主页，抓取时间 2026-12-03）

主页：https://blog.csdn.net/Ernestjackson
博主：Ernestjackson · IP 属地：湖南省 · 等级 2 · 新秀勋章 / 创作能手 · 访问 1 万+ · 积分 208 · 排名 217 万+

文章列表（标题 / 链接 / 发布日期 / 阅读量）：

1. 彻底搞懂 python 的类 — https://blog.csdn.net/Ernestjackson/article/details/148898081 — 2025-06-25 — 936
2. python 邮件协议 — https://blog.csdn.net/Ernestjackson/article/details/126310531 — 2022-08-12 — 496
3. python 日志记录 — https://blog.csdn.net/Ernestjackson/article/details/126310504 — 2022-08-12 — 1155
4. 网络编程 socket — https://blog.csdn.net/Ernestjackson/article/details/126310413 — 2022-08-12 — 340
5. Linux 的 5 种 IO 模型 — https://blog.csdn.net/Ernestjackson/article/details/126310394 — 2022-08-12 — 249
6. 上下文管理器 — https://blog.csdn.net/Ernestjackson/article/details/126310354 — 2022-08-12 — 680
7. NAT、SNAT、DNAT 以及基于 iptables 的 DNAT 和 SNAT 将 web 服务器发布的搭建 — https://blog.csdn.net/Ernestjackson/article/details/126254739 — 2022-08-09 — 531
8. 计算机网络参考模型 — https://blog.csdn.net/Ernestjackson/article/details/126185193 — 2022-08-05 — 1291
9. 计算机网络的概念 — https://blog.csdn.net/Ernestjackson/article/details/126185176 — 2022-08-05 — 1924
10. ssh 服务 — https://blog.csdn.net/Ernestjackson/article/details/126185143 — 2022-08-05 — 377
11. 开机启动流程 — https://blog.csdn.net/Ernestjackson/article/details/126185056 — 2022-08-05 — 1383
12. python 的面向对象 — https://blog.csdn.net/Ernestjackson/article/details/126184926 — 2022-08-05 — 224
13. python 的迭代器和生成器 — https://blog.csdn.net/Ernestjackson/article/details/126184886 — 2022-08-05 — 335
14. 函数式编程与高阶函数 — https://blog.csdn.net/Ernestjackson/article/details/126184820 — 2022-08-05 — 242
15. python 的 threading 模块 — https://blog.csdn.net/Ernestjackson/article/details/126184730 — 2022-08-05 — 4259
16. 进程 VS 线程 — https://blog.csdn.net/Ernestjackson/article/details/126184537 — 2022-08-05 — 197
17. Linux 操作系统的五大子系统 — https://blog.csdn.net/Ernestjackson/article/details/126184363 — 2022-08-05 — 2434
18. python 的闭包和装饰器 — https://blog.csdn.net/Ernestjackson/article/details/126062771 — 2022-07-29 — 361

## 9. 硬性约束

- 网站为个人简历 + 博客文章列表的单页站点，静态直出、无构建步骤，保证 `D:\test\geek-portfolio` 本地文件与 EdgeOne Makers 部署内容逐字节一致。
- 项目目录：`D:\test\geek-portfolio`（不要写入 `D:\test\TestWorkstation_Recipe`，该目录含 847MB 无关数据且属于用户资料，禁止改动/删除）。
- 视觉关键词：极客风、简洁、大气、高级、信息结构清晰；深色终端 / 代码编辑器气质，克制的高级感，避免花哨特效。
- 必须包含区块：个人简介、技能、经历、项目、博客文章列表、联系入口。
- 所有外链新标签页打开并带 `rel="noopener noreferrer"`。
- 联系方式来自简历原文，不得臆造 GitHub / 微信等未提供的渠道。
