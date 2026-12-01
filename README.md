# bryangallardo.dev

Personal portfolio of **Bryan Orlando Gallardo Valadez** — software developer in
Mazatlán, México. Bilingual (English / Spanish), static, editorial.

## Stack

Astro 5 · Tailwind CSS 4 · TypeScript · self-hosted Instrument Serif, Inter,
JetBrains Mono · Cloudflare Pages.

## Development

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm check
pnpm build
pnpm preview
```

Quality gates (with `pnpm preview` running on port 4321):

```bash
pnpm qa:a11y   # axe-core, WCAG 2.2 AA, all routes
pnpm qa:perf   # LCP / CLS / transfer on Slow 4G
pnpm qa:shots  # screenshots at 1440 / 768 / 375
pnpm qa:lighthouse  # full Lighthouse report into ./.qa
```

## Documentation (SDD)

The project is specified before it is built. Start here:

| Document | Contents |
|---|---|
| [`.specify/memory/constitution.md`](.specify/memory/constitution.md) | Non-negotiable rules: truthfulness, bilingual parity, performance, a11y, design discipline |
| [`specs/001-personal-portfolio/spec.md`](specs/001-personal-portfolio/spec.md) | Problem, users, user stories, functional requirements |
| [`specs/001-personal-portfolio/plan.md`](specs/001-personal-portfolio/plan.md) | Stack, architecture, data flow, SEO, verification |
| [`specs/001-personal-portfolio/data-model.md`](specs/001-personal-portfolio/data-model.md) | Content schemas and dictionary contract |
| [`specs/001-personal-portfolio/contracts/routes.md`](specs/001-personal-portfolio/contracts/routes.md) | URL, anchor and metadata contract |
| [`specs/001-personal-portfolio/research.md`](specs/001-personal-portfolio/research.md) | Decisions and rejected alternatives |
| [`specs/001-personal-portfolio/design-system.md`](specs/001-personal-portfolio/design-system.md) | Colour, type, layout, component and motion rules |
| [`specs/001-personal-portfolio/verification.md`](specs/001-personal-portfolio/verification.md) | Build, axe, Lighthouse and budget results |
| [`specs/001-personal-portfolio/tasks.md`](specs/001-personal-portfolio/tasks.md) | Task board |
| [`specs/001-personal-portfolio/quickstart.md`](specs/001-personal-portfolio/quickstart.md) | Editing content and deploying |

## Content sources

- CV: `public/cv/Bryan_Gallardo_CV_EN.pdf` and `public/cv/Bryan_Gallardo_CV_ES.pdf`
- Projects: MSpa, Hunter x Hijinks, Mayo–Yoreme translator, emotion-aware attendance
- Contact: bryanprob@gmail.com · [GitHub](https://github.com/Webitosss) · [LinkedIn](https://www.linkedin.com/in/gallardo-valadez-bryan-orlando/)
