# Research & Decisions

| ID | Decision | Alternatives rejected | Why |
|---|---|---|---|
| D1 | Astro 5 static | Next.js SSG, plain HTML | Content-first site: Astro ships HTML with ~0 JS and no hydration cost. Next.js adds a runtime and App Router overhead for no benefit here. Plain HTML would make bilingual routing and typed content manual. |
| D2 | Tailwind v4 via `@tailwindcss/vite` | Tailwind 3 + PostCSS, vanilla CSS | v4 keeps tokens in one `@theme` block and drops the config file. Matches the "tokens only" rule in the constitution. |
| D3 | Path-based i18n (`/` EN, `/es/` ES) | client-side toggle, `?lang=` param, auto-redirect | Indexable, shareable, no flash of wrong language, no JS dependency. Explicit wrappers avoid a catch-all route that is hard to debug. |
| D4 | Typed dictionaries with `satisfies` | JSON files, runtime lookup with fallback | A missing Spanish key becomes a build error instead of an English leak (Constitution III). |
| D5 | Self-hosted fonts via Fontsource | Google Fonts CDN | Removes a third-party request, avoids layout surprises, allows immutable caching; licensing is already compatible. |
| D6 | Instrument Serif + Inter + JetBrains Mono | All-serif editorial stack; all-sans Swiss; Playfair/Source Serif | Portfolio needs editorial personality without literary heaviness. Serif display + neutral sans body + mono metadata reads contemporary and stays legible in Spanish. |
| D7 | Four project cards + "also built" row | Case-study pages per project | No project has written case-study material yet; a card with a live link is more honest than a thin article. Revisit when two case studies exist. |
| D8 | Local screenshots through `astro:assets` | hotlinked screenshots, no imagery | Local WebP output is fast, stable and cacheable; hotlinks rot. Cards without a public demo use a typographic panel rather than a fake mockup. |
| D9 | `<details>` mobile navigation | client-side menu state, framework island | Works with JS disabled and is keyboard-accessible by default; keeps the JS budget near zero. |
| D10 | Cloudflare Pages | Vercel, Netlify | Static output; free tier, global CDN, `_headers` support, no adapter required. Vercel was already used for MSpa, which keeps the portfolio independent of the client's platform. |
| D11 | Phone number omitted from the site and from both CV PDFs | publishing CV phone | Public phone numbers are scraped. Email, LinkedIn and GitHub are enough for a first contact. |
| D12 | English default at `/` | Spanish default | Owner's choice for international reach; Spanish is reachable in one click and fully translated, not a machine translation. |
| D13 | Notes seeded from real work | empty writing section | A writing section with no posts is a dead link in the nav; two short, factual notes are better than an empty state, and they give recruiters proof of reasoning. |
| D14 | Persona Mode as a content layer | theme replacement | A second dictionary plus accent-token override reuses the i18n architecture and cannot break layout. Flag stays `false` until content exists. |

## Open questions carried into v1

- None blocking. Project screenshots are captured from live sites and may need
  re-capturing if the designs change.
- MSpa is credited as a solo client build, per the owner's confirmation.
- Mayo–Yoreme is credited as a five-person UAS social-service project; Bryan's
  contribution is backend and database design.
