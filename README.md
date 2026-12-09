# TywKit

<div align="center">

**给 AI 编程用的「上下文工作台」——把需求、代码、Diff、配置加工成 Agent 能直接吃的结构化输入。**

[![Deploy](https://github.com/tangyuewei/tyw-kit/actions/workflows/deploy.yml/badge.svg)](https://github.com/tangyuewei/tyw-kit/actions/workflows/deploy.yml)
[![Tools](https://img.shields.io/badge/tools-96-brightgreen.svg)](#工具矩阵)
[![i18n](https://img.shields.io/badge/i18n-中文%20%2F%20English-orange.svg)](#中英文与移动端)

[在线使用](https://tools.tangyuewei.com) · [报告问题](https://github.com/tangyuewei/tyw-kit/issues)

</div>

---

## 为什么是 TywKit

市面上的在线工具站大多停留在「格式化一段字符串」。TywKit 的定位是 **AI 编程上下文工作台**：它不只做转换，还把产物组织成 Agent 可直接消费的结构——七段式 Prompt、XML 上下文包、`AGENTS.md` / `CLAUDE.md` / `SKILL.md` 骨架、Spec Kit 三件套、Review Prompt、Token 预算。

**核心原则**

- **本地优先**：所有计算在浏览器内完成，不上传、不存储、无账号。
- **零构建部署**：原生 HTML + CSS + JavaScript，没有 npm 运行时依赖；`npm` 仅用于开发期测试。
- **工具间可串联**：通过 `sessionStorage` handoff，把 A 工具的输出一键带到 B 工具（如 Schema → Compose、Diff → Commit Prompt、正则 → 正则解释器）。
- **不假装智能**：所谓「智能」都是确定性模板 + 本地规则，文案明确写「生成 Prompt」而非「AI 智能优化」。

## 亮点功能

### AI 编程工具（16 个）

| 工具 | 作用 |
|---|---|
| Prompt 构造器 | 23 个技术角色 × 18 个场景模板，变量槽 + 七段式（角色 / 目标 / 上下文 / 约束 / 输入 / 输出要求 / 验收标准）合并 |
| Token 预算器 | CJK / 英文 / 代码 / emoji 启发式估算，上下文窗口占用与剩余预算 |
| 上下文打包器 | 多文件卡片 → `<context><file path="...">…` 结构化 XML，支持 token 标注与敏感文件跳过 |
| Agent 配置生成器 | 生成 `AGENTS.md` / `CLAUDE.md` / `SKILL.md` 骨架 |
| Diff 交接生成器 | `git diff` → Commit Message 或 Code Review Prompt |
| Spec 骨架生成器 | 一句话需求 → `spec.md` / `plan.md` / `tasks.md` 三件套 |
| Schema 转换器 | JSON ↔ YAML ↔ TS interface / JSON Schema 多向转换 |
| 正则解释器 | 逐段词法解释、flags 说明与回溯风险提示 |
| Prompt 结构检查 | 七段式完整度、未填变量与模糊词检测 |
| 验收标准生成器 | 需求 → Given/When/Then 验收项与非目标 |
| 测试矩阵生成器 | 接口签名 → JUnit / pytest 四类测试骨架 |
| PR 描述生成器 | diff / commit → 变更、影响、验证、回滚四段 |
| CHANGELOG 生成器 | Conventional Commits → 分组版本条目 |
| 上下文包体检 | 敏感信息、重复文件与 Token 预算扫描 |
| MCP 配置生成器 | stdio / http 两类 `mcpServers` 片段 |
| SKILL.md 校验器 | frontmatter、章节、示例与长行检查 |

### 传统开发工具（80 个）

覆盖前端、后端、运维、数据编解码、文本处理、生成器、开发参考八大分类，详见下方工具矩阵。

## 工具矩阵

<details>
<summary><b>AI 编程 · 16</b></summary>

Prompt 构造器 · Token 预算器 · 上下文打包器 · Agent 配置生成器 · Diff 交接生成器 · Spec 骨架生成器 · Schema 转换器 · 正则解释器 · Prompt 结构检查 · 验收标准生成器 · 测试矩阵生成器 · PR 描述生成器 · CHANGELOG 生成器 · 上下文包体检 · MCP 配置生成器 · SKILL.md 校验器

</details>

<details>
<summary><b>前端工具 · 13</b></summary>

HTML 实体 · CSS 单位转换 · 颜色与渐变生成 · Flex / Grid 代码生成 · CSS 压缩 / 格式化 · User-Agent 解析 · HTTP 状态码速查 · npm 版本号比较 · URL 解析与重建 · URL Slug 生成 · 设备与环境信息 · SVG 占位图生成 · WCAG 对比度检查

</details>

<details>
<summary><b>后端工具 · 19</b></summary>

URL 编解码 · Cron 速查 · 中文编码转换 · JSON ↔ XML · SQL 格式化 / 压缩 · 文本转义三合一 · Go struct ↔ JSON 标签 · Java 异常堆栈解析 · MIME / Content-Type 速查 · Basic Auth 编解码 · Spring 配置互转 · 配置脱敏 · Maven 常用操作（命令 / 镜像 / 本地 JAR / 依赖树） · Cron 生成器 / 校验 · Mapper ↔ XML 骨架 · EXPLAIN 字段解读 · JVM 参数生成器 · Nacos 配置片段 · curl 命令生成器

</details>

<details>
<summary><b>运维工具 · 22</b></summary>

Linux 权限转换 · 命令行速查 · Docker Compose 片段生成 · 连接池参数估算 · Redis Key 命名与 TTL 速查 · MQ 消息体格式化 · Elasticsearch Query DSL 模板 · 端口与服务速查 · .env 格式校验 · Nginx 配置片段生成 · SSH 命令生成 · 文件上传 / 下载 · SSH Config 生成 · 防火墙端口规则 · MySQL 客户端命令 · Redis 客户端命令 · Java 启停脚本 · IPv4 子网计算器 · docker run → Compose · systemd unit 生成器 · 日志模式提取与脱敏 · 国内镜像加速配置

</details>

<details>
<summary><b>数据编解码 · 16</b></summary>

JSON 工具箱 · Base64 编解码 · JWT 解码 · 哈希计算 · 整数进制转换 · 列表转换 · JSON 与 CSV 互转 · XML 格式化 · YAML 格式化 · TOML 与 JSON 互转 · 文件与 Base64 互转 · Markdown 转 HTML · JSONPath 测试器 · JSON 差异对照 · CSV → SQL INSERT · 双语词条对齐检查

</details>

<details>
<summary><b>文本处理 · 5 / 生成器 · 5</b></summary>

文本工具箱 · 正则测试器 · 文本 Diff · Markdown 目录生成 · Commit Message 校验 ｜ UUID 生成器 · 密码生成器 · 时间戳转换 · 颜色转换 · .gitignore 生成器

</details>

> 首页支持两级 Tab（AI 工具 / 传统工具）、分类筛选、关键词搜索与 `Cmd/Ctrl + K` 命令面板。

## 快速开始

```bash
git clone https://github.com/tangyuewei/tyw-kit.git
cd tyw-kit
python3 -m http.server 8080
# 打开 http://localhost:8080
```

无需 `npm install` 即可使用——站点本身零依赖、零构建。

## 技术架构

```
index.html                  页面入口与静态文案（data-i18n 标记）
assets/css/main.css         视觉系统、响应式、reduced-motion 降级
assets/js/core.js           工具注册中心、UI 助手、i18n 基础设施
assets/js/app.js            首页渲染、分类/Tab/搜索、命令面板、hash 路由
assets/js/tools/*.js        22 个工具模块 + 3 个公共助手（P0 / Roadmap / Mirror），按分类组织
```

- **工具注册**：`window.TywKit.register({ id, name, desc, icon, tags, category, html, init })`。
- **路由**：Hash 路由 `#/tool-id`，支持浏览器前进后退与直接打开。
- **跨工具 handoff**：`sessionStorage['tywkit:handoff']`，避免复制粘贴。
- **安全**：用户文本一律写入 `textContent` / `textarea.value` / 白名单 `U.table`；Markdown 预览先转义再生成白名单标签，无 `innerHTML` 拼接用户数据。

## 中英文与移动端

- **双语**：右上角 `EN` / `中` 切换，`localStorage` 持久化；zh/en 各 **2656** 条词条一一对应，搜索关键词双语可命中。
- **纯数据不翻译**：HTTP 状态码说明、命令速查、端口表、GBK 字库等静态数据保留原文；示例输入（如「你好 tyw」）保持原样。
- **移动端**：覆盖 320–820px，双栏转单列、统计 2×2、chip 横滚、按钮 ≥44px、输入字号统一 16px（防止 iOS Safari 聚焦缩放）。
- **可访问性**：支持 `prefers-reduced-motion` 降级，动效关闭后内容依然完整可见。

## 测试

```bash
npm install          # 首次运行；仅安装开发依赖，不影响零构建部署
npm test             # 运行全部单测（vitest run）
npm run test:watch   # 开发时监听文件变化
```

测试在 happy-dom 中按 `index.html` 的顺序加载真实工具脚本，通过渲染工具 HTML、调用 `init()`、点击按钮 / 触发 input 事件断言输出，覆盖纯本地转换、边界条件与 i18n 渲染。测试不改动生产代码，也不需要网络。

当前 **127/127 通过**：原有 37 项（17 基础 + 20 P0 专项）+ 扩展规划 83 项 + 镜像与合并专项 7 项。验收遍历全部 96 工具的渲染与 `init()`，并对 26 个扩展工具执行默认输入与清空输入双轮按钮遍历，检查渲染后 DOM 的 `textContent` 与 `placeholder` / `title` / `aria-label` 属性。

## 部署

项目已配置两种部署方式，**二选一即可，不要同时启用**。

### 方式 A：Git 集成（推荐，push 即上线）

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选中本仓库。
2. 构建配置：Framework preset `None`；Build command 留空；Build output directory `.`（仓库根目录）。
3. 在 **Custom domains** 添加 `tools.tangyuewei.com`。
4. 仓库中的 `wrangler.toml` 会被 Cloudflare 自动读取（项目名 `tyw-kit`）。

### 方式 B：GitHub Actions（直接上传）

1. 在仓库 **Settings → Secrets and variables → Actions** 添加：
   - `CLOUDFLARE_API_TOKEN`（权限：Account → Cloudflare Pages → Edit）
   - `CLOUDFLARE_ACCOUNT_ID`（Dashboard 右侧栏可查）
2. 确保 Pages 项目已存在（`tyw-kit`）。
3. 推送到 `main` 触发 `.github/workflows/deploy.yml`。

> 自定义域名在 Cloudflare Dashboard 的 Pages 项目里添加；仓库中的 `CNAME` 是给其它静态托管平台兼容用的，Cloudflare Pages 不依赖它。

## 目录说明

| 文件 | 说明 |
|---|---|
| `assets/js/tools/ai.js` | 8 个 AI 编程工具、角色/场景模板、双层翻译机制 |
| `assets/js/tools/roadmap-common.js` | 扩展工具工厂：i18n 词条注册、表单构造、运行 / 复制 / 清空 |
| `assets/js/tools/ai-workflow.js` | 8 个 AI 闭环工具（检查 / 验收 / 测试矩阵 / PR / CHANGELOG / 体检 / MCP / Skill） |
| `assets/js/tools/backend-extra.js` | 6 个后端工具（Cron / MyBatis / EXPLAIN / JVM / Nacos / curl） |
| `assets/js/tools/ops-extra.js` | 4 个运维工具（CIDR / Compose / systemd / 日志脱敏） |
| `assets/js/tools/data-extra.js` | 4 个数据工具（JSONPath / JSON Diff / CSV→SQL / i18n 对齐） |
| `assets/js/tools/text-extra.js` | 3 个文本与生成工具（TOC / Commit 校验 / gitignore） |
| `assets/js/tools/frontend-extra.js` | WCAG 对比度检查 |
| `assets/js/tools/convert.js` | 8 个数据转换工具（进制/列表/CSV/XML/YAML/TOML/文件/Markdown） |
| `assets/js/tools/web.js` | 5 个 Web/设备工具（URL 解析/Slug/Basic Auth/设备信息/SVG） |
| `assets/js/tools/{frontend,backend,ops}.js` | 前端 12 / 后端 10 / 运维 10 个传统工具 |
| `assets/js/tools/{format,text,gen}.js` | 编解码 4 / 文本 3 / 生成器 4 个工具 |
| `assets/js/tools/p0-common.js` | P0 工具公共助手：i18n、表单构造、风险提示、命令转义 |
| `assets/js/tools/roadmap-common.js` | 扩展工具公共工厂：表单渲染、输出与状态 |
| `assets/js/tools/mirror-common.js` | 国内镜像目录与配置生成器：7 类生态、每类 5+ 地址 |
| `assets/js/tools/springboot.js` | Spring 配置互转、配置脱敏 |
| `assets/js/tools/maven.js` | Maven 常用操作：命令 / 镜像 / 本地 JAR / 依赖树四场景合并 |
| `assets/js/tools/mirror-accelerator.js` | 国内镜像加速配置：Maven / npm / Node.js / Docker / pip / Go / Gradle |
| `assets/js/tools/remoteops.js` | SSH 命令、scp/rsync 文件传输、SSH Config |
| `assets/js/tools/securityops.js` | 防火墙端口规则 |
| `assets/js/tools/databaseops.js` | MySQL / Redis 客户端命令 |
| `assets/js/tools/deployops.js` | Java 启停脚本与 systemd 常用命令 |

## 作者

[tangyuewei](https://github.com/tangyuewei) · [tangyuewei.com](https://tangyuewei.com)
