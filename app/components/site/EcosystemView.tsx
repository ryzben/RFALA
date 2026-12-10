import type { CSSProperties } from "react";
import { localizedPath } from "../siteNav";
import type { Locale, Messages } from "../siteNav";
import { ecosystemEntries } from "./ecosystem";
import { ContactBand, PageIntro } from "./sections";
import { SiteShell } from "./SiteShell";
import { container, focusRing } from "./ui";

/**
 * /ecosystem: the six platforms in a 3 × 2 grid on desktop (2 columns on tablet, 1 on phones), each with its status,
 * opening line, description, link and brand colour. Copy comes from `ecosystem.items` and `home.ecosystem`; colours
 * from `cardBrands`. External links open in a new tab.
 */
export function EcosystemView({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const h = t.home;
  const newTab = t.nav.productsMenu.newTab;
  const entries = ecosystemEntries(t, locale);

  return (
    <SiteShell dictionary={t} locale={locale} path="/ecosystem" current="ecosystem">
      <PageIntro label={h.ecosystem.label} title={h.ecosystem.title} intro={h.ecosystem.intro} />

      <section aria-label={h.ecosystem.label} className="bg-rf-ivory text-rf-ink">
        <ul className={`${container} m-0 grid list-none grid-cols-1 gap-5 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-3`}>
          {entries.map((entry) => {
            const dark = entry.brand.dark;
            return (
              <li
                key={entry.name}
                id={entry.slug}
                className={`flex scroll-mt-28 flex-col gap-4 rounded-lg border border-t-4 p-7 sm:p-9 ${
                  dark ? "border-studio-ink bg-studio-ink text-rf-ivory" : "border-rf-sand bg-white"
                }`}
                style={{ borderTopColor: entry.brand.top } as CSSProperties}
              >
                <p className="m-0 text-xs uppercase tracking-[0.1em]" style={{ color: dark ? "#F08A82" : "#8A6A20" }}>
                  {entry.status}
                </p>
                <h2 className="m-0 text-[32px] font-normal leading-tight">{entry.name}</h2>
                <p className={`m-0 text-[19px] leading-[1.5] ${dark ? "text-rf-ivory" : "text-rf-ink"} ${entry.description ? "" : "flex-1"}`}>{entry.lead}</p>
                {entry.description ? (
                  <p className={`m-0 flex-1 text-base leading-[1.65] ${dark ? "text-rf-muted" : "text-rf-slate"}`}>{entry.description}</p>
                ) : null}
                <a
                  href={entry.href}
                  target={entry.external ? "_blank" : undefined}
                  rel={entry.external ? "noopener" : undefined}
                  className={`mt-2 self-start rounded-full border px-5 py-2.5 text-[15px] font-semibold transition-colors duration-300 ${dark ? "hover:bg-white/[0.06]" : "hover:bg-black/[0.04]"} ${focusRing}`}
                  style={{ color: entry.brand.cta, borderColor: entry.brand.cta }}
                >
                  {entry.cta}
                  {entry.external ? <span className="sr-only"> ({newTab})</span> : null}
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <ContactBand label={t.contactBand.label} title={t.contactBand.title} body={t.contactBand.body} cta={h.bookConsultation} ctaHref={localizedPath(locale, "/contact")} />
    </SiteShell>
  );
}
