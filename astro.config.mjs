// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Fully static brochure site. No server adapter: the whole thing builds to /dist
// and is served as static files (Cloudflare Pages / Netlify / any static host).
export default defineConfig({
  site: 'https://www.crossbm.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pl'],
    routing: { prefixDefaultLocale: true },
  },
  redirects: {
    '/': '/en/',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
