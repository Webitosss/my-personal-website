# Quickstart

## Requirements

- Node.js 22.23+ (developed on 26)
- pnpm 10+

## Commands

```bash
pnpm install         # install dependencies
pnpm dev             # http://localhost:4321
pnpm check           # Astro + TypeScript diagnostics
pnpm build           # static output in dist/
pnpm preview         # serve dist/ locally
```

## Quality gates

With `pnpm preview` running:

```bash
pnpm qa:a11y   # axe-core audit, every route, WCAG 2.2 AA + best practices
pnpm qa:perf   # LCP, CLS and transferred bytes on emulated Slow 4G
pnpm qa:shots  # screenshots to ./.qa at 1440, 768 and 375 px
CHROME_PATH=... pnpm qa:lighthouse   # full Lighthouse JSON into ./.qa
```

## Editing content

### A project

`src/data/projects.ts` — edit the entry; every user-facing string has `en` and `es`.
Images go in `src/assets/projects/` and are imported at the top of the file. If a
project has no public demo, delete `image` and the card renders a typographic panel.

### A timeline entry

`src/data/experience.ts`. Keep `points.en` and `points.es` the same length.

### The Uses page

`src/data/uses.ts` — group label plus a flat list of technologies.

### A note

```bash
touch src/content/writing/en/my-note.md src/content/writing/es/my-note.md
```

```yaml
---
title: "A short, specific title"
description: "120–160 characters of what the note argues."
date: 2026-11-27
lang: en          # must match the folder
translationKey: my-note
tags: ["nextjs"]
draft: false
---
```

The Spanish file uses `lang: es` and the same `translationKey` so the two versions
link to each other. Drafts never render. `pnpm build` fails if frontmatter is
invalid.

### UI copy

`src/i18n/en.ts` is the source of truth for the dictionary shape. Update `es.ts`
in the same commit; TypeScript refuses a missing key.

## Design tokens

Everything visual lives in `src/styles/global.css` under `@theme`. Do not add
colours, fonts or shadows at the component level.

## Deploy — Cloudflare Pages

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `pnpm build` |
| Output directory | `dist` |
| Node version | 20 or newer |
| Production branch | `main` |

`public/_headers` sets immutable caching for hashed assets and basic security
headers. No adapter, no functions, no environment variables.

## Adding Persona Mode later

1. Create `src/i18n/persona/en.ts` and `es.ts` overriding a subset of dictionary keys.
2. Flip `features.personaMode` in `src/config/features.ts` to `true`.
3. Add `[data-persona="on"]` token overrides next to `@theme`.
4. Toggle writes `data-persona` on `<html>` and persists to `localStorage`.
