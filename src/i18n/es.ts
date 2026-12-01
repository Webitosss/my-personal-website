import type { Dict } from './en';

export const es: Dict = {
  site: {
    name: 'Bryan Gallardo',
    title: 'Bryan Gallardo — Desarrollador de software',
    description:
      'Desarrollador de software en Mazatlán, México. Construyo productos web completos con Next.js, NestJS y Python: desde un sitio de reservas en producción hasta un juego de pelea en Roblox.',
    role: 'Desarrollador de software',
    location: 'Mazatlán, México',
    email: 'bryanprob@gmail.com',
    cvPath: '/cv/Bryan_Gallardo_CV_ES.pdf',
    github: 'https://github.com/Webitosss',
    linkedin: 'https://www.linkedin.com/in/gallardo-valadez-bryan-orlando/',
  },
  nav: {
    work: 'Trabajo',
    writing: 'Notas',
    uses: 'Herramientas',
    contact: 'Contacto',
    menu: 'Menú',
    home: 'Inicio',
    language: 'Cambiar idioma',
    primary: 'Principal',
    mobile: 'Móvil',
    footer: 'Pie de página',
    english: 'English',
    spanish: 'Español',
  },
  hero: {
    eyebrow: 'Desarrollador de software · Mazatlán, MX',
    pitch:
      'Construyo productos web completos: Next.js y React en el front, NestJS y Python en el back. Tres de ellos ya están en línea.',
    availability: 'Abierto a puestos junior full-stack · Remoto · Dispuesto a mudarme',
    ctaWork: 'Ver trabajo seleccionado',
    ctaCv: 'Descargar CV',
    ctaCvNote: 'PDF · Español',
    meta: [
      { label: 'Base', value: 'Mazatlán, Sinaloa' },
      { label: 'Enfoque', value: 'Next.js · NestJS · Python' },
      { label: 'Idiomas', value: 'Español (nativo) · Inglés (B1)' },
    ],
  },
  work: {
    eyebrow: '01 — Trabajo seleccionado',
    title: 'Trabajo seleccionado',
    intro: 'Cuatro proyectos donde puedo mostrar el trabajo, no solo describirlo.',
    alsoBuilt: 'También construí',
    visit: 'Visitar sitio',
    play: 'Jugar',
    repo: 'Ver código',
    noDemo: 'Sin demo pública',
  },
  about: {
    eyebrow: '02 — Sobre mí',
    title: 'Un desarrollador para las partes poco glamorosas',
    body: [
      'Soy desarrollador de software y soy de Mazatlán. Terminé la Licenciatura en Informática en la Universidad Autónoma de Sinaloa en 2026, y desde entonces escribo código en producción: dos aplicaciones Next.js en Solemti y un sitio de reservas para un spa real.',
      'Me gustan las partes del oficio que son fáciles de saltarse: los modelos de datos, los estados de error, el bug que solo aparece dos veces al día. Mi mejor trabajo es full-stack: un front tipado, una API limpia y un esquema que abarata la siguiente funcionalidad.',
      'Busco un puesto junior full-stack donde la revisión de código se tome en serio. Vivo en Mazatlán y estoy dispuesto a mudarme de ciudad; el remoto también funciona.',
    ],
    skillsTitle: 'Stack de trabajo',
    skillGroups: [
      { label: 'Frontend', items: 'React · Next.js · TypeScript · JavaScript' },
      { label: 'Backend', items: 'NestJS · Node.js · Python · FastAPI · PHP' },
      { label: 'Datos', items: 'PostgreSQL · MongoDB · TypeORM' },
      { label: 'Herramientas', items: 'Git · GitHub · Vercel · Cloudflare · IBM ACE · OpenCode' },
    ],
  },
  experience: {
    eyebrow: '03 — Experiencia',
    title: 'Experiencia y formación',
    kinds: {
      work: 'Trabajo',
      education: 'Formación',
      language: 'Idioma',
    },
  },
  writing: {
    eyebrow: '04 — Notas',
    title: 'Notas desde el trabajo',
    intro: 'Textos cortos sobre errores que corregí y sistemas que tuve que diseñar. Sin tutoriales.',
    all: 'Todas las notas',
    read: 'Leer nota',
    empty: 'Todavía no hay notas en este idioma.',
    back: 'Volver a las notas',
    translation: 'Leer en inglés',
  },
  uses: {
    eyebrow: '05 — Herramientas',
    title: 'Con qué trabajo',
    intro:
      'El stack que uso de verdad, sin pared de logos. Este sitio es Astro, Tailwind CSS y tres tipografías autoalojadas.',
  },
  contact: {
    eyebrow: '06 — Contacto',
    title: 'Construyamos algo.',
    body: 'Estoy abierto a puestos junior full-stack y trabajo freelance, en remoto o en otra ciudad si el equipo lo vale. El correo es la vía más rápida para encontrarme.',
    emailLabel: 'Correo',
    cvCta: 'Descargar CV (PDF · Español)',
    socials: 'En otros lados',
  },
  footer: {
    colophon: 'Compuesto en Instrument Serif, Inter y JetBrains Mono. Hecho con Astro; sin rastreadores.',
    rights: 'Bryan Gallardo',
  },
  meta: {
    home: {
      title: 'Bryan Gallardo — Desarrollador de software',
      description:
        'Desarrollador de software en Mazatlán, México. Trabajo full-stack con Next.js, NestJS y Python: sitios de cliente, APIs y juegos.',
    },
    writing: {
      title: 'Notas — Bryan Gallardo',
      description: 'Notas técnicas cortas sobre errores corregidos, modelos de datos y cosas que puse en producción.',
    },
    uses: {
      title: 'Herramientas — Bryan Gallardo',
      description: 'El stack con el que trabajo: React, Next.js, NestJS, Python, FastAPI, PostgreSQL y más.',
    },
    notFound: {
      title: 'Página no encontrada — Bryan Gallardo',
      description: 'Esta página no existe. Vuelve al portafolio.',
    },
  },
  a11y: {
    skip: 'Saltar al contenido',
    external: 'se abre en una pestaña nueva',
    github: 'Perfil de GitHub',
    linkedin: 'Perfil de LinkedIn',
    email: 'Enviar un correo',
    cv: 'Descargar CV en PDF',
    rss: 'Feed RSS',
    currentPage: 'Página actual',
  },
  notFound: {
    title: 'Página no encontrada',
    body: 'El enlace está roto o la página se movió. El portafolio está a un clic.',
    cta: 'Volver al inicio',
  },
};
