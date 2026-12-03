import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { WaterAgentVisual } from "./ProductVisuals";
import { localizedPath, productExternalLinks, productPaths } from "./siteNav";
import type { Locale, Messages, ProductKey } from "./siteNav";

/* Shared building blocks for the technology products section and product pages. */

/** Same gradient as the homepage hero headline. */
export const gradientText = "bg-gradient-to-r from-[#2FB284] via-[#00e5a0] to-[#38bdf8] bg-clip-text text-transparent [filter:saturate(1.3)]";

/** Same mint primary and outline secondary buttons used on the Contact page and page heroes. */
export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-mint px-6 py-4 text-sm font-black text-ink shadow-glow transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink";
export const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:border-mint hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

/** Dot grid from the homepage hero. */
export function DotGrid() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px]" />;
}

/** Mint status pill, modelled on the hero eyebrow pill. */
export function StatusBadge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3 py-1.5">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-mint" />
      <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.2em] text-mint">{children}</span>
    </span>
  );
}

/** Light-background version of StatusBadge for white cards: ink text keeps the small caps readable. */
export function StatusBadgeLight({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1.5">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald" />
      <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.2em] text-ink">{children}</span>
    </span>
  );
}

/** One entry of `ecosystem.items` in the messages. Cards with a brand accent also carry a tagline and their own button label. */
export type EcosystemItem = { name: string; description: string; badge?: string; tagline?: string; cta?: string };

export type EcosystemAccentKey = "wateragent" | "studio";

/**
 * Brand accents for the WaterAgent and RFALA Studio ecosystem cards.
 * WaterAgent: teal #2EE6D6 + amber #FFB547 (wateragent.net/icon.svg). RFALA Studio: navy #0E1A2B + red #CE4B43.
 * `dark` is for the ink pages (/ecosystem); `light` is for the white homepage cards, where text uses deeper shades
 * of the same hues to stay readable. Class names are written out in full so Tailwind can find them.
 */
export const ecosystemAccents = {
  wateragent: {
    dark: {
      article: "border-[#2EE6D6]/30 hover:border-[#2EE6D6]/60",
      badge: "border-[#FFB547]/40 bg-[#FFB547]/10 text-[#FFB547]",
      tagline: "text-[#2EE6D6]",
      cta: "text-[#2EE6D6] hover:text-[#FFB547]"
    },
    light: {
      article: "border-[#2EE6D6]/50 hover:border-[#2EE6D6]",
      badge: "border-[#FFB547]/60 bg-[#FFB547]/15 text-[#7A4F00]",
      tagline: "text-[#0B7A72]",
      cta: "text-[#0B7A72] hover:text-[#7A4F00]"
    },
    bar: "from-[#2EE6D6] to-[#FFB547]",
    dot: "bg-[#FFB547]"
  },
  studio: {
    dark: {
      article: "border-[#CE4B43]/35 bg-[#0E1A2B]/70 hover:border-[#CE4B43]/70",
      badge: "border-[#CE4B43]/50 bg-[#CE4B43]/15 text-[#F08A82]",
      tagline: "text-[#F08A82]",
      cta: "text-[#F08A82] hover:text-white"
    },
    light: {
      article: "border-[#CE4B43]/40 hover:border-[#CE4B43]",
      badge: "border-[#CE4B43]/40 bg-[#CE4B43]/10 text-[#0E1A2B]",
      tagline: "text-[#B33A33]",
      cta: "text-[#B33A33] hover:text-[#0E1A2B]"
    },
    bar: "from-[#0E1A2B] via-[#CE4B43] to-[#CE4B43]",
    dot: "bg-[#CE4B43]"
  }
} as const;

