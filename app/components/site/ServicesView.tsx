import { advisoryPath, localizedPath, studioUrl } from "../siteNav";
import type { Locale, Messages } from "../siteNav";
import { STRENGTH_ICONS } from "./icons";
import { BookButton, ContactBand, PageIntro } from "./sections";
import { SiteShell } from "./SiteShell";
import { container, eyebrow, focusRing, sectionTitle, serviceSectionIds } from "./ui";

/**
 * /services: the three offers in depth (Consulting & Advisory, RFALA Studio, RFALA Institute; anchors in
 * `serviceSectionIds`, opened from the home-page ring), the six strengths
 * from the home-page ring with their proof lines, and the contact band. Kickers and titles come from
 * `home.clients`, the strengths from `home.ring`, everything else from `servicesPage`.
 */
export function ServicesView({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const h = t.home;
  const p = t.servicesPage;
  const newTab = t.nav.productsMenu.newTab;
  const links = [
    { href: localizedPath(locale, advisoryPath), external: false },
    { href: studioUrl, external: true },
    { href: localizedPath(locale, "/institute"), external: false }
  ];

  return (
    <SiteShell dictionary={t} locale={locale} path="/services" current="services">
      <PageIntro label={p.label} title={h.clients.title} intro={p.intro}>
        <BookButton label={h.bookConsultation} href={localizedPath(locale, "/contact")} />
      </PageIntro>

      {/* The three offers */}
      <div className="border-t border-rf-rule">
        {p.offers.map((offer, index) => {
          const card = h.clients.items[index];
          const link = links[index];
          const titleId = `offer-${index}`;
          return (
            <section key={card.title} id={serviceSectionIds[index]} aria-labelledby={titleId} className="scroll-mt-24 border-b border-rf-rule">
              <div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16`}>
                <div className="flex flex-col gap-4">
                  <p className="m-0 text-[13px] text-rf-gold">{card.kicker}</p>
                  <h2 id={titleId} className={sectionTitle}>
                    {card.title}
                  </h2>
                  <p className="m-0 text-[19px] leading-[1.55] text-rf-ivory">{offer.lead}</p>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener" : undefined}
                    className={`mt-2 self-start rounded-full border border-rf-gold/60 px-5 py-2.5 text-[15px] font-semibold text-rf-gold transition-colors duration-300 hover:border-rf-gold hover:bg-rf-gold/[0.1] hover:text-rf-gold-light ${focusRing}`}
                  >
                    {offer.cta}
                    {link.external ? <span className="sr-only"> ({newTab})</span> : null}
                  </a>
                </div>
                <div className="flex flex-col gap-6">
                  {offer.body.map((paragraph) => (
                    <p key={paragraph} className="m-0 text-[17px] leading-[1.65] text-rf-muted">
                      {paragraph}
                    </p>
                  ))}
                  <div className="rounded-[10px] border border-rf-line bg-rf-panel p-6 sm:p-7">
                    <h3 className={`m-0 ${eyebrow} text-rf-gold`}>{p.listLabel}</h3>
                    <ul className="m-0 mt-4 grid list-none gap-x-8 gap-y-3 p-0 sm:grid-cols-2">
                      {offer.list.map((item) => (
                        <li key={item} className="flex gap-3 text-[15px] leading-[1.5] text-rf-ivory">
                          <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-rf-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* The six strengths */}
      <section aria-labelledby="strengths-title" className="bg-rf-deep">
        <div className={`${container} flex flex-col gap-11 py-20 sm:py-24`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[640px]">
              <p className={`m-0 ${eyebrow} text-rf-gold`}>{p.strengths.label}</p>
              <h2 id="strengths-title" className={`${sectionTitle} mt-3`}>
                {p.strengths.title}
              </h2>
            </div>
            <p className="m-0 max-w-[420px] text-base leading-[1.6] text-rf-muted">{p.strengths.intro}</p>
          </div>
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {h.ring.items.map((item, index) => (
              <li key={item.name} className="flex flex-col gap-3 rounded-[10px] border border-rf-line bg-rf-panel p-6 sm:p-7">
                <span className="flex size-12 items-center justify-center rounded-full border-[1.5px] border-rf-gold text-rf-gold [&>svg]:size-6">
                  {STRENGTH_ICONS[index]}
                </span>
                <h3 className="m-0 text-[22px] font-normal">{item.name}</h3>
                <p className="m-0 text-[11px] tracking-[0.08em] text-rf-subtle">{item.tag}</p>
                <p className="m-0 flex-1 text-[15px] leading-[1.6] text-rf-muted">{item.line}</p>
                <p className="m-0 border-t border-rf-rule pt-3 text-sm leading-[1.5] text-rf-gold">
                  {h.ring.proofLabel} {item.proof}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand label={t.contactBand.label} title={t.contactBand.title} body={t.contactBand.body} cta={h.bookConsultation} ctaHref={localizedPath(locale, "/contact")} />
    </SiteShell>
  );
}
