# TywKit 工具扩展规划（v1.2.0 起）

> 状态：A / B / C 批次已实施完成；v1.3.0 同类合并与镜像加速已实施完成（2026-12-09）。
> 基线：`main @ 340110a`，72 工具 / 37 项测试；v1.2.0 交付后 98 工具 / 120 项测试；v1.3.0 交付后 **96 工具 / 127 项测试全绿**。

---

## 1. 现状核查

### 1.1 工具分布（以 `window.TywKit.tools` 实测为准）

| 分类 | 数量 | 已有能力 |
|---|---:|---|
| AI 编程 | 8 | Prompt 构造、Token 预算、上下文打包、Agent 配置、Diff 交接、Spec 骨架、Schema 转换、正则解释 |
| 前端工具 | 12 | 实体、CSS 单位/渐变、Flex/Grid、压缩、UA、状态码、版本号、URL、Slug、设备信息、SVG |
| 后端工具 | 16 | URL 编解码、Cron 速查、编码转换、JSON/XML、SQL 格式化、转义、Go struct、堆栈、MIME、Auth、配置互转/脱敏、Maven 四件套 |
| 运维工具 | 17 | 权限、命令速查、Compose、连接池、Redis Key、MQ、ES DSL、端口、env、Nginx、SSH/传输/Config、防火墙、MySQL/Redis CLI、Java 启停 |
| 数据编解码 | 12 | JSON、Base64、JWT、哈希、进制、列表、CSV、XML/YAML/TOML、文件 Base64、Markdown |
| 文本处理 | 3 | 文本工具箱、正则测试、文本 Diff |
| 生成器 | 4 | UUID、密码、时间戳、颜色 |
| **合计** | **72** | — |

### 1.2 能力缺口

1. **AI 定位只有“生成”没有“校验”**：现有 8 个 AI 工具覆盖需求→Prompt→上下文，但缺少 Prompt 体检、验收标准、测试矩阵、PR/CHANGELOG 的闭环。
2. **主力技术栈的高频动作仍是空白**：Quartz Cron 只能查不能生成；MyBatis XML、EXPLAIN 解读、JVM 参数、Nacos 配置、CIDR 计算均无对应工具。
3. **项目自身维护痛点**：中英词条已达 1945 对，缺少词条对齐检查工具；首页元描述仍写死“46 个工具”。
4. **静态兜底文案过期**：`index.html` 的 meta description、折叠按钮“展开 38 个传统工具”、页脚“46 TOOLS”由 JS 运行时覆盖，但无 JS/首屏阶段仍显示旧值；`core.js` 中 `ui.metaDesc` 同样为 46。

---

## 2. 规划原则

| 原则 | 落实方式 |
|---|---|
| 强化定位 | 优先补齐“上下文工作台”的校验与交接环节，而非继续堆通用小工具 |
| 本地优先 | 全部确定性计算；不联网、不上传、不执行生成的命令、不持久化口令 |
| 可串联 | 新工具通过 `sessionStorage` handoff 接入既有链路（Spec → 验收 → 测试矩阵 → PR → CHANGELOG） |
| 低风险 | 命令/配置类沿用 `p0-common.js` 的转义、参数校验与风险确认组件 |
| 双语一致 | 每个工具中英词条成对注册；英文态 UI 文案零中文残留（白名单静态数据除外） |
| 可验收 | 每个工具提供成功、边界、空输入三类用例；所有动作按钮带 `data-a` 供浏览器遍历 |

---

## 3. 分批实施清单

### 批次 A · AI 上下文闭环（8 个，建议优先）

> 目标：`72 → 80`。把“生成产物”扩展为“生成 → 校验 → 交接 → 沉淀”的完整链路。

