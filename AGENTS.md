# Project Memory

## Component Directories
- `src/components/ui/` — **shadcn/ui** components (55 core primitives)
- `src/components/cult-ui/` — **cult-ui** components (76, third-party registry)
- `src/components/magicui/` — **Magic UI** components (75, third-party registry)
- `src/components/animata/` — **Animata** components (130+, third-party registry, CLI uses `https://animata.design/r/<category>/<name>.json`)
- `src/components/shapes/` — Shared SVG mask defs (Animata dependency)
- `src/hooks/use-mouse-position.ts` — Animata hook (pointer tracking)
- `src/components/motion-primitives/` — **Motion Primitives** (33 components + 2 hooks, CLI uses `npx motion-primitives@latest add <name>`)

All fourth-party directory (`ui/`, `cult-ui/`, `magicui/`, `animata/`, `shapes/`, `motion-primitives/`) are excluded from ESLint and TypeScript checking via `eslint.config.mjs` and `tsconfig.json`.

## Component Registries (components.json)
- `@cult-ui` → `https://cult-ui.com/r/{name}.json`
- `@magicui` — built-in shadcn CLI namespace (no URL needed)
- Animata — direct URL via `npx shadcn@latest add https://animata.design/r/<category>/<name>.json`

## Tech Stack
- Remotion 4.0.470 (webpack-based bundler)
- Vite 6 (for shadcn CLI compat, optional `vite:dev`)
- React 19, TypeScript 5.9
- Tailwind CSS v4 (`@import "tailwindcss"`, `@theme inline` syntax)
- Framer Motion 12

## Key Config Files
- `remotion.config.ts` — Remotion webpack override (Tailwind v4 plugin + `@` path alias)
- `vite.config.ts` — Vite plugins (`@vitejs/plugin-react`, `@tailwindcss/vite`) + `@` alias
- `components.json` — shadcn UI config + custom registries
- `opencode.json` — MCP server config (shadcn)

## Custom Animations (Remotion-compatible)
All animations use `useCurrentFrame()` + `interpolate()` / `spring()` from `remotion`.
CSS animations from third-party components are ignored via ESLint/TS exclusions.

## CMS Dashboard
- `src/CmsDashboard/` — 540×960, 180 frames @ 30fps
- Components: `AnimatedSidebar`, `StatsGrid`, `RecentPosts`, `TrafficChart`
- Uses shadcn Card, Avatar, Badge, Button components

## Commands
- `npm run dev` — Remotion Studio
- `npm run build` — Remotion bundle
- `npm run vite:dev` — Vite dev server
- `npm run lint` — ESLint + TypeScript check
