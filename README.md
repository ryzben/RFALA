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
  (en)/             English pages (route group with <html lang="en">):
    page.tsx          Home: hero, proof strip, services and how-we-work teasers, contact band
    services/         Services, plus technology-product-advisory/
    ecosystem/        The six platforms
    how-we-work/      Method
    leadership/       The four leaders (/about redirects here)
    contact/          Contact ("Book a consultation" opens this page)
    products/, institute/, vision/, privacy/
  fr/               French versions of the pages above (<html lang="fr">)
  sitemap.ts        Generates /sitemap.xml with EN/FR alternates
  api/              product-interest form endpoint
  components/
    site/           New design: SiteShell (header + footer), SiteHeader, the page views
                    (ServicesView, EcosystemView, MethodView, LeadershipView), shared
                    sections, ui.ts (classes, menu pages, brand colours, leader photos),
                    LegacyHashRedirect
    HomePage.tsx, ContactPage.tsx   Home and contact, in the new design
    ContentPage, ProductPage, AdvisoryPage, PrivacyPage   Older pages, older design
    siteNav.ts      Nav items and external URLs
  lib/              pageMeta.ts (per-page metadata), productMeta.ts, form helpers
messages/
  en.json, fr.json  Translated copy for the two languages
public/             Static assets (logos in public/assets/logos/, team photos in public/assets/team/)
scripts/
  team-photo.mjs    Converts a team photo to the 800 × 1000 WebP the leadership cards use
```

## Pages and navigation

The header menu (Services, Ecosystem, How we work, Leadership) and "Book a consultation" each open their own page; nothing scrolls to an anchor any more. Every page of the new design uses `SiteShell`, so it shares the header and footer, highlights its own menu entry (`current`, with `aria-current="page"`; on /contact the "Book a consultation" button is highlighted), and has its own title, description, canonical and hreflang through `pageMeta()`.

The home page is a short overview: hero, proof band (four figures), a services teaser ("Advise. Build. Teach.") and a how-we-work teaser ("Quality first"), each linking to its page, then the vision/contact band. It has no ecosystem or leadership section, since those would repeat /ecosystem and /leadership; the hero's "See our services" button opens /services, each strength in the hero's ring opens its section there (`#consulting-advisory`, `#rfala-studio`, `#rfala-institute`), and "6 platforms" in the proof band opens /ecosystem. Links from before the split, such as `/#services` or `/fr#leadership`, still work: `LegacyHashRedirect` on the home page sends them to the matching page in the same language (the map is `legacyHashPaths` in `components/site/ui.ts`). A browser never sends the `#…` part to the server, so this cannot be a `next.config.ts` redirect.

## Ecosystem

Six platforms, shown in a 3 × 2 grid on desktop in this order: WaterAgent, RFALA Studio, Islamic School Review / RFALA Institute, RFALA Voice, Maroclist. The order lives in several index-aligned lists that must be changed together:

- `ecosystem.items`, `home.ecosystem.cards` and `nav.productsMenu.existing` in both message files
- `ecosystemAssets` in `components/ContentPage.tsx` (links, logos)
- `cardBrands` in `components/site/ui.ts` (top border and link colour of each card)
- `existingProductHrefs` in `components/siteNav.ts`

RFALA Voice (https://voice.rfala.com/, a demo) uses purple `#6D5BD0` for its border and link. It has no logo file, so /products shows its name in the logo box.

## Team photos

Leader photos are 800 × 1000 WebP (4:5) in `public/assets/team/`, listed in `leaderPhotos` in `components/site/ui.ts` in the same order as `leaders` in the messages. An entry set to `null` shows the person's initials until a photo exists. To add one:

```bash
node scripts/team-photo.mjs path/to/photo.jpg firstname-lastname
```

then set that person's `leaderPhotos` entry to `/assets/team/firstname-lastname.webp`. The script crops from the top so the face stays in frame. Keep the original in `assets-src/team/` (outside `public/`, so it is not deployed) in case the photo needs to be cropped again.

## Fonts

The new design uses Times New Roman, with Tinos (metrically compatible) as the fallback on devices without it, such as Android. The older pages use Inter. Both are self-hosted, so neither the build nor visitors' browsers contact Google Fonts:

- Files: `public/fonts/`, the same WOFF2 files next/font/google used to download. Inter is one variable file per subset (weights 400 to 900); Tinos has 400 and 700. Each font is split into Google's subsets (latin, latin-ext, cyrillic, greek, vietnamese, plus hebrew for Tinos), and the browser fetches a subset only when the page uses a character in its range.
- Rules: `app/fonts.css` (`@font-face` with `unicode-range`, the size-adjusted "Inter Fallback" and "Tinos Fallback" faces that limit layout shift, and the `--font-inter` / `--font-tinos` variables used in `globals.css`).
- Preload: only the Inter latin file, from `RootDocument` in `app/lib/rootDocument.tsx` (`INTER_PRELOAD`). Tinos is not preloaded.
- Caching: file names end in the first 8 hex digits of the file's SHA-256, and `next.config.ts` serves `/fonts/*.woff2` with a one-year immutable cache. If you replace a font file, give it a new name and update `app/fonts.css` (and `INTER_PRELOAD` for the Inter latin file).
- Licenses: both fonts are under the SIL Open Font License 1.1, kept next to the files in `public/fonts/LICENSE-Inter-OFL.txt` and `public/fonts/LICENSE-Tinos-OFL.txt`.

## Languages

The site is bilingual. English pages live at the root (`/services`, `/leadership`, …) and French pages under `/fr` (`/fr/services`, `/fr/leadership`, …), with copy sourced from `messages/en.json` and `messages/fr.json`. The EN / FR switch in the header keeps the visitor on the same page.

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
