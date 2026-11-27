import type { Localized } from './projects';

export type UsesGroup = {
  id: string;
  label: Localized;
  items: string[];
};

export const usesGroups: UsesGroup[] = [
  {
    id: 'frontend',
    label: { en: 'Frontend', es: 'Frontend' },
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'backend',
    label: { en: 'Backend', es: 'Backend' },
    items: ['NestJS', 'Node.js', 'Python', 'FastAPI', 'PHP'],
  },
  {
    id: 'data',
    label: { en: 'Data', es: 'Datos' },
    items: ['PostgreSQL', 'MongoDB', 'TypeORM'],
  },
  {
    id: 'game',
    label: { en: 'Game', es: 'Juegos' },
    items: ['Lua', 'Roblox Studio'],
  },
  {
    id: 'integration',
    label: { en: 'Integration', es: 'Integración' },
    items: ['IBM ACE'],
  },
  {
    id: 'tooling',
    label: { en: 'Tooling', es: 'Herramientas' },
    items: ['Git', 'GitHub', 'Vercel', 'Cloudflare', 'OpenCode'],
  },
];