| ID | 工具 | 分类 | 输入 → 输出 | 复用基础 | 复杂度 |
|---|---|---|---|---|---|
| `prompt-lint` | Prompt 结构检查 | AI | Prompt 文本 → 七段式完整度、未填变量、模糊词清单 | `prompt-forge` 模板定义 | 低 |
| `acceptance-builder` | 验收标准生成器 | AI | 需求描述 → Given/When/Then 验收项 + 非目标 | `spec-scaffold` handoff | 低 |
| `test-matrix-gen` | 测试矩阵生成器 | AI | 接口签名/需求 → JUnit 5 测试骨架（正常/边界/异常/权限） | `acceptance-builder` handoff | 中 |
| `pr-description` | PR 描述生成器 | AI | git diff / commit 列表 → 变更、影响、验证、回滚四段 | `diff-prompt` handoff | 低 |
| `changelog-from-commits` | CHANGELOG 生成器 | AI | Conventional Commits 列表 → 按类型分组的版本条目 | `pr-description` handoff | 低 |
| `context-lint` | 上下文包体检 | AI | XML/Markdown 上下文 → 敏感信息、重复文件、Token 预算、缺失路径 | `context-packer`、`token-budget` | 中 |
| `mcp-config-gen` | MCP 配置生成器 | AI | 服务参数 → stdio/http 两类 mcp.json 片段 | `p0-common` 表单组件 | 中 |
| `skill-validator` | SKILL.md 校验器 | AI | SKILL.md → frontmatter/章节/示例数检查与修复建议 | `agent-config` 模板 | 低 |

### 批次 B · 后端与运维高频缺口（10 个）

> 目标：`80 → 90`。贴合 Java / Spring Boot / MyBatis-Plus / MySQL / Redis / Nacos / Docker 日常操作。

| ID | 工具 | 分类 | 输入 → 输出 | 复用基础 | 复杂度 |
|---|---|---|---|---|---|
| `cron-builder` | Cron 生成器/校验 | 后端 | 周期表单 → 5/6/7 段 Quartz Cron + 中文解释 + 本地时区下次执行时间 | 现有 `cron` 速查数据 | 中 |
| `mybatis-xml-gen` | Mapper ↔ XML 骨架 | 后端 | 方法签名/字段列表 → resultMap + statement（显式列字段） | `sql-format`、团队 SQL 规范 | 中 |
| `explain-interpreter` | EXPLAIN 字段解读 | 后端 | MySQL EXPLAIN 表格 → 逐列解释与风险提示 | `U.table` | 低 |
| `jvm-options-gen` | JVM 参数生成器 | 后端 | 堆/GC/内存/日志选项 → 启动参数（含 2g 容器模板） | `db-pool` 参数估算模式 | 中 |
| `nacos-config-gen` | Nacos 配置片段 | 后端 | data-id/group/namespace → 导入 JSON/YAML 片段 | `spring-config-convert` | 低 |
| `http-curl-gen` | curl 命令生成器 | 后端 | method/headers/body/auth → 转义后的 curl 命令（不发送） | `p0-common.shq` | 中 |
| `ipv4-subnet` | IPv4 子网计算器 | 运维 | 地址 + 掩码/CIDR → 网络号、广播、可用 IP、包含关系 | `port-reference` 数据模式 | 低 |
| `docker-run-to-compose` | docker run → Compose | 运维 | docker run 参数 → compose YAML | `docker-compose-gen` | 中 |
| `systemd-unit-gen` | systemd unit 生成器 | 运维 | 应用名/路径/用户/端口 → service unit 片段 | `java-deploy-script` | 低 |
| `log-pattern-extractor` | 日志模式提取与脱敏 | 运维 | 粘贴日志 → 错误模式频次 + 手机号/Token 脱敏预览 | `text-escape`、本地正则 | 中 |

### 批次 C · 数据与文本效率（8 个）

> 目标：`90 → 98`。补齐高频数据操作，并加入面向本仓库自身的维护工具。

