import { en, type Dict } from './en';
import { es } from './es';

export type Lang = 'en' | 'es';

export const languages: Lang[] = ['en', 'es'];

export const defaultLang: Lang = 'en';

const dictionaries: Record<Lang, Dict> = { en, es };

export function t(lang: Lang): Dict {
  return dictionaries[lang];
}

/** Prefix a site-absolute path with the locale segment. */
export function localePath(path: string, lang: Lang): string {
  if (lang === 'en') return path;
  return path === '/' ? '/es/' : `/es${path}`;
}

/** Link to a home anchor from any page. */
export function anchor(hash: string, lang: Lang): string {
  const home = lang === 'es' ? '/es/' : '/';
  return `${home}#${hash}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'es' : 'en';
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-MX' : 'en-US', {
    year: 'numeric',
    month: 'short',
  }).format(date);
}
