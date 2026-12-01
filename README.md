# CROSS — crossbm.com

Static marketing site for CROSS, rebuilt from the legacy Symfony 3 app into a modern,
fully static stack. No backend, no database, no server runtime — it builds to plain
HTML/CSS/JS in `dist/` and is served by any static host.

## Stack

- **[Astro 5](https://astro.build)** — static site generator (zero JS shipped by default)
- **[Tailwind CSS v4](https://tailwindcss.com)** — styling (brand tokens in `src/styles/global.css`)
- **`astro:assets`** — automatic image optimization (WebP, responsive `srcset`)
- Self-hosted Montserrat fonts

## Develop

Requires Node 20.3+ or 22+ (Astro 5 engine requirement).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static site to dist/
npm run preview  # serve the built site locally
```

## Project layout

```
src/
├── data/          # all page content as typed TS (edit copy here)
├── layouts/       # BaseLayout (head, SEO, JSON-LD, header, footer)
├── components/    # layout/ (header, footer, page header) + home/ (sections)
├── pages/en/      # the 6 pages; URLs live under /en/
├── lib/images.ts  # image lookup helper
└── styles/        # global.css (Tailwind + fonts + brand tokens)
public/
├── fonts/         # Montserrat woff2/woff
└── favicon/       # favicon set
```

**To edit content** (copy, projects, clients, services, etc.), change the files in
`src/data/`. No HTML editing needed for text changes.

## Deploy

Recommended host: **Cloudflare Pages** (free, unlimited bandwidth). Netlify is an
equally good runner-up.

### Cloudflare Pages
1. Push this repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
3. Build command: `npm run build` · Output directory: `dist` · Node version: `20` (or newer).
4. Deploy. Then add the custom domain `crossbm.com` under the project's **Custom domains**
   tab — Cloudflare provisions SSL automatically. Point the domain's DNS/nameservers at
   Cloudflare if not already.

### Netlify
`netlify.toml` is already configured. Connect the repo in Netlify, then add the custom
domain under Domain settings. Build/publish settings are read from `netlify.toml`.

## Notes

- Bilingual: English (`/en/`) and Polish (`/pl/`); `/` redirects to `/en/`. All copy lives in
  `src/i18n/en.ts` and `src/i18n/pl.ts` (same shape, typed by `src/i18n/types.ts`); pages are
  generated for both locales via the `src/pages/[lang]/` dynamic route. A language switcher sits
  in the header. To add another language: add its code to `LOCALES`/config and a matching content file.
- There is **no contact form** — contact is by email (`hello@cross.pl`) and phone.
- The `/en/login` page is a visual front only; the client portal lives elsewhere.
