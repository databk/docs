# RustDesk Console Documentation

The official documentation site for [RustDesk Console](https://github.com/databk/rustdesk-console) — the open-source, self-hosted management platform for RustDesk remote desktop.

**Live site:** [docs.databk.top](https://docs.databk.top)

## Tech Stack

- **Framework:** [Astro](https://astro.build) v7
- **Theme:** [Starlight](https://starlight.astro.build) — Astro's documentation theme
- **Content:** MDX (Markdown + JSX)
- **Deployment:** Cloudflare Pages (via GitHub Actions)
- **Languages:** English + 简体中文

## Documentation Structure

| Section | Pages | Description |
|---------|-------|-------------|
| Getting Started | 8 | Introduction, deployment guides, reverse proxy, first setup |
| User Guide | 6 | Dashboard, address book, devices, web client, strategy, personal center |
| Admin Guide | 10 | Users, RBAC, groups, authentication, audit logs, server management, custom client, settings, updates |
| Troubleshooting | 8 | FAQ, web client issues, device offline, HTTPS/proxy, build failures, database, updater, recovery |
| Reference | 6 | Architecture, API, env vars, database migrations, frontend dev, deployment topology |

## Development

### Prerequisites

- Node.js >= 20
- pnpm (recommended) or npm

### Local Development

```bash
pnpm install
pnpm dev
```

The dev server starts at `http://localhost:4321`.

### Build

```bash
pnpm build
```

Output is generated in `dist/`.

### Type Check

```bash
pnpm check
```

## Adding Content

All documentation lives in `src/content/docs/`. English docs are at the root, Chinese docs are under `zh-cn/`.

Each `.mdx` file needs frontmatter:

```yaml
---
title: Page Title
description: Short description for SEO
---
```

The sidebar structure is configured in `astro.config.mjs`.

## Deployment

Deployment is automatic via GitHub Actions on push to `main`. The site is deployed to Cloudflare Pages.

## License

CC BY 4.0
