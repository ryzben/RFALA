# Changelog

## Unreleased: shorter home page

Branch `fix/home-remove-duplicates`.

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
