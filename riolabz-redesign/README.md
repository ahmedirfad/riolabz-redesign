# Riolabz — Redesign

Homepage redesign built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

- `app/` — routes (App Router). Homepage, services, portfolio, about, contact.
- `components/layout/` — Navbar, Footer
- `components/sections/` — homepage sections (Hero, ServicesGrid, ProcessSteps, etc.)
- `components/graphics/` — the animated hero SVG wireframe
- `content/` — plain TypeScript data files for services and portfolio items. Add a new
  object here to add a new service or project — no need to touch the page components.

## Design tokens

All colors, fonts, and the blueprint-grid/animation utility classes live in
`app/globals.css` under `:root` and `@theme inline`. Change a value there and it
propagates everywhere (Tailwind arbitrary utilities like `bg-ink`, `text-indigo`,
`border-line` all read from these tokens).

## Notes

- Fonts (Space Grotesk, IBM Plex Sans, IBM Plex Mono) load via `next/font/google` in
  `app/layout.tsx` — this requires normal internet access to fonts.googleapis.com at
  build time (works automatically once deployed or run locally).
- The hero wireframe animation respects `prefers-reduced-motion`.
- `content/services.ts` and `content/portfolio.ts` currently hold a representative
  subset of the real site's services/projects — extend these with the full list
  before launch.
- Pages not yet built out: Solutions pages, individual blog posts, testimonials,
  FAQ, careers, and the three Kerala/UK/USA landing pages. The homepage and core
  page shells are done — these follow the same content-file + page pattern.
