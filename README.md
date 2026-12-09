# TywKit

给开发者用的离线工具站：AI 编程、前端、后端、运维、数据编解码、文本处理、生成器与开发参考。全部在浏览器本地计算，数据永不离开浏览器。

线上地址：https://tools.tangyuewei.com

## 技术栈

纯静态站点：HTML + CSS + 原生 JavaScript，无构建步骤、无依赖。

## 本地预览

```bash
cd tools
python3 -m http.server 8080
# 打开 http://localhost:8080
```

## 部署到 Cloudflare Pages

本项目已配置好两种部署方式，任选其一（**二选一即可，不要同时启用**，否则会重复部署）：

### 方式 A：Git 集成（推荐，push 即上线）

1. 将 `tools/` 目录作为仓库根目录推送到 GitHub（公开或私有均可）。
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选中该仓库。
3. 构建配置：
   - Framework preset: `None`
   - Build command: 留空
   - Build output directory: `.`（仓库根目录）
4. 在 **Custom domains** 添加 `tools.tangyuewei.com`。
5. 仓库中的 `wrangler.toml` 会被 Cloudflare 自动读取（项目名 `tyw-kit`）。

### 方式 B：GitHub Actions（直接上传，不经过 Cloudflare 构建）

1. 在 GitHub 仓库 **Settings → Secrets and variables → Actions** 中添加两个 secret：
   - `CLOUDFLARE_API_TOKEN`：Cloudflare API Token（权限：Account → Cloudflare Pages → Edit）
   - `CLOUDFLARE_ACCOUNT_ID`：Cloudflare Account ID（Dashboard 右侧栏可查）
2. 首次部署前确保 Pages 项目已存在（在 Dashboard 手动建一个空的 `tyw-kit` 项目，或先本地跑一次 `npx wrangler pages deploy . --project-name=tyw-kit`）。
3. 推送到 `main` 分支即触发 `.github/workflows/deploy.yml`。

> 自定义域名请在 Cloudflare Dashboard 的 Pages 项目里添加；仓库中的 `CNAME` 文件是给其它静态托管平台兼容用的，Cloudflare Pages 不依赖它。