/** Status pill in a card's brand colours. */
export function BrandBadge({ accent, tone, children }: { accent: EcosystemAccentKey; tone: "dark" | "light"; children: string }) {
  const a = ecosystemAccents[accent];
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${a[tone].badge}`}>
      <span aria-hidden="true" className={`size-1.5 rounded-full ${a.dot}`} />
      <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.2em]">{children}</span>
    </span>
  );
}

/** Thin gradient strip along the top of a brand-accented card; the card needs `relative overflow-hidden`. */
export function BrandBar({ accent }: { accent: EcosystemAccentKey }) {
  return <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${ecosystemAccents[accent].bar}`} />;
}

/**
 * Five ecosystem cards: one column on phones; two columns from md with the first (featured) card spanning both,
 * so the rows read 1 + 2 + 2; a single row of five from xl.
 */
export const ecosystemGrid = "grid gap-5 md:grid-cols-2 xl:grid-cols-5";
export const ecosystemFeatured = "md:col-span-2 xl:col-span-1";

export function ProductVisual({ dictionary, className }: { dictionary: Messages; className?: string }) {
  const p = dictionary.products;
  return <WaterAgentVisual labels={p.visuals} illustrationLabel={p.illustration} className={className} />;
}

/** Link to a live product, opened in a new tab the same way as the Ecosystem links. */
export function ExternalButton({ href, className, newTab, children }: { href: string; className: string; newTab: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children}
      <ExternalLink aria-hidden="true" className="size-4" />
      <span className="sr-only">({newTab})</span>
    </a>
  );
}

export function ProductsShowcase({ dictionary, locale, headingLevel = "h2" }: { dictionary: Messages; locale: Locale; headingLevel?: "h1" | "h2" }) {
  const p = dictionary.products;
  const Heading = headingLevel;
  const CardHeading = headingLevel === "h1" ? "h2" : "h3";
  const key: ProductKey = "water";
  const product = p[key];
  const external = productExternalLinks[key];

  return (
    <section id="products" aria-labelledby="products-title" className="relative isolate overflow-hidden border-t border-white/10 bg-[#050d1a] py-24 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-10%] top-[-20%] h-[520px] w-[520px] rounded-full bg-emerald/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[440px] w-[440px] rounded-full bg-sky/10 blur-[110px]" />
      </div>
      <DotGrid />

      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <div className="mb-12 max-w-4xl">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-mint">{p.label}</p>
          <Heading id="products-title" className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">
            {p.titleBefore} <span className={gradientText}>{p.titleHighlight}</span>{p.titleAfter ? ` ${p.titleAfter}` : null}
          </Heading>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{p.subtitle}</p>
        </div>

        {/* One product: a single wide card, visual beside the text on large screens. */}
        <article className="group grid grid-cols-1 gap-6 rounded-xl border border-white/10 bg-white/[0.06] p-5 transition hover:border-mint/50 hover:bg-white/[0.09] focus-within:border-mint/50 sm:p-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-10 lg:p-8">
          <ProductVisual dictionary={dictionary} />
          <div className="flex flex-col">
            <div>
              <StatusBadge>{product.badge}</StatusBadge>
            </div>
            <CardHeading className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl">{product.name}</CardHeading>
            <p className="mt-2 text-lg font-bold leading-7 text-mint">{product.tagline}</p>
            <p className="mt-3 leading-7 text-slate-300">{product.summary}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ExternalButton href={external.primary} className={primaryButton} newTab={dictionary.nav.productsMenu.newTab}>
                {product.primaryCta}
              </ExternalButton>
              <ExternalButton href={external.secondary} className={secondaryButton} newTab={dictionary.nav.productsMenu.newTab}>
                {product.secondaryCta}
              </ExternalButton>
            </div>
            <Link
              href={localizedPath(locale, productPaths[key])}
              className="mt-4 inline-flex items-center gap-2 self-start rounded-md py-2 text-sm font-extrabold text-mint transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
            >
              {product.exploreCta} <ArrowRight className="size-4" />
            </Link>
          </div>
        </article>

        <p className="mt-12 max-w-3xl border-l-2 border-mint/60 pl-5 text-lg font-bold leading-8 text-slate-200">{p.closing}</p>
      </div>
    </section>
  );
}
