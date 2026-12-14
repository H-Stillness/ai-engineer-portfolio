# 钟亚杰 · AI 应用工程师个人简历与博客

> A zero-build, geek-style portfolio site for an LLM / Agent application engineer — resume, projects, and 18 CSDN articles in one static page.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-EdgeOne%20Makers-8FE0A8?style=flat-square)](https://geek-portfolio-ola5dosf.edgeone.cool?eo_token=697bedadba5e0d94f9d27f0f5c24d572&eo_time=1796280785)
![Static Site](https://img.shields.io/badge/Build-None%20required-26312F?style=flat-square)
![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-26312F?style=flat-square)

## 一句话介绍

这是一个把「个人简历」和「技术博客索引」放在一起的单页网站：用极简的终端/工程图纸视觉，展示 AI 应用开发工程师的技能、经历、三个 Agent 项目和 18 篇 CSDN 技术文章。

## 在线体验

**[打开 Live Demo](https://geek-portfolio-ola5dosf.edgeone.cool?eo_token=697bedadba5e0d94f9d27f0f5c24d572&eo_time=1796280785)**

> 这是 EdgeOne Makers 的带鉴权预览地址。若链接过期，在本仓库重新部署即可。

**页面结构示意（非截图）：**

![页面结构示意](docs/preview.svg)

## 它解决什么问题

- 招聘方打开一个链接，3 秒内看到「你是谁、做什么、有什么硬指标」。
- 博客文章散落在 CSDN，用一页表格化列表集中呈现，并保留原文链接与阅读量。
- 不依赖任何框架、CDN、外部字体或远程图片，离线打开也能完整阅读。

## 页面结构

| 区块 | 内容 |
|---|---|
| 01 简介 | 姓名、定位、`$ whoami` 身份卡、3 个关键指标（98.4% 意图识别 / 100+ MCP 工具 / 1000+ 并发） |
| 02 技能 | LLM & Agent、模型工程、后端与架构、工程栈四组标签 + 原文专业能力要点 |
| 03 经历 | 公司任职与成果指标、教育背景、课程 / 奖项 / 社团折叠区 |
| 04 项目 | PlcAgents（星码）、企业级运营 AI Agent 平台（小星）、AI 辅助短剧创作平台 |
| 05 博客 | CSDN 18 篇文章：标题 / 链接 / 日期 / 阅读量 |
| 06 联系 | 邮箱、手机、CSDN 主页 |

## 项目亮点

- **零构建**：没有 `package.json`、没有打包步骤；本地文件与线上部署逐字节一致。
- **设计系统**：`:root` 统一管理色彩 / 字体 / 间距 / 动效 token；冷石墨 + 磷光绿 + 仪表琥珀，克制无渐变。
- **响应式**：640 / 1024 / 1280 断点，320px 无横向滚动；博客列表在窄屏改为行化布局但保留读屏语义。
- **无障碍**：skip link、`aria-current` 导航高亮、语义化表格、44px 触控目标、`prefers-reduced-motion` 降级、无 JS 时内容全部可读。
- **渐进增强**：JS 只负责导航高亮、邮箱复制与回到顶部；禁用 JS 页面完全可用。
- **内容可追溯**：`content.md` 是唯一文案源，所有数字与链接都可回溯到简历 PDF 与 CSDN 主页。

## 技术栈

Plain HTML · CSS Variables · Vanilla JavaScript · EdgeOne Makers

## 快速开始

不需要安装任何依赖：

```bash
# 方式一：直接双击 index.html
# 方式二：在目录下起任意静态服务，例如
python -m http.server 8080
```

然后访问 `http://127.0.0.1:8080`。

## 目录结构

```
.
├── index.html      # 单页完整内容
├── styles.css      # 设计 token + 组件样式
├── main.js         # 渐进增强：导航高亮 / 邮箱复制 / 回到顶部
├── favicon.svg     # 本地 SVG 图标
├── content.md      # 唯一文案源（简历 + 博客抓取）
└── README.md
```

## 数据来源

- 简历：`LLM&Agent 应用工程师.pdf`
- 博客：https://blog.csdn.net/Ernestjackson

## 作者

钟亚杰 · AI 应用开发工程师 · LLM / Agent / RAG / 工业 × AI

- CSDN：https://blog.csdn.net/Ernestjackson
- Email：507838970@qq.com
- GitHub：https://github.com/H-Stillness
