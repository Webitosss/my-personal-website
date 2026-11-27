import type { Localized } from './projects';

export type TimelineEntry = {
  id: string;
  kind: 'work' | 'education' | 'language';
  period: string;
  title: Localized;
  org: string;
  place?: string;
  points: { en: string[]; es: string[] };
  order: number;
};

export const timeline: TimelineEntry[] = [
  {
    id: 'solemti',
    kind: 'work',
    period: 'Feb — Jun 2026',
    title: { en: 'Web Development Intern', es: 'Practicante de desarrollo web' },
    org: 'SolemtI',
    place: 'Mazatlán',
    points: {
      en: [
        'Fixed popup control logic in Next.js, removing repeated prompts and cutting 1–2 seconds off login.',
        'Maintained two production Next.js applications, tracking down and fixing live bugs.',
        'Trained in IBM App Connect Enterprise (ACE) for enterprise integration.',
      ],
      es: [
        'Corregí la lógica de control de popups en Next.js: eliminé repeticiones y recorté 1–2 segundos al inicio de sesión.',
        'Mantuve dos aplicaciones Next.js en producción, rastreando y corrigiendo errores en vivo.',
        'Me formé en IBM App Connect Enterprise (ACE) para integración empresarial.',
      ],
    },
    order: 1,
  },
  {
    id: 'uas-degree',
    kind: 'education',
    period: '2022 — 2026',
    title: { en: 'B.S. in Computer Science', es: 'Licenciatura en Informática' },
    org: 'Universidad Autónoma de Sinaloa',
    place: 'Mazatlán',
    points: {
      en: [
        'Degree certification in progress.',
        'Built a NestJS users API with JWT refresh tokens, RBAC and rate limiting.',
        'Designed the database and PHP backend of the Mayo–Yoreme translator.',
      ],
      es: [
        'Trámite de titulación en curso.',
        'Construí una API de usuarios en NestJS con refresh tokens JWT, RBAC y rate limiting.',
        'Diseñé la base de datos y el backend en PHP del traductor mayo-yoreme.',
      ],
    },
    order: 2,
  },
  {
    id: 'english',
    kind: 'language',
    period: '2023 — 2025',
    title: { en: 'English — level 7 of 9 (≈B1)', es: 'Inglés — nivel 7 de 9 (≈B1)' },
    org: 'Centro de Idiomas UAS',
    place: 'Mazatlán',
    points: {
      en: ['Two years of formal English study; no official certification yet.'],
      es: ['Dos años de estudio formal de inglés; aún sin certificación oficial.'],
    },
    order: 3,
  },
];
