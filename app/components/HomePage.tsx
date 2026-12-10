import { Fragment } from "react";
import { localizedPath, studioUrl } from "./siteNav";
import type { Locale, Messages } from "./siteNav";
import { BookButton, ContactBand, MoreLink } from "./site/sections";
import { LegacyHashRedirect } from "./site/LegacyHashRedirect";
import { SiteShell } from "./site/SiteShell";
import { StrengthsRing } from "./site/StrengthsRing";
import { whatsappProjectHref } from "./site/WhatsApp";
import { container, eyebrow, focusRing, outlineButton, sectionTitle, serviceSectionIds, strengthServiceSection } from "./site/ui";

/*
 * Home page, rebuilt from the approved mock-up (docs/design/rfala-home-mockup.dc.html) and brief
 * (docs/design/home-redesign-brief.md). Order: hero, proof band (four figures), services teaser ("Advise. Build. Teach."),
 * how-we-work teaser ("Quality first"), vision/contact band. The ecosystem and leadership sections were removed
 * because they repeated /ecosystem and /leadership; the hero's second button ("See our services") opens /services, and
 * each strength in the ring opens its section there.
 * All copy comes from `home` in messages/en.json and fr.json. Only the mobile menu and the strengths ring run in
 * the browser.
 */

/**
 * Figures in the proof band that open a page, index-aligned with `home.proof.items` (25+ years, 6 platforms,
 * 2 doctorates, U.S. and beyond): "6 platforms" opens /ecosystem. A linked figure ends its label with an arrow.
 */
const proofItemPaths: (string | undefined)[] = [undefined, "/ecosystem", undefined, undefined];

function NewTabHint({ label }: { label: string }) {
  return <span className="sr-only"> ({label})</span>;
}

