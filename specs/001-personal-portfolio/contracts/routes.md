# Route & Metadata Contract

Any change to a URL, anchor or metadata rule is a contract change and must be
reflected here in the same commit.

## 1. Routes

| Path | Source | `altPath` | Purpose |
|---|---|---|---|
| `/` | `src/pages/index.astro` | `/es/` | Home (EN) |
| `/es/` | `src/pages/es/index.astro` | `/` | Home (ES) |
| `/writing/` | `src/pages/writing/index.astro` | `/es/writing/` | Notes index (EN) |
| `/es/writing/` | `src/pages/es/writing/index.astro` | `/writing/` | Notes index (ES) |
| `/writing/[slug]/` | `src/pages/writing/[slug].astro` | translated slug or `/es/writing/` | Note (EN) |
| `/es/writing/[slug]/` | `src/pages/es/writing/[slug].astro` | translated slug or `/writing/` | Note (ES) |
| `/uses/` | `src/pages/uses.astro` | `/es/uses/` | Stack (EN) |
| `/es/uses/` | `src/pages/es/uses.astro` | `/uses/` | Stack (ES) |
| `/rss.xml` | `src/pages/rss.xml.ts` | `/es/rss.xml` | Feed (EN) |
| `/es/rss.xml` | `src/pages/es/rss.xml.ts` | `/rss.xml` | Feed (ES) |
| `/404.html` | `src/pages/404.astro` | — | Not found, bilingual body |
| `/og.png` | `public/og.png` | — | Social card, 1200×630 |
| `/cv/Bryan_Gallardo_CV_EN.pdf` | `public/cv/` | — | CV download (EN pages) |
| `/cv/Bryan_Gallardo_CV_ES.pdf` | `public/cv/` | — | CV download (ES pages) |

Rules:

- `trailingSlash: 'always'`; no route may be reachable at two URLs.
- Locale-prefixed routes are the only Spanish surface. No query-string locale.
- URLs are lowercase, hyphenated, no dates in note slugs.

## 2. Anchors

Home anchors are stable and shared by both locales: `#work`, `#about`,
`#experience`, `#writing`, `#contact`. Cross-page links resolve as
`/#work` (EN) and `/es/#work` (ES).

## 3. Metadata

Every page passes `title`, `description`, `path` and `altPath` to `BaseLayout`.

| Tag | Rule |
|---|---|
| `<title>` | `{page title} — Bryan Gallardo`; home uses the full site title |
| `<meta name="description">` | Unique per page and locale, 120–160 chars |
| `<link rel="canonical">` | `Astro.site` + `path`, absolute, with trailing slash |
| `hreflang` | `en`, `es`, `x-default` → EN path |
| `og:type` | `website`, or `article` for notes |
| `og:image` | `/og.png`, 1200×630, with `og:image:alt` |
| `twitter:card` | `summary_large_image` |
| `article:published_time` | Notes only, ISO 8601 |
| JSON-LD | `Person` on `/` and `/es/` only |

## 4. External links

All outbound project, GitHub, LinkedIn and Roblox links open in a new tab with
`rel="noopener noreferrer"`, and their accessible name states the action and the
target, e.g. "Visit MSpa (opens in a new tab)".

## 5. Redirects

Cloudflare handles the apex → `www` decision at the DNS level; the repository
ships no redirect rules except the platform's 404 fallback to `/404.html`.

## 6. Accessibility contract

- `<html lang>` is `en` or `es`, never mixed.
- The language switch is two links with `aria-current="page"` on the active one.
- Switching language preserves the equivalent path, any `#section` hash and the
  scroll offset. Implemented as a progressive enhancement: without JavaScript the
  link still switches page and falls back to the top.
- Icon-only controls carry `aria-label`; decorative icons are `aria-hidden`.
- Focus order follows DOM order; the skip link targets `#main`.
