# TywKit 发布说明

## v1.3.0（本次更新）

工具总数 **98 → 96**：同类合并减少 3 项，新增镜像加速工具 1 项。

- **同类合并**：Maven 命令生成、Maven 镜像配置、本地 JAR 安装、依赖树命令合并为「Maven 常用操作」一个工具，内部以四个场景切换；旧 hash 路由保留别名并直达对应场景。
- **新增能力**：「国内镜像加速配置」覆盖 Maven、npm、Node.js、Docker、pip、Go、Gradle 七类生态，每类内置至少 5 个国内镜像地址（Maven 5 / npm 5 / Node.js 5 / Docker 6 / pip 5 / Go 5 / Gradle 6），生成 settings.xml、`.npmrc`、`daemon.json`、pip / go env、Gradle settings 等可复制配置，只生成不执行。
- **数据依据**：2026-12 联网核验地址；明确标注已停服的旧 Docker 加速器与云厂商专属加速器的内网限制。
- **质量验收**：`npm test` **127/127 通过**；96 个工具全部可渲染并初始化；新增 7 项镜像目录与合并场景专项测试；双语词条成对注册。

---

## v1.2.0

工具总数 **72 → 98**，新增 26 个工具，全部沿用本地计算、双语与移动端适配：

- **AI 上下文闭环（8）**：Prompt 结构检查、验收标准生成器、测试矩阵生成器、PR 描述生成器、CHANGELOG 生成器、上下文包体检、MCP 配置生成器、SKILL.md 校验器。
- **后端与运维（10）**：Cron 生成器/校验、Mapper↔XML 骨架、EXPLAIN 字段解读、JVM 参数、Nacos 配置、curl 命令、IPv4 子网计算、docker run→Compose、systemd unit、日志模式提取与脱敏。
- **数据与文本（8）**：JSONPath 测试器、JSON 差异对照、CSV→SQL、双语词条对齐检查、Markdown 目录、Commit Message 校验、.gitignore 生成器、WCAG 对比度检查。

质量验收：`npm test` **120/120 通过**（原 37 项 + 扩展规划 83 项）；98 个工具全部可渲染并初始化；26 个新工具完成默认输入 / 清空输入双轮按钮遍历；中英词条各 **2656** 条一一对应。

附带修复：meta description 工具数改为运行时注入；折叠按钮静态兜底数字更新为 82。

---

## v1.1.0

工具总数 **59 → 72**，新增 13 个 P0 工具，全部沿用本地计算、双语与移动端适配：

- **Spring Boot 配置（2）**：配置互转、配置脱敏。
- **Maven / 运维 / 数据库 / 部署（11）**：Maven 命令与镜像配置、本地 JAR 安装、依赖树、SSH 命令、文件上传/下载、SSH Config、防火墙端口规则、MySQL 客户端、Redis 客户端、Java 启停脚本（含 nohup/systemd）。
- **安全口径**：默认安全；`sshpass` / `StrictHostKeyChecking=no` / `0.0.0.0/0` / `rsync --delete` / Redis `KEYS *` / `kill -9` 均需显式勾选并附风险提示；不协助未授权访问，不持久化口令。

质量验收：`npm test` **37/37 通过**（原 17 项 + 新增 20 项 P0 专项）。

---

## v1.0.0

**给 AI 编程用的「上下文工作台」**——把需求、代码、Diff、配置加工成 Agent 能直接吃的结构化输入。59 个工具，全部在浏览器本地计算，不上传、无账号、零构建。

在线使用：https://tools.tangyuewei.com

---

## 本版亮点

### AI 编程工具（8 个）

- **Prompt 构造器**：23 个技术角色 × 18 个场景模板，变量槽 + 七段式结构合并
- **Token 预算器**：CJK / 英文 / 代码 / emoji 启发式估算，上下文窗口占用与剩余预算
- **上下文打包器**：多文件卡片 → 结构化 XML 上下文包，支持 token 标注与敏感文件跳过
- **Agent 配置生成器**：生成 `AGENTS.md` / `CLAUDE.md` / `SKILL.md` 骨架
- **Diff 交接生成器**：`git diff` → Commit Message 或 Code Review Prompt
- **Spec 骨架生成器**：一句话需求 → `spec.md` / `plan.md` / `tasks.md` 三件套
- **Schema 转换器**：JSON ↔ YAML ↔ TS interface / JSON Schema 多向转换
- **正则解释器**：逐段词法解释、flags 说明与回溯风险提示

### 传统开发工具（51 个）

前端 12 · 后端 10 · 运维 10 · 数据编解码 12 · 文本处理 3 · 生成器 4，覆盖日常开发高频场景。

本版新增 13 个常用工具：整数进制、列表转换、JSON↔CSV、XML/YAML/TOML 格式化与互转、文件↔Base64、Markdown→HTML、URL 解析、URL Slug、Basic Auth、设备信息、SVG 占位图。

---

## 主要改进

- **中英文双语**：右上角一键切换，`localStorage` 持久化；zh/en 各 1693 条词条一一对应，搜索关键词双语可命中。
- **移动端适配**：覆盖 320–820px，双栏转单列、统计 2×2、按钮 ≥44px、输入字号统一 16px（防 iOS 缩放）。
- **工具间 handoff**：Schema → Compose、Diff → Commit Prompt、正则 → 正则解释器等一键串联。
- **安全**：所有计算在浏览器内完成；Markdown 预览先转义再生成白名单标签，无 `innerHTML` 拼接用户数据。
- **可访问性**：支持 `prefers-reduced-motion`，动效关闭后内容完整可见。

---

## 质量验收

- 独立浏览器实测 **20/20 Case 全绿**，0 阻塞项。
- 59 工具 × 572 次按钮动作（默认输入 + 清空输入双轮，覆盖成功与错误分支），白名单外中文残留 0、console.error 0。
- 11 个 JS 文件 `node --check` 全绿；59 个 hash 路由直接打开 `init()` 零异常。
- 13 个新工具核心功能抽查通过（整数 FF→255、Markdown `<script>` 安全转义等）。
- Vitest 单测基础设施就绪（`npm test`）。

---

## 使用方式

```bash
git clone https://github.com/tangyuewei/tyw-kit.git
cd tyw-kit
python3 -m http.server 8080
# 打开 http://localhost:8080
```

无需 `npm install`——站点本身零依赖、零构建。详见 [README.md](https://github.com/tangyuewei/tyw-kit/blob/main/README.md)。