| ID | 工具 | 分类 | 输入 → 输出 | 复用基础 | 复杂度 |
|---|---|---|---|---|---|
| `jsonpath-tester` | JSONPath 测试器 | 编解码 | JSON + 表达式 → 命中路径与值（支持常用子集） | `json` 工具 | 中 |
| `json-diff` | JSON 差异对照 | 编解码 | 两份 JSON → 新增/删除/修改的路径清单 | `U.table`、`diff` 工具 | 低 |
| `csv-to-sql` | CSV → SQL INSERT | 编解码 | CSV/TSV → 字段显式的 INSERT 语句 | `json-csv` | 低 |
| `i18n-key-diff` | 双语词条对齐检查 | 编解码 | zh/en 两份 JSON → 缺失、多余、占位符不一致清单 | 本项目 1945 对词条 | 低 |
| `markdown-toc` | Markdown 目录生成 | 文本 | Markdown → 层级目录 + 锚点（GitHub 风格） | `markdown-html` | 低 |
| `conventional-commit-lint` | Commit Message 校验 | 文本 | commit 标题 → type/scope/subject 合规检查 | `changelog-from-commits` | 低 |
| `gitignore-gen` | .gitignore 生成器 | 生成器 | 技术栈多选 → 规则文件 | `gen.js` 既有模式 | 低 |
| `color-contrast` | WCAG 对比度检查 | 前端 | 前景/背景色 → 对比度与 AA/AAA 判定 | `color` 工具 | 低 |

---

## 4. 实施规范（每批统一执行）

1. **注册**：`T.register({ id, name, desc, icon, tags, category, html, init })`；id 全小写短横线，与 hash 路由一致。
2. **文件落点**：按批次新增 `ai-workflow.js`、`backend-extra.js`、`ops-extra.js`、`data-extra.js`、`text-extra.js`、`frontend-extra.js`；统一放在 `deployops.js` 之后、`app.js` 之前。`index.html` 与 `tests/setup.js` 的脚本顺序必须同步。
3. **i18n**：词条键统一 `tool.<id>.*`；中英成对；`setStat` 等动态文案必须走 `L()/t()/bi()`，避免英文态中文残留。
4. **交互**：每个可执行按钮声明 `data-a`，空输入必须走确定性错误分支，不得抛异常。
5. **安全**：用户数据只写入 `textContent` / `textarea.value` / 白名单表格；shell 参数用 `p0-common.shq()`；危险动作沿用风险勾选确认；不提供未授权访问能力。
6. **文档同步**：每批完成后更新 `README.md` 工具矩阵与技术架构、`RELEASE_NOTES.md` 版本号与验收数据、首页 hero 统计与 meta 描述。
7. **提交**：按 Conventional Commits 写中文描述；每批一个独立提交，评审通过后再合并，不直接推送到主分支。

---

## 5. 验收标准（硬性指标）

| 项目 | 指标 |
|---|---|
| 单元测试 | `npm test` 全绿；批次完成后总数 ≥ 37 + 新增工具数 × 3（全部完成后 ≥ 115） |
| 浏览器动作遍历 | 每批执行「默认输入 + 清空输入」双轮；全部完成后 98 工具 × 2 轮，中文残留 0、`console.error` 0 |
| 路由 | 98 个 hash 路由直接打开，`init()` 零异常 |
| 语法 | 所有 JS 文件 `node --check` 通过 |
| 双语 | 中英词条数量一一对应；英文态白名单外中文残留 0 |
| 移动端 | 新增工具在 320 / 390 / 820px 三档下双栏转单列、按钮可点、输入字号 ≥ 16px |
| 安全 | 新增命令类工具不自动执行；口令类输入不落盘、不进 URL、不进日志 |

---

## 6. 前置修复（随批次 A 一并完成）

- `index.html` meta description 与 `core.js` 的 `ui.metaDesc`：46 → 实际工具数，改为由 `TywKit.tools.length` 运行时注入，静态兜底写 98。
- `index.html` 折叠按钮静态兜底：“展开 38 个传统工具” → “展开 82 个传统工具”（批次 A 完成后为 64，全部批次完成后为 82）。
- `README.md` 中“16 个工具模块 + 1 个 P0 公共助手”随新增模块数量同步。

---

## 7. 已知约束与风险

- **Cron 下次执行时间**：按浏览器本地时区计算，不处理夏令时切换的复杂边界，界面需明示“本地时区近似”。
- **JSONPath / docker run 解析**：只实现高频语法子集，不支持完整标准；界面明确标注“本地子集解析”。
- **日志脱敏**：正则仅覆盖常见手机号、身份证、Token 形态，不能替代专业 DLP；文案需提示“仅做本地预览”。
- **工具数量增长**：首页折叠区与命令面板在 100 工具级别仍可接受，但批次 C 后应复测搜索与过滤性能。

