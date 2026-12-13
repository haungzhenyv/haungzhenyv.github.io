# HZY · 纸上客厅 (`https://haungzhenyv.github.io`)

一个零外部构建依赖、纯静态的**温暖杂志 / 极客博客风个人主页**，直接托管在 GitHub Pages 上永久免费公开访问。

---

## 日常更新只需改这 1 个文件

全站所有文字、个人简介、兴趣标签、近况动态、博客随笔、折腾项目与书影音架全部集中在：

- [`data/site-content.js`](./data/site-content.js)

### 常见修改操作（30 秒搞定）

1. **改昵称 / 个人简介 / 加邮箱**
   - 打开 `data/site-content.js`，直接改 `profile` 里的 `displayName`、`tagline`、`bio`、`location`、`interests`。
   - 如果想对外展示邮箱，把 `links.email` 从 `""` 改为你的邮箱即可自动显示“写信给我”按钮。
2. **换上自己的照片头像**
   - 把你的头像图片（如 `me.jpg`）放进 `assets/` 文件夹，再把 `profile.avatar` 改为 `"./assets/me.jpg"`。
3. **发一篇新的随笔 / 博客文章**
   - 在 `posts` 数组的最前面复制一段对象，填入新 `id`（英文短横线，用于生成文章直达链接）、`title`、`date`、`category`、`excerpt` 和 `content`。
4. **一键发布到公网**
   在 `d:\haungzhenyv.github.io` 文件夹下打开终端运行：
   ```powershell
   git add .
   git commit -m "update site content"
   git push
   ```
   推送后等待约 `30–60` 秒，刷新 `https://haungzhenyv.github.io` 即可生效。
