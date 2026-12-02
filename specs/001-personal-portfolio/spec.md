# Feature Specification — Personal portfolio site

- **Feature:** 001-personal-portfolio
- **Owner:** Bryan Orlando Gallardo Valadez
- **Status:** Approved 2026-11-27
- **Domain:** https://bryangallardo.dev

## 1. Problem

Bryan is an early-career full-stack developer finishing a Computer Science degree at
UAS Mazatlán. His CV is a PDF, his work is scattered across Vercel, Roblox and a
university subdomain, and none of it is presented in one place. Recruiters cannot
quickly verify what he has actually shipped, and local/Spanish-speaking clients have
no way to read about him in their own language.

## 2. Goal

A fast, bilingual, editorial-quality portfolio that answers three questions in under
a minute: *who is this*, *what has he shipped*, *how do I contact or hire him* — and
that Bryan can update without touching layout code.

## 3. Non-goals (v1)

Case-study detail pages, contact form with a backend, analytics, CMS, comments and
dark mode. **Persona Mode** is specified as a follow-up feature and only its
integration point ships in v1.

## 4. Users

| Persona | Context | Success looks like |
|---|---|---|
| Recruiter (EN) | Scanning 20 portfolios, 60 seconds each | Role, seniority and location understood; 3 credible projects with live links; CV downloaded |
| Hiring engineer | Judging depth | Stack visible; real production work distinguishable from coursework; code reachable on GitHub |
| Spanish-speaking client | Local, mobile-first | Everything readable in native Spanish; contact in one tap |
| Bryan (owner) | Maintenance | Edit a data file or drop a Markdown file; push to deploy |

## 5. User stories & acceptance criteria

### US-1 — Recruiter scan (P1)

- [ ] Above the fold on a 375 px viewport: name, role, one-line pitch, location, availability, primary CTA.
- [ ] Work section lists exactly four featured projects with stack, summary and a working link where a public demo exists.
- [ ] CV PDF downloads from the hero and the contact section.
- [ ] No claim on the page lacks a public artifact behind it.

### US-2 — Engineer depth check (P1)

- [ ] Each project card states the problem, the stack and one concrete detail (not marketing copy).
- [ ] GitHub profile is linked in header/footer; "also built" row exposes the supporting repositories.
- [ ] At least two technical notes describe real decisions from real work.

### US-3 — Spanish parity (P1)

- [ ] Every page exists under `/es/` with translated navigation, metadata and body copy.
- [ ] The language switch keeps the visitor on the equivalent page and at the same scroll position, not at the home page or the top.
- [ ] `<html lang>` is correct on both trees and `hreflang` pairs them.

### US-4 — Owner maintenance (P1)

- [ ] Adding a project means editing one typed data file.
- [ ] Adding a note means creating one Markdown file with frontmatter.
- [ ] `pnpm build` fails on a missing dictionary key or malformed content.

### US-5 — Persona Mode (P3, deferred)

- [ ] Reserved: header slot exists behind `features.personaMode = false`.
- [ ] When enabled: alternate copy dictionary plus accent token swap, persisted, bilingual.
- [ ] v1 must not render an inactive button.

## 6. Functional requirements

| ID | Requirement |
|---|---|
| FR-001 | Home renders Hero → Work → About → Experience → Writing → Contact in that order |
| FR-002 | Header shows wordmark, nav (Work, Writing, Uses, Contact), language switch, GitHub link |
| FR-003 | Language switch maps `/x` ⇄ `/es/x`, preserving the page, the section hash and the scroll position, and sets `aria-current` |
| FR-004 | Work items show image (when available), year, title, summary, stack, and a single external CTA |
| FR-005 | All external links use `target="_blank"` + `rel="noopener noreferrer"` |
| FR-006 | Each locale links its own CV PDF (EN → `CV_EN.pdf`, ES → `CV_ES.pdf`) and the label states the language |
| FR-007 | Writing index lists published posts for the active locale, newest first |
| FR-008 | Article pages render Markdown, expose date, back link and translation link |
| FR-009 | RSS feed per locale at `/rss.xml`, `/es/rss.xml` |
| FR-010 | `/uses` lists stack grouped by Frontend, Backend, Data, Game, Integration, Tooling |
| FR-011 | Each page emits canonical, `hreflang` en/es/`x-default`, Open Graph, Twitter card |
| FR-012 | `404` page returns to home and explains the miss in both languages |
| FR-013 | Persona Mode is not rendered while its feature flag is false |
| FR-014 | Contact exposes email, LinkedIn, GitHub; phone number is never published |
| FR-015 | Mobile navigation works with keyboard only and without JavaScript |
| FR-016 | Skip link is the first focusable element on every page |
| FR-017 | Home emits `Person` JSON-LD with name, role, location and sameAs links |
| FR-018 | `prefers-reduced-motion` disables all non-essential motion |
| FR-019 | Copy never inflates seniority: "Software Developer", early-career stated once, team work credited |
| FR-020 | Every page has a unique title and description in both locales |

## 7. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-001 | Static output only; no server runtime, no adapter |
| NFR-002 | Shipped JS < 40 KB gzip; LCP < 1.8 s on a throttled mid-range phone |
| NFR-003 | Lighthouse ≥ 95 on all four categories |
| NFR-004 | WCAG 2.2 AA: focus, contrast, targets, landmarks, reduced motion |
| NFR-005 | Builds and renders without client-side JavaScript for all content |
| NFR-006 | Deploys on Cloudflare Pages from `main`, build `pnpm build`, output `dist` |
| NFR-007 | Content edits require only `src/data/*` or `src/content/writing/*`, never markup |

## 8. Dependencies & assumptions

- Domain `bryangallardo.dev` is owned/reserved by the owner.
- CVs exist in English and Spanish and are linked per locale; the PDFs themselves are unmodified owner documents.
- MSpa, Hunter x Hijinks and Mayo–Yoreme stay publicly reachable.
- No analytics or cookie banner is required, because no tracking is added.
