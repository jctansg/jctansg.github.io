# JC Tan SG

A static personal site for JC Tan. It showcases a large collection of ai-powered apps, utilities and games and a multi-language theme built with Astro.

**Live site:** https://jctansg.github.io/

## What this site is

- **Home** — an illustrated hero and a filterable portfolio of personal projects.
- **Badges** — certificates plus badges whose images are simply dropped into a folder.
- **Contact** — a client-validated dialog that posts directly to the existing contact endpoint.
- **Multilingual chrome** — English plus 11 translated locales for the home and badges pages.
- **Static SEO** — canonical URLs, hreflang alternates, Open Graph metadata, JSON-LD, `robots.txt`, and sitemaps generated at build time.

There are no blog pages, course pages, newsletter pages, sign-ups, or server API routes.

## Stack

- Astro 7 with `output: 'static'`
- Tailwind CSS 4 via Vite
- Vanilla JavaScript for client behaviour
- No React, no Cloudflare, no Node adapter, no backend services

## Requirements

- Node.js `>=22.23.4`
- npm

## Commands

Run these from the project root:

```sh
npm install
npm run dev       # local dev server at localhost:4321
npm run build     # production build into dist/
npm run preview   # preview dist/ locally
npm run astro ... # run Astro CLI commands
```

The deployable site is the `dist/` directory. It can be hosted on any static host; the canonical origin is GitHub Pages (`https://jctansg.github.io`).

## Project structure

```text
src/
├── components/       Reusable Astro UI pieces
├── data/             Portfolio, certificate, and SEO copy
├── layouts/          Base HTML document and head metadata
├── lib/              i18n, locale helpers, SEO, sitemap, badge discovery
├── pageComponents/   Page bodies: home, badges, 404
├── pages/            Routes and generated text endpoints
├── scripts/          Vanilla client entrypoints
├── shared/           Form validation shared with the contact form
└── styles/           Global CSS and Tailwind utilities

public/
├── badges/           Badge images (auto-discovered)
├── images/           Hero artwork, portrait, and social image
├── projects/         Per-project SVG icons
└── favicon.svg, og-image.png
```

## Updating content

### Site identity and canonical URL

Edit `SITE` in `src/content.js`. If the site moves off `https://jctansg.github.io`, change `SITE.url` so canonical links, hreflang, Open Graph URLs, JSON-LD, and the sitemap follow it.

### Portfolio projects

Project records live in `RAW_PROJECTS` in `src/data/portfolio.js`. Each entry has an `id`, `key`, `href`, `icon`, and `category`. The icon should be an SVG in `public/projects/`.

Card title, description, and tag copy live in `PORTFOLIO_TEXT` in the same file, translated for every supported language. Category titles and interface labels live in `src/lib/i18n.js`.

### Certificates

Edit `CERTIFICATES` in `src/data/certificates.js`. Certificates are English-only by design and appear unchanged on every locale. Each entry has an `id`, `title`, `issuer`, and `date`.

### Badges

Put badge images in `public/badges/`. Supported formats are PNG, JPG, JPEG, WebP, SVG, AVIF, and GIF.

- Files are sorted by filename, so prefix them (`01-first-ship.png`, `02-night-owl.svg`, …) to control order.
- The filename becomes the visible label: `01-first-ship.png` becomes `01 First Ship`.
- The navbar badge count and the badges-page filter count update automatically.
- Rebuild after adding or removing images; badge discovery happens at build time.

### Translations

- `src/lib/locales.js` defines the supported languages and URL prefixes.
- `src/lib/i18n.js` holds interface chrome and category titles.
- `src/data/portfolio.js` holds translated project card copy.
- Only `/` and `/badges` have localized URLs; other paths are English-only.

### Contact form

`src/components/ContactDialog.astro` validates name, email, and message in the browser, then POSTs them to the existing upstream endpoint with `fetch` so the visitor stays on the page and sees an inline success or error message. There is no `/api/contact` proxy, so the upstream endpoint must accept cross-origin requests from the deploying origin. The current endpoint expects the GitHub Pages origin.

## Deployment

1. Run `npm run build`.
2. Upload the contents of `dist/` to the static host.
3. Confirm `SITE.url` in `src/content.js` matches the final public URL.

No environment variables, build bindings, or server processes are required.
