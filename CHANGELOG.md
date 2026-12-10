# Changelog

## Unreleased: simpler proof band

Branch `fix/home-proof-band`.

- Home proof band (EN/FR): removed the second row (the sand divider, "SERVICES" and "OUR PLATFORMS" / "NOS PLATEFORMES" with their brand links). Only the four figures remain; bottom padding tightened (36px, 44px from 640px) so the band stays balanced.
- "6 platforms" (figure and label) links to /ecosystem (/fr/ecosystem), with a gold underline on hover and keyboard focus only.
- Removed what only that row used: `home.proof.groups` in both message files, the card slugs in `ecosystemAssets` and the per-card ids on /ecosystem (`#rfala-voice`, …).

## 2026-12-09: shorter home page, proof band, markets, WhatsApp

Branch `fix/home-remove-duplicates`; merged to `main` and deployed.

- Hero: "Dr. Abdellah Benaoussar" in "Led by…" links to /leadership (/fr/leadership).
- The stats strip is replaced by a proof band (ivory, right after the hero). First row, four figures, each with a 2px gold rule on its left: 25+ years, 2 doctorates, 3 markets, 6 platforms (2 × 2 on tablet, 1 column on phones). Second row, after a sand divider: "SERVICES" (RFALA Studio · RFALA Institute) and "OUR PLATFORMS" (RFALA Voice · Islamic School Review · WaterAgent · Maroclist). Each name links to its card on /ecosystem, which now carries an id per card (`#rfala-voice`, …), and gets a gold underline on hover and focus.
- Markets, USA first: the hero ends "In the USA, the Gulf and Morocco."; the vision band reads "…across the USA, the Gulf and Morocco." with "Active in the USA first, and growing across the Gulf and Morocco." (EN/FR).
- Footer on every page: "RFALA Studio, RFALA Institute, RFALA Voice and Islamic School Review are trade names of RFALA LLC, a Florida limited liability company." (EN/FR).
- WhatsApp on every page (EN/FR). Desktop header: a 40px round icon button with a thin gold outline and the green WhatsApp glyph (inline SVG), between the EN | FR switch and "Book a consultation"; light gold background on hover, gold focus ring, tooltip and accessible name "Chat with RFALA on WhatsApp" / "Discuter avec RFALA sur WhatsApp". It opens wa.me/19175822768 in a new tab with "Hello RFALA, I would like to discuss a project." / "Bonjour RFALA, je souhaite discuter d'un projet." prefilled. Mobile menu: full-width "Book a consultation" and "WhatsApp" buttons after the links. Code: `app/components/site/WhatsApp.tsx`, strings in `home.whatsapp`.
- The /contact page's WhatsApp link (and the WhatsApp link in the old-design footer) now uses the same prefilled message: "Hello RFALA, I would like to discuss a project." / "Bonjour RFALA, je souhaite discuter d'un projet." The home vision band's contact line reads "contact@rfala.com · (917) 582-2768 · WhatsApp", with WhatsApp opening the chat in a new tab.
- More USA-first market wording (EN/FR): Ilyass's bio ("…in the USA, the Gulf and Morocco"), the Services and Ecosystem meta descriptions (the French Services description gains "Aux États-Unis, dans le Golfe et au Maroc."), and the RFALA Studio card badge "USA · Gulf · Morocco" / "USA · Golfe · Maroc". RFALA Voice keeps "US and Morocco", where the product works today.
- CSS fix: the global `a { text-decoration: none }` moved into `@layer base`, so Tailwind's `underline` classes work again. Links that were meant to be underlined now are: the hero's leader link, the inline links on the advisory page, product pages and the product-interest form's privacy note, and the hover underlines in the contact band.

- Removed the Ecosystem section ("Six platforms. One standard of quality.", the six cards and "See the full ecosystem") and the Leadership section ("The people you meet are the people who build.", the four team cards and "Meet the leadership team") from the home page, EN and FR. Both repeated their own pages, /ecosystem and /leadership, which are unchanged.
- Home page order is now: hero, proof strip, "Advise. Build. Teach.", "Quality first", vision/contact.
- The hero's "Explore the ecosystem" button already opens /ecosystem (/fr/ecosystem), and old `/#ecosystem` and `/#leadership` links still go to those pages.
- Removed what only those sections used: the leaders' `short` texts, `home.more.ecosystem` and `home.more.leadership` in both message files, the `summary` field of ecosystem entries, and the ivory variant of `MoreLink`.

## 2026-12-09: separate pages, RFALA Voice, leadership cards

Branch `feature/pages-voice-leadership`, built on `feature/site-pages`; merged to `main` and deployed.

### Pages and navigation
- "Book a consultation" (header, buttons and the contact band on every page) now opens /contact (/fr/contact), and no longer scrolls to the band. It is highlighted while /contact is open.
- /contact is rebuilt in the new design (shared header and footer, Times New Roman, navy/ivory/gold). The copy is unchanged: email, phone, WhatsApp, the three areas we help with, and partnerships.
- Remaining in-page links on the home page (`#contact`, `#ecosystem`) now point to their pages. The home sections no longer carry the old anchor ids.
- Old one-page links (`/#services`, `/#ecosystem`, `/#method`, `/#leadership`, `/#contact` and the French `/fr#…`) redirect to the matching page in the same language.
- The mobile menu highlights the current page, and its button label is translated.
- The logo link is named by its visible text (WCAG 2.5.3).

### Ecosystem
- Added RFALA Voice (demo, https://voice.rfala.com/, opens in a new tab), with a purple (#6D5BD0) top border and link, in English and French.
- The platforms now show in a 3 × 2 grid on desktop: WaterAgent, RFALA Studio, ISR / RFALA Institute, RFALA Voice, Maroclist (2 columns on tablet, 1 on phones). The home teaser uses the same grid.
- "Five platforms" became "Six platforms" sitewide: heading, proof strip ("6 platforms"), strengths ring proof, ecosystem page title and description, in both languages.

### Leadership
- /leadership shows the four leaders as cards: 4 in a row on desktop, 2 on tablet, 1 on phones. Photos are cropped from the top.
- New bio for Dr. Houda Rabah on /leadership and her home-page card (EN/FR): doctorate in economics, 25+ years in customer relationships with major US companies, and her role at RFALA.
- Added Ilyass Ajdaini's photo (`public/assets/team/ilyass-ajdaini.webp`, converted from the original in `assets-src/team/`).
- Dr. Abdellah's bio (leadership page and home card), the RFALA Studio card and the home proof strip no longer say "data engineering" (EN/FR): "designing data and AI solutions for large enterprises as a solution architect", "25+ years of enterprise data and solution architecture" and "in enterprise data and solution architecture". The service description that lists "Data engineering" as an offering is unchanged.
- Dr. Abdellah's bio no longer names universities: "a Doctor of Science in Computer Science … adjunct faculty member at a US university since 2016" (EN/FR).
- Added `scripts/team-photo.mjs` to convert new team photos to the site's 800 × 1000 WebP format.
