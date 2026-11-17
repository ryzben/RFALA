# RFALA Website

Marketing site for **RFALA — AI Innovation Partner**, built with Next.js and deployed on Vercel.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) with React 19 and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/) for styling
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Lucide](https://lucide.dev/) for icons

## Getting started

```bash
npm ci
npm run dev
```

The site runs at http://localhost:3000. A helper script, `start-dev-3001.cmd`, starts the dev server on port 3001 instead.

`npm ci` works on Windows, macOS and Linux without `--force`. `@next/swc-linux-x64-gnu` is listed under `optionalDependencies`, so Vercel's Linux builders install it and other platforms skip it. Keep it there rather than in `dependencies`.

Keep the working copy outside OneDrive (for example `C:\dev\RFALA`). OneDrive's "files on demand" leaves `.git` objects cloud-only, which breaks `git fetch`, `git stash` and the build.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |

## Project structure

```
app/
  page.tsx          Home page (English); renders components/HomePage.tsx
  layout.tsx        Root layout and site-wide metadata (no canonical; see SEO below)
  sitemap.ts        Generates /sitemap.xml with EN/FR alternates
  about/            About page (team, leadership)
  services/         Services, plus technology-product-advisory/
  products/         Products overview, plus wateragent/
  ecosystem/        Ecosystem page
  institute/        Institute page
  vision/           Vision page
  contact/          Contact page
  privacy/          Privacy policy
  fr/               French versions of the pages above
  api/              product-interest form endpoint
  components/       Shared components (HomePage, ContentPage, ContactPage, PrivacyPage,
                    ProductPage, AdvisoryPage, ExternalLinks, MobileMenu, NavDropdown,
                    LanguageSwitcher) and siteNav.ts (nav items and external URLs)
  lib/              pageMeta.ts (per-page metadata), productMeta.ts, form helpers
messages/
  en.json, fr.json  Translated copy for the two languages
public/             Static assets (logos in public/assets/logos/)
```

## Languages

The site is bilingual. English pages live at the root (`/about`, `/services`, …) and French pages under `/fr` (`/fr/about`, `/fr/services`, …), with copy sourced from `messages/en.json` and `messages/fr.json`. `LanguageSwitcher` toggles between the two.

Every page exists in both languages. When you add a page, add both versions and their copy to both message files.

## SEO: canonical, hreflang and sitemap

Each page sets its own metadata with `pageMeta(path, locale, { title, description })` from `app/lib/pageMeta.ts`. It produces:

- a canonical URL for that exact page (`https://www.rfala.com/ecosystem`, `https://www.rfala.com/fr/ecosystem`; the home page has no trailing slash)
- `hreflang` alternates for `en`, `fr` and `x-default` (English)
- matching Open Graph and Twitter tags

Don't put `alternates` or an Open Graph `url` in `app/layout.tsx`: the layout's metadata is inherited by every page, so all pages would point at the home page.

`sitePaths` in `pageMeta.ts` lists every page. `app/sitemap.ts` builds `/sitemap.xml` from it, with an EN and an FR entry per path. To add a page, add its path to `sitePaths` and call `pageMeta()` in both language versions.

## External links

Off-site URLs are defined once in `app/components/siteNav.ts` and open in a new tab:

- **RFALA Studio**: https://studio.rfala.com (main nav, mobile menu and the home-page Studio section)
- **WaterAgent**: https://www.wateragent.net
- **LinkedIn**: https://www.linkedin.com/company/rfala (footer)
- **YouTube**: https://www.youtube.com/@rfalainstitute (footer)

The footer social icons and the Studio link come from `app/components/ExternalLinks.tsx`, and their accessible labels from the `footer` and `nav` keys in the message files.

## Inquiry forms

Two forms post to `/api/product-interest`: the WaterAgent area or site inquiry (`water`) and the Technology & Product Advisory discovery session (`advisory`). The route validates the input, drops honeypot submissions, and forwards the result as JSON to the URL in the `PRODUCT_FORM_WEBHOOK_URL` environment variable:

```json
{ "form": "advisory", "locale": "en", "submittedAt": "2026-09-28T12:00:00.000Z", "values": { "name": "…", "email": "…", "company": "…", "stage": "inDevelopment", "project": "…", "consent": true } }
```

The destination must accept a JSON POST and answer with a 2xx status within 10 seconds.

- In development without that variable, submissions are printed to the server console.
- In production without it, the form shows an error so no request is silently lost. Set it in Vercel before relying on the forms.

## Deployment

Deployed on [Vercel](https://vercel.com/) using the Next.js framework preset (see `vercel.json`). Pushing to `main` triggers a production deployment.

## Content notes

- The canonical contact email is **contact@rfala.com**.