---

## 8. 实施结果

| 批次 | 计划工具数 | 实际新增 | 落点文件 | 结果 |
|---|---:|---:|---|---|
| 前置修复 | — | — | `index.html` / `core.js` / `app.js` | meta 描述运行时注入；折叠兜底 38 → 82 |
| A · AI 闭环 | 8 | 8 | `assets/js/tools/ai-workflow.js` | 完成 |
| B · 后端运维 | 10 | 10 | `assets/js/tools/backend-extra.js`、`ops-extra.js` | 完成 |
| C · 数据文本 | 8 | 8 | `assets/js/tools/data-extra.js`、`text-extra.js`、`frontend-extra.js` | 完成 |
| 工厂与测试 | — | — | `roadmap-common.js`、`tests/roadmap.test.js` | 83 项新增测试，全量 120/120 通过 |

**验收结论**：注册中心 98 工具（AI 16 / 前端 13 / 后端 22 / 运维 21 / 编解码 16 / 文本 5 / 生成器 5），无重复 id；98 个工具全部渲染并初始化零异常；26 个新工具默认输入与清空输入双轮按钮遍历零异常；中英词条键一一对应；`node --check` 覆盖全部新增 JS。

**已知约束仍适用**：Cron 下次执行时间按本地时区近似；JSONPath 与 docker run 仅支持高频子集；日志脱敏不能替代专业 DLP。

---

## 9. 同类合并与镜像加速（v1.3.0，已实施）

### 9.1 合并判定原则

| 判定 | 标准 | 处理 |
|---|---|---|
| 合并 | 同一生态 / 协议、输入输出形态相近、用户意图是同一件事的不同参数 | 一个工具 + 场景切换，并保留旧 hash 路由别名 |
| 保留 | 输入域不同、产物用途不同，或合并后会引入明显的操作步骤嵌套 | 保持独立，通过「相关工具」互链 |
| 增强 | 能力高度重叠但深度不同（如速查 vs 生成） | 优先扩展既有工具，不新增卡片 |

### 9.2 合并清单

| 分组 | 原工具数 | 处置 | 结果 / 建议 |
|---|---:|---|---|
| Maven：命令生成 / 镜像配置 / 本地 JAR 安装 / 依赖树 | 4 | **已合并** | `maven-toolkit` 一个工具、四场景；旧 4 个 hash 路由直达对应场景 |
| SSH：命令生成 / 文件传输 / SSH Config | 3 | 建议合并 | 同一协议，归为「SSH 工具箱」三场景；`ssh-tunnel-gen` 可作为第四场景 |
| Spring：配置互转 / 配置脱敏 | 2 | 建议合并 | 同一配置文件处理链路，归为「Spring 配置工具箱」 |
| 颜色：颜色转换 / 颜色与渐变生成 | 2 | 建议合并 | 均为 HEX/RGB/HSL 变换，渐变是附加产物 |
| Cron：速查 / 生成器 | 2 | 建议合并 | 速查作为生成器的「参考」场景，避免两个入口 |
| URL：编解码 / 解析与重建 | 2 | 建议合并 | 同属 URL 处理，输出格式互补 |
| 文本 Diff / JSON 差异对照 | 2 | 保留 | 输入结构不同（纯文本 vs JSON 路径），合并会削弱各自定位 |
| 正则测试器 / 正则解释器 | 2 | 保留 | 一个验证匹配，一个解释语法，使用阶段不同 |

本轮仅实施用户明确点名的 Maven 合并；其余列为 v1.4 批次 D 候选，避免一次性大规模改动破坏既有路由与测试。

### 9.3 镜像加速能力

