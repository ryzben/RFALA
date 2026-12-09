import { whatsappHref } from "../lib/contact";
import { localizedPath } from "./siteNav";
import type { Locale, Messages } from "./siteNav";
import { PageIntro } from "./site/sections";
import { SiteShell } from "./site/SiteShell";
import { container, eyebrow, focusRing, goldButton, outlineButton, sectionTitle } from "./site/ui";

/**
 * /contact in the new design: the page behind "Book a consultation" (highlighted in the header while it is open).
 * Intro with the email, call and WhatsApp buttons; an ivory band with the contact details and the three areas we
 * help with; then partnerships. All copy comes from `contact` in the messages.
 */
export function ContactPage({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const c = t.contact;
  const newTab = t.nav.productsMenu.newTab;
  const emailHref = `mailto:${c.email}?subject=RFALA%20Project%20Inquiry`;
  const partnershipHref = `mailto:${c.email}?subject=RFALA%20Partnership%20Inquiry`;
  const phoneHref = "tel:+19175822768";
  const whatsappLink = whatsappHref(c.whatsappMessage);

  const channels = [
    { label: c.emailLabel, value: c.email, href: emailHref, external: false },
    { label: c.phoneLabel, value: c.phone, href: phoneHref, external: false },
    { label: c.whatsapp, value: c.whatsappLabel, href: whatsappLink, external: true }
  ];

  return (
    <SiteShell dictionary={t} locale={locale} path="/contact" current="contact">
      <PageIntro label={t.contactBand.label} title={c.title} intro={c.description}>
        <a href={emailHref} className={goldButton}>
          {c.primary}
        </a>
        <a href={phoneHref} className={outlineButton}>
          {c.call} · {c.phone}
        </a>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={outlineButton}>
          {c.whatsappLabel}
          <span className="sr-only"> ({newTab})</span>
        </a>
      </PageIntro>

      {/* Contact details and what we help with */}
      <section aria-labelledby="contact-details-title" className="bg-rf-ivory text-rf-ink">
        <div className={`${container} grid gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
          <div className="flex flex-col gap-8">
            <h2 id="contact-details-title" className={`${eyebrow} m-0 font-normal text-rf-gold-deep`}>
              {c.details.join(" · ").toUpperCase()}
            </h2>
            <dl className="m-0 flex flex-col gap-6">
              {channels.map((channel) => (
                <div key={channel.label} className="border-t border-rf-sand pt-5">
                  <dt className="text-sm text-rf-slate">{channel.label}</dt>
                  <dd className="m-0 mt-1.5">
                    <a
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noopener noreferrer" : undefined}
                      className={`rounded-sm text-[26px] leading-tight text-rf-ink hover:text-rf-gold-deep hover:underline ${focusRing}`}
                    >
                      {channel.value}
                      {channel.external ? <span className="sr-only"> ({newTab})</span> : null}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="m-0 max-w-[460px] border-l-2 border-rf-gold pl-5 text-[17px] leading-[1.6] text-rf-slate">{c.response}</p>
          </div>

          <ul className="m-0 grid list-none content-start gap-5 p-0 sm:grid-cols-3 lg:grid-cols-1">
            {c.cards.map((card) => (
              <li key={card.title} className="flex flex-col gap-3 rounded-lg border border-t-4 border-rf-sand border-t-rf-gold bg-white p-7">
                <h3 className="m-0 text-[24px] font-normal leading-tight">{card.title}</h3>
                <p className="m-0 text-base leading-[1.6] text-rf-slate">{card.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Partnerships */}
      <section aria-labelledby="partnerships-title" className={`${container} flex flex-col gap-12 py-20 sm:py-[104px]`}>
        <div className="max-w-[720px]">
          <p className={`m-0 ${eyebrow} text-rf-gold`}>{c.partnerships.label.toUpperCase()}</p>
          <h2 id="partnerships-title" className={`${sectionTitle} mt-3`}>
            {c.partnerships.title}
          </h2>
          <p className="m-0 mt-4 text-[17px] leading-[1.6] text-rf-muted">{c.partnerships.description}</p>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-7 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {c.partnerships.items.map((item) => (
            <li key={item.title} className="border-t border-rf-gold pt-5">
              <h3 className="mb-2 mt-0 text-xl font-semibold">{item.title}</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-rf-muted">{item.description}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3.5">
          <a href={partnershipHref} className={goldButton}>
            {c.partnerships.cta}
          </a>
          <a href={localizedPath(locale, "/ecosystem")} className={outlineButton}>
            {c.secondary}
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
