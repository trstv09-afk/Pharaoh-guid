# Grand Egyptian Museum Guide

A multilingual visitor companion for exploring Grand Egyptian Museum highlights and audio-guide stories.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/gem-guide/` — the visitor guide web application.
- `artifacts/gem-heritage/` — the reusable GEM Heritage design system and its live style guide.
- `artifacts/api-server/` — the shared API server.
- `artifacts/mockup-sandbox/` — isolated component previews.
- `artifacts/gem-heritage/tokens.json` — source of truth for the design system's color, type, radius, and spacing tokens.

## Architecture decisions

- Keep GEM Heritage as a separate design-system artifact so the museum guide can adopt it only after visual review.
- Generate the design-system CSS and TypeScript tokens from `tokens.json`; do not edit generated files directly.
- Preserve Georgia and the navy, purple, antique-gold, and ivory palette from the supplied museum CSS.

## Product

The project centers on a mobile-first museum guide, with reusable visual foundations and components for museum stories and multilingual audio-guide interfaces.

## User preferences

- Support English, Russian, and Kazakh.
- Keep the visual direction premium and museum-specific rather than generic: dark navy, deep purple, antique gold, ivory, Georgia typography, and real artifact photography.

## Gotchas

- Edit `artifacts/gem-heritage/tokens.json`, then run `pnpm --filter @workspace/gem-heritage run tokens` when regenerating its token outputs manually.
- A manual Vite build needs both `PORT` and `BASE_PATH`; the managed artifact workflow provides them automatically.
- The audio-guide example in the design-system preview demonstrates interface controls only; it has no connected audio source.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
