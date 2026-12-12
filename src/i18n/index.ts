import type { Content } from './types';
import { en } from './en';
import { pl } from './pl';

export const LOCALES = ['en', 'pl'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
export const LANG_LABELS: Record<Locale, string> = { en: 'EN', pl: 'PL' };

// Shared (non-translated) constants
export const MAP_URL = 'https://maps.app.goo.gl/qyfxqKETwuJgwQT19';

// Google Maps embed for the HQ (Al. Jana Pawła II 11, Warsaw).
export const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2443.650995779963!2d20.998789517151742!3d52.23155826863743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecc8e89d7dfc3%3A0xe9520c0c657b6ef7!2sAl.%20Jana%20Paw%C5%82a%20II%2011%2C%2000-828%20Warszawa!5e0!3m2!1spl!2spl!4v1797095353090!5m2!1spl!2spl';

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
