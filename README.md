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

Hosted on **GitHub Pages** (repo `mistrz-g/cross-web`), served at **www.crossbm.com**.
DNS stays at nazwa.pl (apex `A` records → GitHub IPs, `www` CNAME → `mistrz-g.github.io`).
The sibling repo `mistrz-g/cross-pl-redirect` redirects `cross.pl` / `www.cross.pl` → www.crossbm.com.

### One-command deploy
```bash
./deploy.sh "commit message"
```
This builds the site, pushes source to `origin/master`, and publishes `dist/` to the
`gh-pages` branch (which GitHub Pages serves). Requires an authenticated `gh` CLI and
Node 22+ (the script uses the nvm v25 path). The CDN refreshes within ~1–2 minutes.

Custom domain is configured via `public/CNAME` (= `www.crossbm.com`) and `public/.nojekyll`
(so Astro's `_astro/` assets are served). SSL is automatic (Let's Encrypt).

## Notes

- Bilingual: English (`/en/`) and Polish (`/pl/`); `/` redirects to `/en/`. All copy lives in
  `src/i18n/en.ts` and `src/i18n/pl.ts` (same shape, typed by `src/i18n/types.ts`); pages are
  generated for both locales via the `src/pages/[lang]/` dynamic route. A language switcher sits
  in the header. To add another language: add its code to `LOCALES`/config and a matching content file.
- There is **no contact form** — contact is by email (`hello@cross.pl`) and phone.
- The `/en/login` page is a visual front only; the client portal lives elsewhere.
