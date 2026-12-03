# RFALA home page redesign: build brief for Claude Code

Repo: `C:\dev\RFALA` (Next.js, EN + FR via messages/en.json and messages/fr.json).
Reference mock-up: `docs/design/rfala-home-mockup.dc.html`. It is the approved design: match its layout, colours, type, copy and behaviour. It is a design-tool file, not production code: rebuild it properly in the site's own components. Do not copy its runtime.

## Rules
- Work on a new branch `feature/home-redesign` off `main`.
- Nothing committed, pushed, merged or deployed without my explicit OK.
- Run it locally and give me preview URLs for `/` and `/fr` (desktop and 375 px mobile).
- Keep one source of truth for copy in messages/en.json and messages/fr.json. Add the French to the `_needsNativeReview` list.
- Production quality: typed, accessible, documented, no console errors.

## 1. Global look (home page first; other pages later, ask me)
| Token | Value | Use |
| --- | --- | --- |
| Ink | #0B1220 | page background, dark sections |
| Panel | #121A2A, border #243047 | cards, header bar, preview card |
| Ivory | #F7F5F0 | main text on dark, light sections background |
| Muted | #C7CCD6 / #8A93A3 | body text / small text on dark |
| Gold (champagne) | #C9A45C, hover #E2C285 | accent: logo R, menu links, active strength, main buttons, second line of headline |
| Light-section text | #0B1220 / #4A5263 | on ivory sections |

- **Font: Times New Roman for ALL text** (`'Times New Roman', Times, serif`), headings and body. No web fonts.
- Gold is the only accent colour for RFALA itself. Brand colours (WaterAgent teal, Studio navy + red, etc.) appear only on their own ecosystem cards.

