import { en } from './en';

// When Kurdish and Arabic are added:
//   import { ckb } from './ckb';  import { ar } from './ar';
//   and add them below. Both are written right-to-left.
export const languages = {
  en: { label: 'English', dir: 'ltr', dict: en },
} as const;

export type Lang = keyof typeof languages;

export function useTranslations(lang: Lang = 'en') {
  return languages[lang].dict;
}

export function getDir(lang: Lang = 'en') {
  return languages[lang].dir;
}

/** Prefix a path in /public with the site's base path (needed on GitHub Pages). */
export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
