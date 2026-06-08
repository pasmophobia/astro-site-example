# Contributor notes

This repo is a technical test fixture, so the rules are intentionally light. The
conventions below mirror the structure the fixture is modeled on.

- 🔴 Required
- 🔵 Recommended

## HTML & components

- 🔴 Import the `Layout` and typography components (`Heading*`, `Paragraph`, …)
  and write markup inside them rather than raw tags.
- 🔴 Use Astro's [`Image` component](https://docs.astro.build/en/guides/images/)
  for images.
- 🔴 When referencing an image in markup or CSS, `import` it first instead of
  hard-coding the path.

## Styling

- 🔵 Prefer [Tailwind CSS](https://tailwindcss.com/docs) for styling.
- 🔵 Use the theme tokens defined in `src/styles/global.css` for colors.
- 🔵 Use [Tailwind's responsive utilities](https://tailwindcss.com/docs/responsive-design)
  for responsive layouts.

## Before committing

- 🔵 Run `bun run check` (format check + lint) and `bun build` to confirm the
  site still builds.