- 工具：`mirror-accelerator`（运维分类），共享目录 `mirror-common.js`；`maven-toolkit` 的镜像场景复用同一目录，避免地址来源分叉。
- 生态与地址数：Maven 5、npm 5、Node.js 5、Docker 6、pip 5、Go 5、Gradle 6；全部为 2026-12 联网核验的国内公开地址，均为 https。
- 产物形态：Maven `settings.xml` mirror、npm `.npmrc` / `npm config`、Node.js `NVM_NODEJS_ORG_MIRROR` / `nvm node_mirror`、Docker `daemon.json`、pip `pip config`、Go `go env -w GOPROXY`、Gradle `settings.gradle` / wrapper。
- 安全约束：只生成不执行；`mirrorOf=*`、Docker 旧加速器停服、云厂商专属加速器仅限内网、pip `trusted-host` 降权等均给出风险提示。

### 9.4 验收

`npm test` 127/127；96 工具渲染与 `init()` 零异常；7 项镜像与合并专项测试（地址数量 / https / 去重 / 生成器 / 场景切换 / 脚本链 / 路由别名）通过。

---

## 10. 后续工具规划（v1.4 候选）

### 批次 D · 去重收敛（5 项，96 → 91）

| ID | 动作 | 说明 |
|---|---|---|
| `ssh-toolkit` | 3 → 1 | 合并 SSH 命令 / 文件传输 / Config，新增端口转发场景；保留旧路由别名 |
| `spring-config-toolkit` | 2 → 1 | 配置互转 + 脱敏统一为场景切换 |
| `color-toolkit` | 2 → 1 | 颜色转换 + 渐变生成，共享取色器 |
| `cron-toolkit` | 2 → 1 | 速查作为生成器的参考场景 |
| `url-toolkit` | 2 → 1 | 编解码 + 解析重建合并 |

### 批次 E · 开发者高频新增（8 项，91 → 99）

| ID | 工具 | 分类 | 输入 → 输出 | 与现有工具的边界 |
|---|---|---|---|---|
| `git-command-scenario` | Git 场景命令生成 | 后端 | rebase / stash / cherry-pick / submodule 选项 → 可审查命令 | `command-cheat` 是速查表，本工具按场景生成完整命令 |
| `http-header-builder` | 响应头生成器 | 前端 | CORS / 缓存 / 安全头勾选 → Nginx / Spring 片段 | `http-status` 只解释状态码，不生成配置 |
| `sql-ddl-gen` | MySQL DDL 生成 | 后端 | 字段 / 索引 / 注释 → 显式列定义 DDL | `mybatis-xml-gen` 生成 Mapper，`sql-format` 只格式化 |
| `env-diff` | 环境配置差异对照 | 运维 | 两份 `.env` → 新增 / 删除 / 值变更 + 脱敏预览 | `i18n-key-diff` 针对双语词条，`env-check` 针对单文件校验 |
| `k8s-manifest-gen` | K8s 清单生成 | 运维 | 应用名 / 端口 / 副本 / 探针 → Deployment + Service YAML | `docker-compose-gen` 只覆盖单机编排 |
| `mock-data-gen` | Mock 数据生成 | 生成器 | 字段类型规则 → 批量 JSON 样本 | `uuid` / `password` 是单值生成，不做结构化样本 |
| `nginx-log-stats` | Nginx 日志本地统计 | 运维 | access.log → PV / UV / 状态码 / 耗时分布 | `log-pattern-extractor` 做模式与脱敏，不做聚合统计 |
| `markdown-frontmatter` | Frontmatter 生成与校验 | 文本 | 元数据表单 / YAML → frontmatter 片段与校验结果 | `skill-validator` 只校验 SKILL.md 结构 |

### 实施约束

1. 批次 D 每个合并工具必须保留旧 hash 路由别名，并新增「旧路由直达场景」测试。
2. 批次 E 沿用 `roadmap-common.js` 工厂与 `p0-common.js` 安全助手；命令类只生成不执行。
3. 镜像地址具有时效性：每半年复核一次 `mirror-common.js`，失效地址下线并在 RELEASE_NOTES 说明；不得在离线工具内做联网探测。
4. 每批完成后更新 README 工具矩阵、RELEASE_NOTES 与首页静态兜底数字，并跑全量 `npm test` + 双语键对齐。
