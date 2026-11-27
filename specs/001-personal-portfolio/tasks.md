# Tasks — Personal portfolio site

Legend: `[x]` done · `[ ]` open · IDs map to requirements in `spec.md`.

## Phase 1 — Foundation

- [ ] T001 `git init`, `.gitignore`, SDD constitution, spec, plan, contracts (FR-001…020 baseline)
- [ ] T002 Scaffold `package.json` with Astro 5, Tailwind 4, TypeScript, Fontsource, astro-icon, RSS, sitemap
- [ ] T003 `astro.config.mjs`: site URL, i18n, sitemap, trailing slash, Tailwind vite plugin (NFR-001, NFR-006)
- [ ] T004 `src/styles/global.css`: `@theme` tokens, base type, focus ring, `.shell`/`.eyebrow`/`.hairline` utilities (Constitution VI)
- [ ] T005 `BaseLayout.astro`: lang, canonical, hreflang, OG, skip link, JSON-LD slot (FR-011, FR-016, FR-017)
- [ ] T006 `Header`/`Footer` with nav, language switch, `<details>` mobile menu (FR-002, FR-003, FR-015)

## Phase 2 — Content model

- [ ] T007 `i18n/en.ts` + `i18n/es.ts` typed dictionaries (FR-003, NFR-007)
- [ ] T008 `data/projects.ts` with four projects, links and screenshots (FR-004)
- [ ] T009 `data/experience.ts` with SolemtI, UAS, English (FR-001)
- [ ] T010 `data/uses.ts` stack groups (FR-010)
- [ ] T011 Copy assets: CV PDF, favicon, OG image, project screenshots (FR-006, FR-011)

## Phase 3 — Pages

- [ ] T012 `HomePage.astro`: Hero (FR-001, FR-019)
- [ ] T013 Work section with cards + "also built" row (FR-004, FR-005)
- [ ] T014 About + skills section
- [ ] T015 Experience timeline
- [ ] T016 Writing preview on home
- [ ] T017 Contact + footer (FR-014)
- [ ] T018 Writing collection config + six seed posts (two notes × two languages) (FR-007, FR-008)
- [ ] T019 Writing index pages EN/ES
- [ ] T020 Article pages EN/ES with translation linking
- [ ] T021 Uses pages EN/ES (FR-010)
- [ ] T022 `404.astro` bilingual (FR-012)
- [ ] T023 RSS feeds EN/ES (FR-009)

## Phase 4 — Quality gates

- [ ] T024 Sitemap, robots.txt, `_headers`, `_redirects` (FR-011)
- [ ] T025 Responsive pass at 375/768/1024/1440 (NFR-004)
- [ ] T026 Keyboard + reduced-motion pass (FR-018, NFR-004)
- [ ] T027 Contrast audit against rendered tokens (NFR-004)
- [ ] T028 `npm run check && npm run build` clean (NFR-002)
- [ ] T029 Lighthouse ≥ 95 across categories (NFR-003)
- [ ] T030 Cloudflare Pages config documented in `quickstart.md` (NFR-006)

## Phase 5 — Deferred feature

- [ ] T031 Persona Mode: `src/i18n/persona/{en,es}.ts`, `[data-persona="on"]` token override, toggle island, persistence (US-5)