## 2. Header (sticky)
- Sticky top bar, background rgba(11,18,32,0.82) with backdrop blur 14px, bottom border #1A2232.
- Left, logo: an SVG orbit mark (gold core dot r5, gold ring r16.5 at 50% opacity, inner ring r9 at 25%, a small ivory dot orbiting the ring every 14 s) + wordmark "RFALA" (25px, weight 600, letter-spacing 0.05em) with the **R in gold** and the rest ivory; under it "Consulting, data and AI" (11.5px, muted).
- Centre: menu inside one rounded pill bar (border #243047, background rgba(18,26,42,0.7)): Services, Ecosystem, How we work, Leadership. Links are **gold** #C9A45C; hover = lighter gold + faint gold background pill.
- Right: EN / FR segmented switch (active = ivory pill with ink text) and a gold pill button "Book a consultation".
- Mobile: wraps; acceptable to collapse the menu into the existing mobile menu.

## 3. Hero
Left column (about 45%):
- Small line, **white**, letter-spaced: "RFALA · CONSULTING · DATA · AI · SINCE 2006"
- H1 (about 64px desktop, 40px mobile, line-height 1.05): "Big-firm consulting." in ivory + "Built for small businesses." in gold.
- Subhead (19px, muted): "Strategy, data and technology with the rigor of a top consulting firm, at a price growing businesses can afford. In the USA and Morocco."
- Buttons: "Book a consultation" (gold, primary) and "Explore the ecosystem" (outline).
- Proof line under a thin rule: "Led by Dr. Abdellah Benaoussar · Doctor of Science in Computer Science".

Right column: **the strengths ring** (max 560 px square, responsive).
- Centre core circle (116 px): "RFALA" with gold R, small "CORE" under it, gold border and soft gold glow.
- Six strengths evenly spaced on a dashed orbit (order clockwise from top), each a 68 px circle with a thin line icon, name and a small tag:
  1. Business Consulting · BIG-FIRM THINKING (briefcase icon)
  2. AI & Machine Learning · DOCTORATE-LED (network icon)
  3. Tech & Product Advisory · INDEPENDENT (target icon)
  4. Product Build · FULL-STACK (code icon)
  5. Growth & Marketing · ADS · SEO (trend icon)
  6. Learning · AI TRAINING (graduation-cap icon)
- **All six circles are the same size.** No strength is permanently highlighted.
- Lines from the core to each circle; small gold dots travel outward along them (staggered, 3 s loop). The dashed outer orbit rotates very slowly (90 s per turn).
- **Active highlight cycles every 2 seconds** through the six in order. The active one turns gold: circle border, glow, icon, name and tag. The previous one goes back to white/ivory. Transition about 350 ms.
- Hover or keyboard focus on a strength makes it active and pauses the cycle **only while hovered/focused**; it resumes on mouse leave / blur. (Bug to avoid: the cycle must never stay paused after the pointer leaves.) Clear the interval on unmount and never start two timers.
- Preview card under the ring (max 480 px, panel style, gold left bar) shows the active strength: name, tag, one line, and a gold "Proof:" line:
  - Business Consulting: "Strategy consulting with the rigor of a top firm, priced for small and growing businesses." Proof: "a team with doctorates, 25+ years in data and industry experience with banks and insurers."
  - AI & Machine Learning: "Models that turn raw data into decisions, led by a doctorate in computer science." Proof: "sentiment analysis and evidence engines in our own platforms."
  - Tech & Product Advisory: "Independent oversight of your developers, from idea to launch." Proof: "clear requirements, priorities and quality control on every project."
  - Product Build: "Websites, web apps and platforms, designed, built and run in-house." Proof: "5 platforms built and operated by RFALA."
  - Growth & Marketing: "Google Ads, SEO and analytics, with tracking you can read." Proof: "success measures defined before launch, not after."
  - Learning: "AI learning pathways and bootcamps for students and teams." Proof: "RFALA Institute and 10 years of university teaching."
- Use `aria-live="polite"` on the preview card. `prefers-reduced-motion`: stop the orbit, pulses and auto-cycle (hover/focus still works).
- Build the ring in SVG + CSS (or Framer Motion if already in the project). No WebGL, no video. The headline must render as text before any animation.

## 4. Sections below the hero (in this order)
1. **Proof strip** (ivory background): 25+ years / in data engineering and architecture · 5 platforms / designed, built and run in-house · USA & Morocco / two markets, one team · EN · FR · AR / we work in three languages.
2. **Ecosystem** (ivory): heading "Five platforms. One standard of quality." + line "Every RFALA brand solves a real problem, and every one is proof of how we build for clients." Five cards in one row on desktop, each with a 4 px top border in its brand colour: WaterAgent (Morocco pilot), Maroclist (Live), Islamic School Review (Launching), RFALA Institute (Learning), RFALA Studio (Client work, dark navy card with red accent). Reuse the existing approved card copy and links from `ecosystem.items`.
3. **For clients** (ink): heading "Advise. Build. Teach." + "The rigor we use on our own platforms, applied to your business." Three columns: Consulting & Advisory, RFALA Studio, RFALA Institute (copy in the mock-up).
4. **How we work** (panel): "Quality first, measured from day one." Four steps: Discover, Strategize, Build, Measure.
5. **Leadership**: "The people you meet are the people who build." Dr. Abdellah Benaoussar (Founder & CEO), Dr. Houda Rabah (Vice President), Rayane Yahya (IT Director). Photo placeholders with initials until real photos arrive.
6. **Vision + contact** (ivory): "Data and AI that solve real problems, from Morocco to the USA." + "Work with RFALA" button, contact@rfala.com · (917) 582-2768.
7. Footer.

## 5. Remove from the current home page
The old hero ("Transforming Ideas into Intelligent Solutions"), the ∞ / AI+ / 4 / 2 stats, the tag cloud, the second Studio band, the duplicate WaterAgent "Technology Products" block (move its evidence illustration to the WaterAgent product page), and the MIT / Harvard / Coursera / edX logos.

## 6. French
Provide FR for every new string. Hero FR suggestion:
- Small line: « RFALA · CONSEIL · DATA · IA · DEPUIS 2006 »
- H1: « Le conseil des grands cabinets. » + « Pensé pour les petites entreprises. »
- Subhead: « Stratégie, données et technologie avec la rigueur d’un grand cabinet, à un prix accessible aux entreprises en croissance. Aux États-Unis et au Maroc. »
- Buttons: « Réserver une consultation » · « Découvrir l’écosystème »
Use French typography (space before : ; ? !), curly apostrophes.

## 7. Quality bar before you report back
- Type check and lint pass; no hydration errors from the ring (render deterministic markup on the server, start the timer in an effect).
- Lighthouse mobile 90+ (performance, accessibility, best practices, SEO); LCP < 2.0 s.
- Keyboard: every link, strength and button reachable with visible focus.
- Checked at 375, 768, 1280 and 1440 px.
- Report: files changed, screenshots of `/` and `/fr` hero, and anything you could not match from the mock-up. Then wait for my OK.
