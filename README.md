# 我的博客

基于 [AstroPaper](https://github.com/satnaing/astro-paper) 7.2.1 初始化的静态博客。文章列表、首页和归档保持紧凑的文字布局，不使用文章封面大图。强调色在 `src/styles/theme.css` 的 `--accent` 中调整。部署前请在 `astro-paper.config.ts` 中修改站点标题和网址。

## 写文章

文章目录：`src/content/posts/`。在 GitHub Mobile 中新建 Markdown 文件（例如 `src/content/posts/my-post.md`），粘贴最小 Front Matter：

```yaml
---
title: "文章标题"
pubDatetime: 2026-12-13T09:00:00Z
description: "一句话摘要"
---

从这里开始写正文。
```

`title`、`pubDatetime` 和 `description` 是必填项。可选标签用 `tags` 列表填写；可选草稿开关为 `draft: true`。草稿不会出现在生产构建的文章列表中；发布时删除该字段或改为 `draft: false`。

## 本地预览与部署

```sh
pnpm install
pnpm dev
pnpm build
```

Cloudflare Pages 或 Netlify 可使用构建命令 `pnpm build`，输出目录 `dist`。

GitHub Actions 会在每次 `push` 和 `pull_request` 时安装依赖并运行构建，Front Matter 错误会导致 CI 失败。

### Cloudflare Workers 静态部署

如果创建的是 Workers 项目，构建命令使用 `pnpm build`，部署命令使用 `npx wrangler deploy`。
仓库的 `wrangler.jsonc` 指定直接上传 `dist` 静态资源，无需安装 Astro Cloudflare 适配器。
Worker 名称为 `myblog`，与当前 Cloudflare 项目一致。自定义域名在 Cloudflare 控制台绑定。
