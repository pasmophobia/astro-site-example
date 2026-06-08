# orbit2026

A static recruitment-style site for the fictional **Orbit Space Academy** — a
cadet-recruitment microsite.

> [!NOTE]
> This repository is a **technical test fixture**. It deliberately reuses the
> tech stack and directory layout of a real-world recruitment site, but every
> piece of content (copy, names, imagery) is fictional and placeholder. It
> exists for tooling, build, and benchmarking experiments.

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
orbit2026/
├── public/              … static files served as-is (favicon, …)
├── src/
│   ├── assets/          … images optimized at build time
│   ├── features/        … page-specific composite components
│   ├── layouts/         … shared page shells
│   ├── pages/           … file-based routes
│   │   └── dep-and-div/ … Divisions (dep) and Special Teams (div)
│   ├── shared/
│   │   ├── routes/      … typed route tree + breadcrumb resolver
│   │   ├── shape/       … decorative SVG shapes
│   │   └── ui/          … reusable UI primitives
│   └── styles/          … Tailwind theme tokens
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

## Content model

The site has a top page plus four sections (Calendar, FAQ, Join, Contact) and a
two-tier catalog of teams:

- **Divisions** (`/dep-and-div/dep/*`) — seven core teams.
- **Special Teams** (`/dep-and-div/div/*`) — six project teams.

Each unit is defined once in `src/features/dep-and-div/Divisions.ts` (title,
theme color, path) and `src/shared/routes/paths.ts`, then rendered by its
detail page, the card grids, and the breadcrumb/navigation components.
