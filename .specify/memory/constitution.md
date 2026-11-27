# Constitution — bryangallardo.dev

Version 1.0.0 · Ratified 2026-11-27

These articles govern every change in this repository. A change that violates an
article must either be rejected or accompanied by an amendment here.

## I. Spec before code

Every user-visible behaviour traces to a requirement ID in
`specs/001-personal-portfolio/spec.md`. Work that has no requirement gets a
requirement first, or it does not ship. Tasks live in `tasks.md` and are checked
off as they land.

## II. Truthful content

No invented metrics, employers, clients, or technologies. Every claim must trace
to the CV, a live URL, or the owner's explicit confirmation in the conversation
record. Team work is credited as team work. Academic and client projects keep
their real attribution (UAS social service, MSpa client).

## III. Bilingual parity

Every user-visible string exists in both `en` and `es` dictionaries. The
dictionary type is checked at build time: a missing Spanish key fails the build,
it does not silently fall back to English. Content posts declare their language
explicitly and pair across locales via `translationKey`.

## IV. Performance and restraint

Static HTML first. JavaScript is limited to progressive enhancements (mobile
navigation, future mode toggles); no client framework, no animation library.
Budgets: shipped JS under 40 KB gzip, LCP under 1.8 s on a mid-range phone,
Lighthouse ≥ 95 in performance, accessibility, best practices and SEO.

## V. Accessibility (WCAG 2.2 AA)

Visible focus on every interactive element, 4.5:1 text contrast, 3:1 for
meaningful non-text UI, 44 px targets for standalone controls (buttons, icon
buttons, navigation rows), and WCAG 2.2 minimum target spacing for inline links.
Semantic landmarks, skip link, correct `lang` per page, and full support for
`prefers-reduced-motion`. Colour is never the only carrier of meaning.

## VI. Editorial discipline

Only design tokens from `src/styles/global.css` may be used. No box shadows, no
gradients, no decorative illustration. One accent colour, used for links, hover,
focus and the future Persona theme. Hairline rules organise the page; spacing
comes from the 8 px scale. The layout must stay readable at 375 px and at
1440 px without changing its character.

## VII. Version control

Conventional commits (`feat:`, `fix:`, `docs:`, `chore:`), one concern per
commit, no secrets or binaries larger than 3 MB. Spec documents change in the
same commit as the behaviour they describe.
