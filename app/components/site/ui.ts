/** Class names and constants shared by the pages in the new design (home, services, ecosystem, how we work, leadership). */

export const container = "mx-auto max-w-[1280px] px-5 sm:px-10";
export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rf-gold";
export const eyebrow = "text-[13px] tracking-[0.14em]";
export const sectionTitle = "m-0 text-[34px] font-normal leading-[1.1] sm:text-[46px]";

/** Gold button, used for "Book a consultation". */
export const goldButton = `rounded-md bg-rf-gold px-[26px] py-[15px] text-[15px] font-semibold text-rf-ink transition-colors duration-300 ease-out hover:bg-rf-gold-light ${focusRing}`;

/** Outline button on the ink background. */
export const outlineButton = `rounded-md border border-[#3A4456] px-[26px] py-[14px] text-[15px] font-medium text-rf-ivory transition-colors duration-300 ease-out hover:bg-rf-ivory/[0.08] ${focusRing}`;

/** The four pages in the header menu, in menu order, with their English paths. */
export const sitePages = [
  { key: "services", path: "/services" },
  { key: "ecosystem", path: "/ecosystem" },
  { key: "method", path: "/how-we-work" },
  { key: "leadership", path: "/leadership" }
] as const;

/** A header menu page, or "contact": the page behind "Book a consultation", highlighted when it is the current page. */
export type SitePageKey = (typeof sitePages)[number]["key"] | "contact";

/**
 * Anchors of the old one-page home and the page that replaced each. The home page sends /#services, /fr#leadership
 * and so on to these pages (see LegacyHashRedirect), so old bookmarks and links still land on the right content.
 */
export const legacyHashPaths: Record<string, string> = {
  services: "/services",
  ecosystem: "/ecosystem",
  projects: "/ecosystem",
  products: "/ecosystem",
  method: "/how-we-work",
  "how-we-work": "/how-we-work",
  leadership: "/leadership",
  team: "/leadership",
  about: "/leadership",
  contact: "/contact"
};

/**
 * Brand colours of the ecosystem cards, index-aligned with `ecosystem.items` (see `ecosystemAssets`): `top` is the
 * card's top border, `cta` its link. RFALA Studio is the dark card. RFALA Voice uses purple #6D5BD0 for both
 * (5.2:1 on white, so it passes AA as text).
 */
export const cardBrands: { top: string; cta: string; dark?: boolean }[] = [
  { top: "#2EB8AC", cta: "#1F8077" },
  { top: "#CE4B43", cta: "#F08A82", dark: true },
  { top: "#1E6B45", cta: "#1E6B45" },
  { top: "#3E8E9E", cta: "#2D6E7B" },
  { top: "#6D5BD0", cta: "#6D5BD0" },
  { top: "#E57A1F", cta: "#B35A10" }
];

/**
 * Leader portraits, index-aligned with `leaders` in the messages. All are 800 × 1000 WebP (4:5) in public/assets/team,
 * with the face in the upper part of the frame; `null` shows the initials placeholder until a photo is available.
 */
export const leaderPhotos: (string | null)[] = [
  "/assets/team/abdellah-benaoussar.webp",
  "/assets/team/houda-rabah.webp",
  "/assets/team/rayan-yahya.webp",
  "/assets/team/ilyass-ajdaini.webp"
];

/**
 * Anchors of the three offer sections on /services, index-aligned with `servicesPage.offers` and `home.clients.items`:
 * Consulting & Advisory, RFALA Studio, RFALA Institute. Same ids in English and French.
 */
export const serviceSectionIds = ["consulting-advisory", "rfala-studio", "rfala-institute"] as const;

/**
 * The /services offer section each strength in the home-page ring opens, index-aligned with `home.ring.items`
 * (clockwise from the top): Business Consulting and Tech & Product Advisory open Consulting & Advisory; Software
 * Development and Growth & Marketing open RFALA Studio; AI Training opens RFALA Institute. AI & Machine Learning has
 * no section of its own (null): it opens the top of /services.
 */
export const strengthServiceSection: ReadonlyArray<number | null> = [0, null, 0, 1, 1, 2];
