# Data Model — Personal portfolio site

All content is build-time data. Every human-readable field is bilingual unless
marked otherwise.

## 1. Project

`src/data/projects.ts`

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes | Stable slug, used as React/Astro key |
| `order` | `number` | yes | Display order, 1-based |
| `year` | `string` | yes | Display label, e.g. `2026` |
| `title` | `string` | yes | Proper noun, not translated |
| `kicker` | `{ en, es }` | yes | One-line category, e.g. "Client site · booking" |
| `summary` | `{ en, es }` | yes | 1–2 sentences, problem → solution |
| `detail` | `{ en, es }` | yes | One concrete, verifiable detail |
| `stack` | `string[]` | yes | 2–4 items, display only |
| `role` | `{ en, es }` | no | Attribution when not solo |
| `links` | `{ labelKey, href, kind }[]` | yes | `kind: 'live' \| 'repo' \| 'play'` |
| `image` | `ImageMetadata` | no | Imported from `src/assets/projects/` |
| `imageAlt` | `{ en, es }` | no | Required when `image` exists |
| `featured` | `boolean` | yes | v1 shows all four |

Invariants: `order` unique; at least one link; `image` ⇒ `imageAlt`; `detail`
must not contain a metric that is not in the CV or confirmed by the owner.

## 2. Timeline entry

`src/data/experience.ts`

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes | — |
| `kind` | `'work' \| 'education' \| 'language'` | yes | Controls label styling |
| `period` | `string` | yes | Display-only, e.g. `Feb — Jun 2026` |
| `title` | `{ en, es }` | yes | Role or programme |
| `org` | `string` | yes | Company or institution |
| `place` | `string` | no | City |
| `points` | `{ en: string[], es: string[] }` | yes | 1–3 bullets, parallel length |
| `order` | `number` | yes | Newest first |

## 3. Uses group

`src/data/uses.ts`

| Field | Type | Required |
|---|---|---|
| `id` | `string` | yes |
| `label` | `{ en, es }` | yes |
| `items` | `string[]` | yes |

## 4. Writing entry (content collection)

`src/content/writing/{en,es}/*.md` · schema in `src/content.config.ts`

| Frontmatter | Type | Required | Notes |
|---|---|---|---|
| `title` | `string` | yes | — |
| `description` | `string` | yes | 120–160 chars |
| `date` | `date` | yes | ISO, displayed as `Nov 2026` |
| `lang` | `'en' \| 'es'` | yes | Must match folder |
| `translationKey` | `string` | no | Pairs EN/ES versions |
| `tags` | `string[]` | no | Max 3 |
| `draft` | `boolean` | no | Default `false`; drafts never render |

Body: Markdown, headings allowed from `##`, no raw HTML except inline code.

## 5. Dictionary

`src/i18n/en.ts` defines the shape; `src/i18n/es.ts` must satisfy it.

| Group | Keys (abridged) |
|---|---|
| `site` | `title`, `description`, `role`, `location` |
| `nav` | `work`, `writing`, `uses`, `contact`, `menu`, `skipToContent` |
| `hero` | `eyebrow`, `pitch`, `availability`, `primaryCta`, `secondaryCta`, `meta.*` |
| `work` | `eyebrow`, `title`, `intro`, `alsoBuilt`, `visit`, `repo`, `play` |
| `about` | `eyebrow`, `title`, `body[]`, `skillsTitle`, `skillGroups` |
| `experience` | `eyebrow`, `title`, `kinds.work/education/language` |
| `writing` | `eyebrow`, `title`, `intro`, `read`, `empty`, `back`, `minRead` |
| `uses` | `eyebrow`, `title`, `intro`, `note` |
| `contact` | `eyebrow`, `title`, `body`, `emailCta`, `cvCta`, `socials` |
| `footer` | `colophon`, `rights`, `builtWith` |
| `meta` | per-page `title`/`description` for home, writing, uses, 404 |

## 6. Feature flags

`src/config/features.ts`

| Flag | v1 | Meaning |
|---|---|---|
| `personaMode` | `false` | Renders the toggle only when a persona dictionary exists |
