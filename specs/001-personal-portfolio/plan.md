# Technical Plan — Personal portfolio site

Companion to `spec.md`. Decisions and their rationale live in `research.md`.

## 1. Stack

| Layer | Choice | Version |
|---|---|---|
| Framework | Astro, static output | 5.x |
| Styling | Tailwind CSS via `@tailwindcss/vite` | 4.x |
| Language | TypeScript (strict) | 6.x |
| Icons | `astro-icon` + Phosphor (`@iconify-json/ph`) | latest |
| Fonts | `@fontsource/instrument-serif`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono` | 5.x |
| Feeds | `@astrojs/rss` | 4.x |
| Sitemap | `@astrojs/sitemap` with i18n map | 3.x |
| Hosting | Cloudflare Pages, static files | — |

No client framework is installed. No animation library. Package manager: pnpm 12, Node 22.23+.

## 2. Architecture

```
Browser ── static HTML/CSS ── Cloudflare Pages (dist/)
                │
                ├── pages/*.astro ─── thin route wrappers (lang + altPath)
                │        └── components/pages/*.astro ─── shared page bodies
                ├── i18n/{en,es}.ts ─── typed dictionaries
                ├── data/{projects,experience,uses}.ts ─── bilingual content
                └── content/writing/{en,es}/*.md ─── notes via content collection
```

Everything is resolved at build time. The only browser JavaScript is an optional
inline enhancement; mobile navigation uses `<details>` so it works with JS disabled.

## 3. Routing & i18n

- `defaultLocale: 'en'`, `prefixDefaultLocale: false` → EN at `/`, ES under `/es/`.
- `trailingSlash: 'always'` so canonical URLs are stable (`/writing/note/`, not `/writing/note`).
- Each page is an explicit wrapper that passes `lang`, `path` and `altPath` to
  `BaseLayout`; no dynamic locale segment, no redirects, no client-side locale detection.
- A ~1 KB inline script preserves scroll position and section hash across the
  language switch; it is a progressive enhancement, not required for navigation.
- Dictionaries are typed: `type Dict = typeof en`, and `es` is declared `satisfies Dict`.
  A missing key is a TypeScript error and therefore a failed build (Article III).

## 4. Design implementation

- Tokens declared once in `src/styles/global.css` under Tailwind v4 `@theme`:
  `--color-paper`, `--color-ink`, `--color-ink-soft`, `--color-line`, `--color-accent`,
  `--font-display`, `--font-sans`, `--font-mono`.
- Utilities: `.shell` (max 1200 px + fluid gutters), `.hairline`, `.eyebrow`
  (mono, uppercase, tracked), `.link-underline` (accent underline on hover/focus).
- Type scale from the spec: display `clamp(2.9rem, 7vw, 6rem)`, H2
  `clamp(1.9rem, 3.4vw, 2.75rem)`, body 17 px/1.65, measure 68 ch.
- Project imagery is imported through `astro:assets` from `src/assets/projects/`
  and emitted as responsive WebP. Cards without a public demo render a typographic
  panel instead of a placeholder image.
- Motion: 200 ms colour/translate transitions; `prefers-reduced-motion` kills them.

## 5. Data flow

1. `src/data/*.ts` exports typed arrays; every human string is `{ en, es }`.
2. Page components receive `lang` and select `copy[lang]`.
3. `src/i18n/index.ts` exposes `t(lang)` and `localize(path, lang)`.
4. Writing entries are loaded with `getCollection('writing')`, filtered by `lang`
   and `draft`, sorted by date descending.

## 6. SEO

- Canonical from `Astro.site` + `path`.
- `hreflang`: `en`, `es`, `x-default` (English), generated from `path`/`altPath`.
- OG/Twitter tags with a 1200×630 image at `/og.png`.
- `@astrojs/sitemap` with locale mapping; `robots.txt` points at it.
- `Person` JSON-LD only on the home page.

## 7. Failure modes

| Risk | Mitigation |
|---|---|
| Missing Spanish string | Typed dictionary, build error |
| Untranslated post | `translationKey` optional; article omits the cross-link |
| External project goes offline | Cards keep stack + summary; CTA is the only failing element |
| Screenshot drift | Images are local copies, not hotlinks; re-capture is a documented chore |
| Font FOUT | Self-hosted, `font-display: swap`, preload the display face only |

## 8. Verification

Executed 2026-11-27 — results in `verification.md`.

- `pnpm check`: 0 errors; `pnpm build`: 11 pages, 0 client JS.
- Lighthouse 100 / 100 / 100 / 100; axe-core 0 violations across 11 routes.
- Slow 4G: LCP 420 ms, CLS 0.0047, 194 KB home transfer, 0 JS.
- Responsive at 375 / 768 / 1024 / 1440; keyboard and reduced-motion passes done.
- Deploy preview on Cloudflare Pages before merging to `main`.

## 9. Delivery phases

See `tasks.md`. Phases 1–3 are v1. Phase 4 is the deferred Persona Mode.
