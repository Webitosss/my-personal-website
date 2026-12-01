export const en = {
  site: {
    name: 'Bryan Gallardo',
    title: 'Bryan Gallardo — Software Developer',
    description:
      'Software developer in Mazatlán, México. I build full web products with Next.js, NestJS and Python — from a live client booking site to a Roblox fighting game.',
    role: 'Software Developer',
    location: 'Mazatlán, México',
    email: 'bryanprob@gmail.com',
    cvPath: '/cv/Bryan_Gallardo_CV_EN.pdf',
    github: 'https://github.com/Webitosss',
    linkedin: 'https://www.linkedin.com/in/gallardo-valadez-bryan-orlando/',
  },
  nav: {
    work: 'Work',
    writing: 'Writing',
    uses: 'Uses',
    contact: 'Contact',
    menu: 'Menu',
    home: 'Home',
    language: 'Change language',
    primary: 'Primary',
    mobile: 'Mobile',
    footer: 'Footer',
    english: 'English',
    spanish: 'Español',
  },
  hero: {
    eyebrow: 'Software Developer · Mazatlán, MX',
    pitch:
      'I build full web products: Next.js and React on the front, NestJS and Python on the back. Three of them are live right now.',
    availability: 'Open to junior full-stack roles · Remote · Open to relocation',
    ctaWork: 'View selected work',
    ctaCv: 'Download CV',
    ctaCvNote: 'PDF · English',
    meta: [
      { label: 'Base', value: 'Mazatlán, Sinaloa' },
      { label: 'Focus', value: 'Next.js · NestJS · Python' },
      { label: 'Languages', value: 'Spanish (native) · English (B1)' },
    ],
  },
  work: {
    eyebrow: '01 — Selected work',
    title: 'Selected work',
    intro: 'Four projects where I can show the work, not just describe it.',
    alsoBuilt: 'Also built',
    visit: 'Visit site',
    play: 'Play the game',
    repo: 'View code',
    noDemo: 'No public demo',
  },
  about: {
    eyebrow: '02 — About',
    title: 'A developer for the unglamorous parts',
    body: [
      'I am a software developer from Mazatlán. I finished a B.S. in Computer Science at the Universidad Autónoma de Sinaloa in 2026, and I have been writing production code since: two Next.js applications at Solemti and a booking site for a real spa client.',
      'I like the parts of the job that are easy to skip: data models, error states, the bug that only appears twice a day. My best work is full-stack — a typed front end, a clean API and a schema that makes the next feature cheap.',
      'I am looking for a junior full-stack role where code review is taken seriously. I am based in Mazatlán and happy to relocate; remote works too.',
    ],
    skillsTitle: 'Working stack',
    skillGroups: [
      { label: 'Frontend', items: 'React · Next.js · TypeScript · JavaScript' },
      { label: 'Backend', items: 'NestJS · Node.js · Python · FastAPI · PHP' },
      { label: 'Data', items: 'PostgreSQL · MongoDB · TypeORM' },
      { label: 'Tools', items: 'Git · GitHub · Vercel · Cloudflare · IBM ACE · OpenCode' },
    ],
  },
  experience: {
    eyebrow: '03 — Experience',
    title: 'Experience & education',
    kinds: {
      work: 'Work',
      education: 'Education',
      language: 'Language',
    },
  },
  writing: {
    eyebrow: '04 — Writing',
    title: 'Notes from the work',
    intro: 'Short write-ups about bugs I fixed and systems I had to design. No tutorials.',
    all: 'All notes',
    read: 'Read note',
    empty: 'No notes in this language yet.',
    back: 'Back to notes',
    translation: 'Read in Spanish',
  },
  uses: {
    eyebrow: '05 — Uses',
    title: 'What I work with',
    intro:
      'The stack I actually use, without the logo wall. This site is Astro, Tailwind CSS and three self-hosted typefaces.',
  },
  contact: {
    eyebrow: '06 — Contact',
    title: "Let's build something.",
    body: 'I am open to junior full-stack roles and freelance web work — remote, or in another city for the right team. Email is the fastest way to reach me.',
    emailLabel: 'Email',
    cvCta: 'Download CV (PDF · English)',
    socials: 'Elsewhere',
  },
  footer: {
    colophon: 'Set in Instrument Serif, Inter and JetBrains Mono. Built with Astro; no trackers.',
    rights: 'Bryan Gallardo',
  },
  meta: {
    home: {
      title: 'Bryan Gallardo — Software Developer',
      description:
        'Software developer in Mazatlán, México. Full-stack work with Next.js, NestJS and Python: client sites, APIs and games.',
    },
    writing: {
      title: 'Writing — Bryan Gallardo',
      description: 'Short technical notes about bugs fixed, data models designed and things shipped.',
    },
    uses: {
      title: 'Uses — Bryan Gallardo',
      description: 'The stack I work with: React, Next.js, NestJS, Python, FastAPI, PostgreSQL and more.',
    },
    notFound: {
      title: 'Page not found — Bryan Gallardo',
      description: 'This page does not exist. Head back to the portfolio.',
    },
  },
  a11y: {
    skip: 'Skip to content',
    external: 'opens in a new tab',
    github: 'GitHub profile',
    linkedin: 'LinkedIn profile',
    email: 'Send an email',
    cv: 'Download CV as PDF',
    rss: 'RSS feed',
    currentPage: 'Current page',
  },
  notFound: {
    title: 'Page not found',
    body: 'The link is broken or the page moved. The portfolio is one click away.',
    cta: 'Back to home',
  },
};

export type Dict = typeof en;
