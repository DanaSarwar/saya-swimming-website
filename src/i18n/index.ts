import { ar } from './ar';
import { ckb } from './ckb';
import { en, type Dictionary } from './en';
import flagIraq from '../assets/flags/iq.svg';
import flagKurdistan from '../assets/flags/kurdistan.svg';
import flagUsa from '../assets/flags/us.svg';

export type Lang = 'en' | 'ckb' | 'ar';

/** The language of the main address. The others live under /en/, /ckb/ or /ar/.
 *  To open the site in Kurdish first, change this one word to 'ckb'. */
export const defaultLang: Lang = 'en';

interface Language {
  label: string; // the language's own name, shown in the switcher
  dir: 'ltr' | 'rtl';
  locale: string; // for dates and digits
  flag: { src: string };
  dict: Dictionary;
}

export const languages: Record<Lang, Language> = {
  en: { label: 'English', dir: 'ltr', locale: 'en-GB', flag: flagUsa, dict: en },
  ckb: { label: 'کوردی', dir: 'rtl', locale: 'ckb-IQ-u-nu-arab', flag: flagKurdistan, dict: ckb },
  ar: { label: 'العربية', dir: 'rtl', locale: 'ar-IQ-u-nu-arab', flag: flagIraq, dict: ar },
};

export const langs = Object.keys(languages) as Lang[];

/** Prefix a path with the site's base path (needed on GitHub Pages). */
export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

/** Address of the page in a language, e.g. /ckb/ */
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
