# lumen-web

Marketing site for **Lumen**, a fictional product-analytics platform.

> [!NOTE]
> This repository is a **technical test fixture**. The content, brand and
> imagery are entirely invented placeholders; only the technical stack and
> architecture are meaningful. It exists for tooling, build and benchmarking
> experiments.

## Tech stack

- **[Astro](https://astro.build/)** v5 — static site generator
- **[Bun](https://bun.sh/)** — package manager & runtime
- **[Tailwind CSS](https://tailwindcss.com/)** v4 — utility-first CSS
- **TypeScript** — strict config (`astro/tsconfigs/strict`)
- **Prettier + ESLint** — formatting & linting
- **[Wrangler](https://developers.cloudflare.com/workers/wrangler/)** — Cloudflare deploy (optional)

## Getting started

```sh
# 1. install Bun (if needed)
curl -fsSL https://bun.sh/install | bash

# 2. install dependencies
bun install

# 3. start the dev server
bun dev
```

Then open http://localhost:4321. Edits hot-reload in the browser.

## Scripts

| Command          | Description                        |
| :--------------- | :--------------------------------- |
| `bun install`    | Install dependencies               |
| `bun dev`        | Dev server (http://localhost:4321) |
| `bun build`      | Production build to `./dist/`      |
| `bun preview`    | Preview the production build       |
| `bun run check`  | Format check + lint                |
| `bun run format` | Auto-format with Prettier          |
| `bun run lint`   | Lint with ESLint                   |

## Project structure

```
lumen-web/
├── public/              … static files served as-is (favicon, …)
├── src/
│   ├── assets/          … images optimized at build time
│   ├── features/        … page-specific composite components
│   ├── layouts/         … shared page shells
│   ├── pages/           … file-based routes
│   │   └── platform/    … features + integrations (catalog)
│   ├── shared/
│   │   ├── routes/      … typed route tree + breadcrumb resolver
│   │   └── ui/          … reusable UI primitives
│   └── styles/          … Tailwind theme tokens
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

## Content model

A marketing-site IA plus a two-tier catalog:

- **Features** (`/platform/features/*`) — seven core product capabilities.
- **Integrations** (`/platform/integrations/*`) — six integrations.

Each item is defined once in `src/features/catalog/catalog.ts` (title, theme
color, path) and `src/shared/routes/paths.ts`, then rendered by its detail
page, the card grids, and the breadcrumb/navigation components. The `/roadmap`
page renders a release-timeline component (`src/shared/ui/Roadmap.astro`).
