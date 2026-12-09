import { ecosystemAssets } from "../ContentPage";
import type { EcosystemItem } from "../ProductsShowcase";
import { localizedPath } from "../siteNav";
import type { Locale, Messages } from "../siteNav";
import { cardBrands } from "./ui";

export type EcosystemEntry = {
  name: string;
  href: string;
  external: boolean;
  status: string;
  /** One-line summary from `home.ecosystem.cards`, used on the home page. */
  summary: string;
  /** Opening line on the ecosystem page: the brand's tagline, or the summary when it has none. */
  lead: string;
  /** Longer description from `ecosystem.items`; empty when it would repeat `lead` word for word (RFALA Voice). */
  description: string;
  cta: string;
  brand: (typeof cardBrands)[number];
};

/**
 * The six platforms, in grid order (see `ecosystemAssets`), combining `ecosystem.items` (names, descriptions, approved
 * copy) with the home card copy and brand colours.
 */
export function ecosystemEntries(t: Messages, locale: Locale): EcosystemEntry[] {
  return (t.ecosystem.items as EcosystemItem[]).map((item, index) => {
    const asset = ecosystemAssets[index];
    const card = t.home.ecosystem.cards[index] as { status?: string; summary: string; cta?: string };
    const external = asset.href.startsWith("http");
    const lead = item.tagline ?? card.summary;
    return {
      name: item.name,
      href: external ? asset.href : localizedPath(locale, asset.href),
      external,
      status: card.status ?? item.badge ?? "",
      summary: card.summary,
      lead,
      description: item.description === lead ? "" : item.description,
      cta: card.cta ?? item.cta ?? t.ecosystem.learnMore,
      brand: cardBrands[index]
    };
  });
}
