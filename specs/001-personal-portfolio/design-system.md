# Design System — bryangallardo.dev

Source of truth for implementation: `src/styles/global.css` (`@theme` block).
This document explains the intent; the CSS is what ships.

## 1. Colour

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--color-paper` | `#FAF9F6` | Page background (warm paper, not white) | — |
| `--color-surface` | `#FFFFFF` | Image frames, empty panels | — |
| `--color-ink` | `#141414` | Headings, body, primary button | 17.5:1 on paper |
| `--color-ink-soft` | `#5C5A55` | Secondary copy, metadata | 6.54:1 on paper |
| `--color-line` | `#E3E0D9` | Hairline rules, borders | decorative |
| `--color-accent` | `#B4371E` | Links, hover, focus accents, dot | 5.69:1 on paper |

Rules:

- One accent. Never use it for body copy or large fills except the hover state of
  the primary button.
- No shadows, gradients, or tinted cards.
- On the ink contact section, text runs at `paper/70` or higher; the accent is not
  used for text there (insufficient contrast on ink).
- Success/destructive colours are intentionally absent: there is no UI that needs them.

## 2. Typography

| Role | Family | Notes |
|---|---|---|
| Display | Instrument Serif 400 + italic | Name, section titles, article titles, pull quotes |
| Body / UI | Inter Variable | 17px base, 1.65 line-height, optical sizing on |
| Labels | JetBrains Mono Variable | 11px, uppercase, `0.12–0.18em` tracking |

Scale:

| Token | Size | Use |
|---|---|---|
| `--text-display` | `clamp(2.9rem, 7vw, 6rem)` / 0.95 | Hero name only |
| `--text-h2` | `clamp(1.9rem, 3.4vw, 2.75rem)` / 1.05 | Section titles |
| `--text-h3` | `clamp(1.35rem, 2vw, 1.6rem)` / 1.2 | Article body headings, card titles |
| body | `1.0625rem` / 1.65 | Prose, max 68ch |
| small | `0.875rem` | Card detail, forms |
| label | `0.6875rem` | Eyebrows, stack lines, dates |

Italic is reserved for the surname and display accents; never for body emphasis
(use `<strong>` or an accent underline instead).

## 3. Layout

- Container `.shell`: 1200 px max, fluid gutters `clamp(1.25rem, 5vw, 4rem)`.
- 12-column grid for section bodies; editorial two-column split (4/7 or 5/6).
- Vertical rhythm: 8 px base; section padding `clamp(5rem, 10vw, 9rem)`.
- Hairlines (`1px --color-line`) separate every major block; whitespace does the
  grouping instead of boxes.
- Sticky header 64 px mobile / 80 px desktop, bottom hairline, paper at 90% with
  backdrop blur.
- Breakpoints exercised: 375, 768, 1024, 1440.

## 4. Components

| Component | Spec |
|---|---|
| Wordmark | Instrument Serif ~19px, accent full stop |
| Nav link | Inter 14px, `ink-soft` → `ink` on hover, accent underline |
| Language switch | Mono 11px `EN / ES`, 44×44 tap area, active in `ink` with `aria-current` |
| Primary button | Ink fill, paper text, 14px, `px-5 py-3`; hover/focus → accent fill |
| Secondary action | Text + icon, accent underline on hover, 44px row height |
| Project card | 6/6 split; 16:10 image frame with hairline; mono kicker + year; serif title; summary; detail; stack + single external CTA |
| Empty project panel | Surface fill, hairline, mono "No public demo", large serif title |
| Timeline row | 3/9 split; mono period and kind; serif role; accent dash bullets |
| Article card | 3/9 split; mono date; serif title; description; mono "Read note" |
| Tag | 1px line, mono 10px uppercase, no radius |
| Contact block | Ink background, paper text, display title, serif email link |
| Footer | Three columns, mono eyebrows, hairline bottom |

## 5. Motion

- 200 ms colour transitions; 500 ms image scale on card hover (2%).
- No entrance animations, no parallax, no scroll effects.
- `prefers-reduced-motion` shortens every transition to 0.01 ms and disables
  smooth scrolling.

## 6. Iconography

- Phosphor via `astro-icon`, server-rendered SVG, 16–24 px.
- Decorative icons `aria-hidden`; icon-only controls have an accessible name.
- No emoji as UI.

## 7. Persona Mode (deferred)

The mode reuses this system; it does not replace it.

| Surface | Default | Persona (`[data-persona="on"]`) |
|---|---|---|
| Accent | `#B4371E` | Persona red |
| Copy | `src/i18n/{en,es}.ts` | `src/i18n/persona/{en,es}.ts` overrides |
| Layout, type, spacing | unchanged | unchanged |

The toggle ships only when `features.personaMode` is `true` and both persona
dictionaries exist.

## 8. Anti-patterns

- Second accent colour, gradients, glassmorphism, drop shadows.
- Cards inside cards, rounded corners above 4 px.
- All-caps body text, letterspaced lowercase labels.
- Accent text on the ink contact section.
- Images without alt text or without fixed aspect boxes (layout shift).
