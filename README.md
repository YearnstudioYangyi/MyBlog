# 我的博客

基于 [AstroPaper](https://github.com/satnaing/astro-paper) 7.2.1 初始化的静态博客。文章列表、首页和归档保持紧凑的文字布局，不使用文章封面大图。强调色在 `src/styles/theme.css` 的 `--accent` 中调整。部署前请在 `astro-paper.config.ts` 中修改站点标题和网址。

## 写文章

文章目录：`src/content/posts/`。在 GitHub Mobile 中新建 Markdown 文件（例如 `src/content/posts/my-post.md`），粘贴最小 Front Matter：

```yaml
---
title: "文章标题"
description: "一句话摘要"
---

从这里开始写正文。
```

只需填写 `title` 和 `description`。省略整行 `pubDatetime` 时，非草稿随部署发布，日期取文件最早可查的 Git 提交时间（包括草稿阶段）。本地未提交文件使用修改时间。浅克隆的历史可能不完整。若要固定日期，可填写 `pubDatetime: 2026-12-15T09:00:00+08:00`。未来日期需到当天重新构建。

可选标签用 `tags` 列表填写；可选草稿开关为 `draft: true`。草稿不会出现在生产构建的文章列表中；发布时删除该字段或改为 `draft: false`。

## 本地预览与部署

```sh
pnpm install
pnpm dev
pnpm build
```

Cloudflare Pages 或 Netlify 可使用构建命令 `pnpm build`，输出目录 `dist`。

GitHub Actions 会在每次 `push` 和 `pull_request` 时安装依赖并运行构建，Front Matter 错误会导致 CI 失败。

### Cloudflare Pages 部署

在 Cloudflare 的 Workers 和 Pages 中新建 **Pages** 项目，连接 GitHub 仓库 `YearnstudioYangyi/MyBlog`。

- 生产分支：`main`
- 构建命令：`pnpm build`
- 构建输出目录：`dist`
- 根目录：留空
- Node.js 版本：`24`

Pages 的 Git 自动部署不需要填写 `npx wrangler deploy`。`wrangler.jsonc` 使用 Pages 的 `pages_build_output_dir` 配置。
部署成功后，在 Pages 项目的自定义域中添加 `blog.yangyiit.top`。如果域名已绑定到旧 Worker，先在旧 Worker 中解除该域名绑定。
