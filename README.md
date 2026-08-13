# LENSHEAR / 栎环个人品牌官网

基于 React Router Framework Mode 的中英文静态技术展示站。构建时预渲染 `/` 和 `/en/`，生产环境不需要 Node.js 服务器。

## 本地开发

```bash
nvm use
corepack pnpm install
corepack pnpm dev
```

## 验证

```bash
corepack pnpm typecheck
corepack pnpm build
```

## GitHub Pages

推送到 `main` 后，GitHub Actions 会构建并发布 `build/client`：

- Repository: `lenshear/lenshear.github.io`
- URL: `https://lenshear.github.io/`
- Node.js version: `22.23.1`

## Cloudflare Pages

- Build command: `corepack pnpm build`
- Build output directory: `build/client`
- Node.js version: `22.23.1`

当前 canonical 域名仍为 `oakvox.com`。注册并启用 LENSHEAR 正式域名后，应同步更新页面 metadata、`sitemap.xml`、`robots.txt`、`llms.txt` 和 Cloudflare Pages 重定向。
