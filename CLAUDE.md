# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Astro v5 static site using Bun as the package manager and runtime. This is a
**technical test fixture**: it mirrors the tech stack and directory structure of
a real recruitment site, but with entirely fictional content (the "Orbit Space
Academy" cadet-recruitment site). Use it for experiments, benchmarks, and
tooling tests.

## Commands

- `bun dev` — Start dev server (localhost:4321)
- `bun build` — Production build to `./dist/`
- `bun preview` — Preview production build locally

## Linting & Formatting

Uses Prettier for formatting and ESLint for linting:

- Indent style: tabs
- Quote style: double quotes
- Prettier plugins: prettier-plugin-astro, prettier-plugin-tailwindcss
- ESLint: typescript-eslint recommended + eslint-plugin-astro recommended
- Some rules (prefer-const, no-unused-vars) are disabled for `.astro`, `.svelte`, and `.vue` files

Scripts:

- `bun run format` — auto-format with Prettier
- `bun run format:check` — check formatting
- `bun run lint` — lint with ESLint
- `bun run lint:fix` — auto-fix lint issues
- `bun run check` — run both format check and lint

## TypeScript

Extends `astro/tsconfigs/strict`.

## Architecture

- `src/pages/` — file-based routes. The two-tier catalog lives under
  `src/pages/dep-and-div/{dep,div}/` (Divisions and Special Teams), each with an
  index list page and per-unit detail pages.
- `src/layouts/` — shared page shells (`Layout`, `DefaultLayout`, `DepDivLayout`).
- `src/features/` — page-specific composite components (cards, news).
- `src/shared/ui/` — reusable UI primitives (headings, hero, footer, etc.).
- `src/shared/routes/` — the typed route tree (`paths.ts`), its derived types
  (`types.ts`), and the breadcrumb resolver (`chain.ts`).
- `src/features/dep-and-div/Divisions.ts` — the catalog data (title, color,
  path) keyed by unit; the detail pages and cards read from it.
- `src/styles/global.css` — Tailwind v4 theme tokens (palette + font).

When adding a unit, update `paths.ts`, `Divisions.ts`, and add the matching
`src/pages/dep-and-div/<dep|div>/<key>.astro` page.
