import type { ImageMetadata } from 'astro';
import mspaImage from '@/assets/projects/mspa.webp';
import mayoImage from '@/assets/projects/mayo-yoreme.webp';
import hunterImage from '@/assets/projects/hunter-x-hijinks.webp';

export type Localized = { en: string; es: string };

export type ProjectLink = {
  kind: 'live' | 'play' | 'repo';
  href: string;
};

export type Project = {
  id: string;
  order: number;
  year: string;
  title: string;
  kicker: Localized;
  summary: Localized;
  detail: Localized;
  stack: string[];
  role?: Localized;
  links: ProjectLink[];
  image?: ImageMetadata;
  imageAlt?: Localized;
};

export const projects: Project[] = [
  {
    id: 'mspa',
    order: 1,
    year: '2026',
    title: 'MSpa',
    kicker: { en: 'Client site · Solo build', es: 'Sitio de cliente · Hecho solo' },
    summary: {
      en: 'A spa in central Mazatlán needed a site as calm as the place, and a booking flow that did not need a server. I built the whole thing and it is live.',
      es: 'Un spa en el centro de Mazatlán necesitaba un sitio tan sereno como el lugar y un flujo de reservas sin servidor propio. Lo construí completo y está en producción.',
    },
    detail: {
      en: 'Three-step booking builder that composes a WhatsApp message with services, date and total — no database, no backend to maintain.',
      es: 'Constructor de reservas en tres pasos que arma un mensaje de WhatsApp con servicios, fecha y total: sin base de datos ni backend que mantener.',
    },
    stack: ['Next.js', 'TypeScript', 'Vercel'],
    links: [{ kind: 'live', href: 'https://mspa.com.mx' }],
    image: mspaImage,
    imageAlt: {
      en: 'MSpa homepage: a marble statue beside a booking call to action.',
      es: 'Página de inicio de MSpa: una estatua de mármol junto a un botón de reservas.',
    },
  },
  {
    id: 'hunter-x-hijinks',
    order: 2,
    year: '2026',
    title: 'Hunter x Hijinks',
    kicker: { en: 'Roblox game · Solo project', es: 'Juego de Roblox · Proyecto propio' },
    summary: {
      en: 'A battlegrounds fighting game I designed and programmed alone in Roblox Studio. One codebase, playable on phone, tablet and desktop.',
      es: 'Un juego de combate tipo battlegrounds que diseñé y programé solo en Roblox Studio. Un solo código, jugable en teléfono, tablet y computadora.',
    },
    detail: {
      en: 'Combat loop, input handling and a four-slot ability bar with cooldowns, written in Lua.',
      es: 'Ciclo de combate, control de entradas y una barra de cuatro habilidades con enfriamientos, escrito en Lua.',
    },
    stack: ['Lua', 'Roblox Studio'],
    links: [{ kind: 'play', href: 'https://www.roblox.com/games/130984211910379/Hunter-x-Hijinks' }],
    image: hunterImage,
    imageAlt: {
      en: 'Hunter x Hijinks gameplay: a character casting a dark ability on a green field.',
      es: 'Jugabilidad de Hunter x Hijinks: un personaje lanzando una habilidad oscura sobre un campo verde.',
    },
  },
  {
    id: 'mayo-yoreme',
    order: 3,
    year: '2025',
    title: 'Mayo–Yoreme translator',
    kicker: { en: 'Institutional tool · Team of five', es: 'Herramienta institucional · Equipo de cinco' },
    summary: {
      en: 'A translator between Mayo–Yoreme and Spanish for the Universidad Autónoma de Sinaloa, used in classrooms and by the community. I designed the database and built the PHP backend.',
      es: 'Un traductor entre mayo-yoreme y español para la Universidad Autónoma de Sinaloa, usado en el aula y por la comunidad. Diseñé la base de datos y construí el backend en PHP.',
    },
    detail: {
      en: 'More than 183,000 visits. The corpus also ships an alphabet, a dictionary and classroom material.',
      es: 'Más de 183,000 visitas. El corpus también incluye alfabeto, diccionario y material para el aula.',
    },
    stack: ['PHP', 'SQL'],
    role: { en: 'Backend + database', es: 'Backend + base de datos' },
    links: [{ kind: 'live', href: 'https://mayo-yoreme.uas.edu.mx/' }],
    image: mayoImage,
    imageAlt: {
      en: 'Mayo–Yoreme translator landing page with the UAS and Facultad de Informática logos.',
      es: 'Página del traductor mayo-yoreme con los logos de la UAS y la Facultad de Informática.',
    },
  },
  {
    id: 'attendance',
    order: 4,
    year: '2025',
    title: 'Emotion-aware attendance',
    kicker: { en: 'Degree project · React + Python', es: 'Proyecto de titulación · React + Python' },
    summary: {
      en: 'An attendance system that verifies a student is present and reads the room: facial recognition for presence, emotion analysis for the session.',
      es: 'Un sistema de asistencia que verifica la presencia y lee el aula: reconocimiento facial para la asistencia y análisis de emociones para la sesión.',
    },
    detail: {
      en: 'FastAPI runs the inference, vector embeddings live in PostgreSQL, and a React interface gives teachers the daily view.',
      es: 'FastAPI ejecuta la inferencia, los embeddings viven en PostgreSQL y una interfaz en React le da al docente la vista del día.',
    },
    stack: ['React', 'FastAPI', 'PostgreSQL'],
    role: { en: 'Full-stack', es: 'Full-stack' },
    links: [],
  },
];

export const alsoBuilt = [
  {
    name: { en: 'Users API', es: 'API de usuarios' },
    detail: { en: 'NestJS · JWT + RBAC', es: 'NestJS · JWT + RBAC' },
    href: 'https://github.com/Webitosss/user-management',
  },
  {
    name: { en: 'Multilingual corpus', es: 'Corpus multilingüe' },
    detail: { en: 'PHP · Mayo–Yoreme', es: 'PHP · Mayo-Yoreme' },
    href: 'https://github.com/Webitosss/SS-DesarolloCorpusMultilingue',
  },
  {
    name: { en: 'NestJS Pokédex', es: 'Pokédex en NestJS' },
    detail: { en: 'NestJS · REST', es: 'NestJS · REST' },
    href: 'https://github.com/Webitosss/nest-pokedex',
  },
  {
    name: { en: 'Admin todos', es: 'Admin de tareas' },
    detail: { en: 'TypeScript · CRUD', es: 'TypeScript · CRUD' },
    href: 'https://github.com/Webitosss/admin-todos',
  },
];