export function HomePage({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const h = t.home;
  const newTab = t.nav.productsMenu.newTab;

  const servicesHref = localizedPath(locale, "/services");
  const strengthHrefs = strengthServiceSection.map((section) =>
    section === null ? servicesHref : `${servicesHref}#${serviceSectionIds[section]}`
  );

  const clientLinks = [
    { href: localizedPath(locale, "/contact"), external: false },
    { href: studioUrl, external: true },
    { href: localizedPath(locale, "/institute"), external: false }
  ];

  return (
    <SiteShell dictionary={t} locale={locale} path="/">
      <LegacyHashRedirect locale={locale} />
      {/* Hero: headline and buttons on the left, strengths ring on the right. */}
      <section id="top" className={`${container} flex flex-wrap items-center gap-12 pb-[72px] pt-10 sm:pt-12`}>
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
          {/* Wraps only between segments (each segment keeps its trailing dot), in balanced lines. */}
          <p className={`m-0 text-balance ${eyebrow} text-rf-ivory`}>
            {h.hero.eyebrow.split(" · ").map((segment, index, all) => (
              <Fragment key={segment}>
                <span className="whitespace-nowrap">
                  {segment}
                  {index < all.length - 1 ? " ·" : ""}
                </span>
                {index < all.length - 1 ? " " : ""}
              </Fragment>
            ))}
          </p>
          <h1 className="m-0 text-[40px] font-normal leading-[1.05] tracking-[-0.01em] sm:text-[64px]">
            {h.hero.titleLead} <span className="text-rf-gold">{h.hero.titleAccent}</span>
          </h1>
          <p className="m-0 max-w-[520px] text-pretty text-[19px] leading-[1.6] text-rf-muted">{h.hero.subhead}</p>
          <div className="flex flex-wrap gap-3.5">
            <BookButton label={h.bookConsultation} href={localizedPath(locale, "/contact")} />
            <a href={servicesHref} className={outlineButton}>
              {h.hero.secondary}
            </a>
          </div>
          <p className="m-0 text-pretty border-t border-rf-rule pt-5 text-sm text-rf-subtle">
            {h.hero.ledBy}{" "}
            <a
              href={localizedPath(locale, "/leadership")}
              className={`rounded-sm text-rf-ivory underline decoration-rf-gold underline-offset-4 hover:text-rf-gold-light ${focusRing}`}
            >
              {h.hero.leaderName}
            </a>
            , {h.hero.leaderCredential}
          </p>
        </div>

        <div className="flex min-w-0 flex-[1_1_520px] justify-center">
          <StrengthsRing
            items={h.ring.items}
            label={h.ring.label}
            coreLabel={h.ring.core}
            proofLabel={h.ring.proofLabel}
            pauseLabel={h.ring.pause}
            playLabel={h.ring.play}
            hrefs={strengthHrefs}
          />
        </div>
      </section>

      {/*
        Proof band: four figures, each with a 2px gold rule on its left (4 columns from 1280px, where every figure fits
        on one line; 2 × 2 on tablets and small laptops; 1 column on phones). Labels wrap without a lone last word. "6 platforms" links to /ecosystem, with a gold underline on hover and keyboard focus only.
      */}
      <section aria-label={h.proof.label} className="bg-rf-ivory text-rf-ink">
        <div className={`${container} pb-9 pt-10 sm:pb-11 sm:pt-12`}>
          <ul className="m-0 grid list-none grid-cols-1 gap-x-8 gap-y-7 p-0 sm:grid-cols-2 xl:grid-cols-4">
            {h.proof.items.map((item, index) => {
              const path = proofItemPaths[index];
              const figure = (
                <>
                  <span className="block text-balance text-[30px] leading-tight sm:text-[34px]">{item.value}</span>
                  <span className="mt-1.5 block text-pretty text-sm leading-[1.5] text-rf-slate">
                    {item.label}
                    {path ? <span aria-hidden="true">{"\u00a0→"}</span> : null}
                  </span>
                </>
              );
              return (
                <li key={item.value} className="border-l-2 border-rf-gold pl-5">
                  {path ? (
                    <a
                      href={localizedPath(locale, path)}
                      className={`block rounded-sm text-rf-ink decoration-rf-gold decoration-2 underline-offset-[6px] hover:underline focus-visible:underline ${focusRing}`}
                    >
                      {figure}
                    </a>
                  ) : (
                    figure
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Services teaser */}
      <section aria-labelledby="services-title" className={`${container} flex flex-col gap-12 py-20 sm:py-[104px]`}>
        <div className="max-w-[680px]">
          <p className={`m-0 ${eyebrow} text-rf-gold`}>{h.clients.label}</p>
          <h2 id="services-title" className={`${sectionTitle} mt-3`}>
            {h.clients.title}
          </h2>
          <p className="m-0 mt-4 text-[17px] leading-[1.6] text-rf-muted">{h.clients.intro}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-px overflow-hidden rounded-[10px] border border-rf-rule bg-rf-rule">
          {h.clients.items.map((item, index) => {
            const link = clientLinks[index];
            return (
              <article key={item.title} className="flex flex-col gap-3.5 bg-rf-ink p-7 sm:p-9">
                <p className="m-0 text-[13px] text-rf-gold">{item.kicker}</p>
                <h3 className="m-0 text-[28px] font-normal">{item.title}</h3>
                <p className="m-0 flex-1 text-[15px] leading-[1.6] text-rf-muted">{item.body}</p>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener" : undefined}
                  className={`self-start rounded-sm text-sm font-semibold text-rf-gold hover:text-rf-gold-light ${focusRing}`}
                >
                  {item.cta} <span aria-hidden="true">→</span>
                  {link.external ? <NewTabHint label={newTab} /> : null}
                </a>
              </article>
            );
          })}
        </div>
        <MoreLink href={localizedPath(locale, "/services")} label={h.more.services} />
      </section>

      {/* How we work teaser */}
      <section aria-labelledby="method-title" className="border-y border-rf-rule bg-rf-deep">
        <div className={`${container} flex flex-col gap-11 py-20 sm:py-24`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="method-title" className={`${sectionTitle} max-w-[640px]`}>
              {h.method.title}
            </h2>
            <p className="m-0 max-w-[400px] text-base leading-[1.6] text-rf-muted">{h.method.intro}</p>
          </div>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-7 p-0">
            {h.method.steps.map((step, index) => (
              <li key={step.title} className="border-t border-rf-gold pt-5">
                <p className="m-0 text-[13px] text-rf-gold" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-2 mt-2.5 text-xl font-semibold">{step.title}</h3>
                <p className="m-0 text-[15px] leading-[1.6] text-rf-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <MoreLink href={localizedPath(locale, "/how-we-work")} label={h.more.method} />
        </div>
      </section>

      {/* Vision and contact */}
      <ContactBand label={h.vision.label} title={h.vision.title} body={h.vision.body} cta={h.vision.cta}
        ctaHref={localizedPath(locale, "/contact")}
        whatsapp={{ href: whatsappProjectHref(h.whatsapp), label: h.whatsapp.label, newTab: t.nav.productsMenu.newTab }}
      />
    </SiteShell>
  );
}
