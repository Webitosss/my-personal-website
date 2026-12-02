# Verification — 2026-11-27

Environment: Node 26.13.1, pnpm 12.21.0, Chromium 159 (Playwright), Lighthouse 13.6.0,
served with `astro preview` from the production build.

## 1. Build and type checks

| Command | Result |
|---|---|
| `pnpm check` | 0 errors, 0 warnings, 0 hints (38 files) |
| `pnpm build` | 11 static pages, 0 client JS files |
| CSS shipped | 32 KB uncompressed, 9 KB transferred |
| Images | 11 responsive WebP variants generated from 3 sources |

## 2. Lighthouse — desktop, production build

| Category | Score |
|---|---|
| Performance | 100 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

Metrics: FCP 753 ms · LCP 753 ms · TBT 0 ms · CLS 0.

## 3. Accessibility — axe-core, WCAG 2.2 AA + best practices

All 11 routes audited (`/`, `/es/`, both writing indexes, four articles, both Uses
pages, `404.html`): **0 violations, 0 console errors**.

Manual keyboard pass at 375 px: first tab stop is the skip link, second is the
wordmark, then EN/ES, then the menu disclosure; `Enter` opens the menu and the
next tab stop is the first link. All standalone controls measure ≥44 px; inline
links meet WCAG 2.2 target spacing.

## 4. Performance budget — Slow 4G, cold cache

| Route | LCP | CLS | Transfer | JS |
|---|---|---|---|---|
| `/` | 420 ms | 0.0047 | 194 KB | 0 |
| `/es/` | 408 ms | 0.0048 | 194 KB | 0 |
| `/writing/nextjs-popup-login/` | 396 ms | 0.0014 | 117 KB | 0 |

Budget (NFR-002): LCP < 1800 ms, JS < 40 KB. Both met with a wide margin.
Fonts account for 130 KB of the home transfer; images are lazy-loaded below the fold.
The small CLS comes from `font-display: swap` and is well under the 0.1 threshold.

## 5. Metadata and routing

- Canonical, `hreflang` en/es and `x-default` verified on home, article and Uses pages.
- Language switch maps `/writing/nextjs-popup-login/` → `/es/writing/nextjs-popup-login/`.
- Scroll position survives the switch: `/` → `/es/` kept 1600 px, `/writing/` →
  `/es/writing/` kept 490 px, `/uses/` → `/es/uses/` kept 250 px, and
  `/#writing` → `/es/#writing` jumped to the section (4710 px).
- Sitemap lists 10 indexable URLs (404 excluded) with `xhtml:link` alternates.
- RSS feeds valid for both locales; `robots.txt` points at `sitemap-index.xml`.
- CV PDFs served with HTTP 200 (EN 204 KB, ES 206 KB), linked per locale, no phone number.

## 6. Responsive

Screenshots at 1440, 768 and 375 px for home (EN), plus 1440 px for ES home,
writing index, article, Uses and 404. Horizontal overflow measured as 0 px on all
tested routes. Mobile menu verified open at 375 px.

## 7. Known follow-ups

- Mayo–Yoreme public dictionary route currently returns a PHP fatal error; the
  portfolio links the working landing page only.
- The two seeded notes are drafted from CV facts and need the owner's review.
- Persona Mode remains behind `features.personaMode = false` (task T031).
