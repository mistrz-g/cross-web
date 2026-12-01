import type { Content } from './types';
import { en } from './en';
import { pl } from './pl';

export const LOCALES = ['en', 'pl'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
export const LANG_LABELS: Record<Locale, string> = { en: 'EN', pl: 'PL' };

// Shared (non-translated) constants
export const MAP_URL =
  'https://www.google.com/maps/place/Cross+Sp.+z+o.o./@52.2559286,20.9835467,17z';

export const SOCIAL = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/cross-custom-software/' },
];

const content: Record<Locale, Content> = { en, pl };

export function asLocale(lang: string | undefined): Locale {
  return LOCALES.includes(lang as Locale) ? (lang as Locale) : DEFAULT_LOCALE;
}

export function getContent(lang: string | undefined): Content {
  return content[asLocale(lang)];
}

export function routes(lang: string | undefined) {
  const b = `/${asLocale(lang)}`;
  return {
    home: `${b}/`,
    services: `${b}/services/`,
    about: `${b}/about-us/`,
    portfolio: `${b}/portfolio/`,
    login: `${b}/login/`,
    privacy: `${b}/privacy-policy/`,
  };
}

export function navHref(lang: string | undefined, key: string): string {
  const r = routes(lang);
  switch (key) {
    case 'services': return r.services;
    case 'portfolio': return r.portfolio;
    case 'about': return r.about;
    case 'login': return r.login;
    case 'clients': return `${r.home}#clients`;
    case 'contact': return `${r.home}#contact`;
    default: return r.home;
  }
}

// Swap the locale prefix in a pathname: /en/about-us/ -> /pl/about-us/
export function switchLocalePath(pathname: string, toLang: string): string {
  const rest = pathname.replace(/^\/(en|pl)(?=\/|$)/, '');
  return `/${asLocale(toLang)}${rest || '/'}`;
}
