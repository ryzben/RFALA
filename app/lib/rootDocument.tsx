import type { Metadata } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import type { Locale } from "./pageMeta";
import "../fonts.css";
import "../globals.css";

/**
 * Fonts are self-hosted (app/fonts.css, files in public/fonts), so neither the build nor the browser contacts
 * Google Fonts. Inter, the sans-serif of the older pages, is preloaded in its latin subset, as next/font/google did.
 * Tinos is metrically compatible with Times New Roman. It is only the fallback in the home page's font stack
 * ("Times New Roman", Tinos, Times, serif), for devices without Times New Roman such as Android, so it is not
 * preloaded: browsers that have Times New Roman never download it.
 */
const INTER_PRELOAD = "/fonts/inter-latin.b7d69baf.woff2";

/** Site-wide defaults. Every page overrides the title, description, canonical URL and social tags via pageMeta(). */
export function siteMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL("https://www.rfala.com"),
    title: "RFALA | AI Innovation Partner",
    description:
      "RFALA helps enterprises, startups, and institutions design, build, and deploy AI-powered systems and intelligent applications, from AI strategy and auditing to data platforms and custom AI engineering.",
    keywords: [
      "RFALA",
      "AI Innovation Partner",
      "AI Strategy",
      "AI Auditing",
      "AI Applications",
      "Intelligent Data Platforms",
      "Custom AI Engineering",
      "Artificial Intelligence",
      "AI Education",
      "Digital Learning",
      "Moroccan Innovation",
      "RFALA Institute",
      "RFALA Studio",
      "Maroclist",
      "Islamic School Review",
      "WaterAgent"
    ],
    openGraph: {
      title: "RFALA | AI Innovation Partner",
      description:
        "We transform ideas, data, and technology into intelligent solutions. AI strategy, data platforms, AI applications, auditing, and custom AI engineering.",
      siteName: "RFALA",
      images: [{ url: "/assets/rfala-hero.png", width: 1200, height: 630 }],
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: "RFALA | AI Innovation Partner",
      description: "We transform ideas, data, and technology into intelligent solutions.",
      images: ["/assets/rfala-hero.png"]
    }
    // No canonical/alternates here: they would be inherited by every page. Each page sets its own via pageMeta().
  };
}

/**
 * The <html> document shared by the two root layouts: app/(en)/layout.tsx for English pages and
 * app/fr/layout.tsx for French ones. Two root layouts let the server render the right lang attribute
 * on every page while all pages stay static.
 */
export function RootDocument({ lang, children }: { lang: Locale; children: ReactNode }) {
  preload(INTER_PRELOAD, { as: "font", type: "font/woff2", crossOrigin: "" });
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
