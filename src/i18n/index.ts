import { ar } from './ar';
import { ckb } from './ckb';
import { en, type Dictionary } from './en';
import flagIraq from '../assets/flags/iq.svg';
import flagKurdistan from '../assets/flags/kurdistan.svg';
import flagUsa from '../assets/flags/us.svg';

export type Lang = 'en' | 'ckb' | 'ar';

/** The language of the main address. The others live under /en/ and /ar/. */
export const defaultLang: Lang = 'ckb';

interface Language {
  label: string; // the language's own name, shown in the switcher
  dir: 'ltr' | 'rtl';
  locale: string; // for dates and digits
  hour12?: boolean; // 9 AM – 7 PM instead of 09:00 – 19:00
  flag: { src: string };
  dict: Dictionary;
}

export const languages: Record<Lang, Language> = {
  ckb: { label: 'کوردی', dir: 'rtl', locale: 'ckb-IQ-u-nu-arab', hour12: true, flag: flagKurdistan, dict: ckb },
  en: { label: 'English', dir: 'ltr', locale: 'en-GB', hour12: true, flag: flagUsa, dict: en },
  ar: { label: 'العربية', dir: 'rtl', locale: 'ar-IQ-u-nu-arab', hour12: true, flag: flagIraq, dict: ar },
};

export const langs = Object.keys(languages) as Lang[];

/** Prefix a path with the site's base path (needed on GitHub Pages). */
export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

/** Address of the page in a language, e.g. /en/ */
export function langHref(lang: Lang) {
  return withBase(lang === defaultLang ? '' : `${lang}/`);
}

/** Which language a page is in, read from its address. */
export function getLang(url: URL): Lang {
  const first = url.pathname.slice(withBase('').length).split('/')[0];
  return langs.find((l) => l === first) ?? defaultLang;
}

export function useTranslations(lang: Lang) {
  return languages[lang].dict;
}

/** Show the digits of a text the way the language writes them (19:00 → ١٩:٠٠). */
export function localDigits(text: string, lang: Lang) {
  return languages[lang].dir === 'rtl' ? text.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]) : text;
}

/** Show a time from site.ts the way the language says it (19:00 → ٧ی ئێوارە). */
export function formatTime(time: string, lang: Lang) {
  const { hour12, dict } = languages[lang];
  if (!hour12) return localDigits(time, lang);
  const [h, m] = time.split(':').map(Number);
  const clock = `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''}`;
  return localDigits(clock, lang) + (h < 12 ? dict.visit.am : dict.visit.pm);
}
