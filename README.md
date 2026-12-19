# HZY · 晴空小站 (`https://haungzhenyv.github.io`)

清爽日系二次元风格的个人起始页与全网公开资源聚合搜索门户（默认晴空日间，可一键切换星夜黄昏）。无自我介绍、无冗余广告、零构建工具，托管于 GitHub Pages。

## 日常更新只需改 1 个文件

- [`data/site-content.js`](./data/site-content.js)：增删 `posts`（随笔）、`gallery`（插画画廊）、`shelf`（收藏夹），或替换 `assets/` 中的图片。

更新后执行：
```powershell
git add -A
git commit -m "update"
git push
```
约 30 秒后刷新 `https://haungzhenyv.github.io` 生效。

## 自建全网搜索引擎（Cloudflare Workers）

- [`worker/worker.js`](./worker/worker.js)：零依赖 Cloudflare Worker 代理，支持 Serper (Google)、Tavily（网页 + 摘要）、Brave Search 多源自动切换，带 CORS 白名单与可选口令保护。
- [`worker/wrangler.toml`](./worker/wrangler.toml)：Wrangler 部署配置模板。
- [`worker/部署指南_5分钟免费上线.md`](./worker/部署指南_5分钟免费上线.md)：网页端 0 命令行部署与接入步骤说明（所有 API Key 仅存储在 Cloudflare Secrets 中）。
