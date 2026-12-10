import { ecosystemAssets } from "../ContentPage";
import type { EcosystemItem } from "../ProductsShowcase";
import { localizedPath } from "../siteNav";
import type { Locale, Messages } from "../siteNav";
import { cardBrands } from "./ui";

export type EcosystemEntry = {
  /** Id of the card on /ecosystem (`ecosystemAssets[].slug`). */
  slug: string;
  name: string;
  href: string;
  external: boolean;
  status: string;
  /** Opening line on the ecosystem page: the brand's tagline, or its `home.ecosystem.cards` summary when it has none. */
  lead: string;
  /** Longer description from `ecosystem.items`; empty when it would repeat `lead` word for word (RFALA Voice). */
  description: string;
  cta: string;
  brand: (typeof cardBrands)[number];
};

/**
 * The six platforms, in grid order (see `ecosystemAssets`), combining `ecosystem.items` (names, descriptions, approved
 * copy) with the status, summary and button text in `home.ecosystem.cards` and the brand colours. Used by /ecosystem.
 */
export function ecosystemEntries(t: Messages, locale: Locale): EcosystemEntry[] {
  return (t.ecosystem.items as EcosystemItem[]).map((item, index) => {
    const asset = ecosystemAssets[index];
    const card = t.home.ecosystem.cards[index] as { status?: string; summary: string; cta?: string };
    const external = asset.href.startsWith("http");
    const lead = item.tagline ?? card.summary;
    return {
      slug: asset.slug,
      name: item.name,
      href: external ? asset.href : localizedPath(locale, asset.href),
      external,
      status: card.status ?? item.badge ?? "",
      lead,
      description: item.description === lead ? "" : item.description,
      cta: card.cta ?? item.cta ?? t.ecosystem.learnMore,
      brand: cardBrands[index]
    };
  });
}
