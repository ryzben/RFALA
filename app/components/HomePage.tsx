import type { CSSProperties } from "react";
import { localizedPath, studioUrl } from "./siteNav";
import type { Locale, Messages } from "./siteNav";
import { ecosystemEntries } from "./site/ecosystem";
import { BookButton, ContactBand, LeaderPortrait, MoreLink } from "./site/sections";
import { LegacyHashRedirect } from "./site/LegacyHashRedirect";
import { SiteShell } from "./site/SiteShell";
import { StrengthsRing } from "./site/StrengthsRing";
import { container, eyebrow, focusRing, outlineButton, sectionTitle } from "./site/ui";

/*
 * Home page, rebuilt from the approved mock-up (docs/design/rfala-home-mockup.dc.html) and brief
 * (docs/design/home-redesign-brief.md). All copy comes from `home`, `leaders` and `ecosystem.items` in
 * messages/en.json and fr.json. Each section is a short teaser that links to its full page
 * (/services, /ecosystem, /how-we-work, /leadership). Only the mobile menu and the strengths ring run in the browser.
 */

function NewTabHint({ label }: { label: string }) {
  return <span className="sr-only"> ({label})</span>;
}

export function HomePage({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const h = t.home;
  const newTab = t.nav.productsMenu.newTab;
  const ecosystemCards = ecosystemEntries(t, locale);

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
          <p className={`m-0 ${eyebrow} text-rf-ivory`}>{h.hero.eyebrow}</p>
          <h1 className="m-0 text-[40px] font-normal leading-[1.05] tracking-[-0.01em] sm:text-[64px]">
            {h.hero.titleLead} <span className="text-rf-gold">{h.hero.titleAccent}</span>
          </h1>
          <p className="m-0 max-w-[520px] text-[19px] leading-[1.6] text-rf-muted">{h.hero.subhead}</p>
          <div className="flex flex-wrap gap-3.5">
            <BookButton label={h.bookConsultation} href={localizedPath(locale, "/contact")} />
            <a href={localizedPath(locale, "/ecosystem")} className={outlineButton}>
              {h.hero.secondary}
            </a>
          </div>
          <p className="m-0 border-t border-rf-rule pt-5 text-sm text-rf-subtle">
            {h.hero.ledBy} <span className="text-rf-ivory">{h.hero.leaderName}</span> · {h.hero.leaderCredential}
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
            href={localizedPath(locale, "/services")}
          />
        </div>
      </section>

      {/* Proof strip */}
      <section aria-label={h.proof.label} className="bg-rf-ivory text-rf-ink">
        <ul className={`${container} m-0 grid list-none grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4`}>
          {h.proof.items.map((item) => (
            <li key={item.value}>
              <p className="m-0 text-[30px] sm:text-[34px]">{item.value}</p>
              <p className="m-0 text-sm text-rf-slate">{item.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Ecosystem teaser */}
      <section aria-labelledby="ecosystem-title" className="border-t border-rf-sand bg-rf-ivory text-rf-ink">
        <div className={`${container} flex flex-col gap-12 py-20 sm:py-24`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[640px]">
              <p className={`m-0 ${eyebrow} text-rf-gold-deep`}>{h.ecosystem.label}</p>
              <h2 id="ecosystem-title" className={`${sectionTitle} mt-3`}>
                {h.ecosystem.title}
              </h2>
            </div>
            <p className="m-0 max-w-[420px] text-base leading-[1.6] text-rf-slate">{h.ecosystem.intro}</p>
          </div>
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {ecosystemCards.map((card) => (
              <li key={card.name} className="flex">
                <a
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener" : undefined}
                  className={`flex min-h-[230px] w-full flex-col gap-3 rounded-lg border border-t-4 p-[26px] ${focusRing} ${
                    card.brand.dark ? "border-studio-ink bg-studio-ink text-rf-ivory" : "border-rf-sand bg-white text-rf-ink"
                  }`}
                  style={{ borderTopColor: card.brand.top } as CSSProperties}
                >
                  <span className="text-[11px] uppercase tracking-[0.1em]" style={{ color: card.brand.dark ? "#F08A82" : "#8A6A20" }}>
                    {card.status}
                  </span>
                  <span className="text-[26px] leading-tight">{card.name}</span>
                  <span className={`flex-1 text-[15px] leading-[1.55] ${card.brand.dark ? "text-rf-muted" : "text-rf-slate"}`}>{card.summary}</span>
                  <span className="text-sm font-semibold" style={{ color: card.brand.cta }}>
                    {card.cta} <span aria-hidden="true">→</span>
                    {card.external ? <NewTabHint label={newTab} /> : null}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <MoreLink href={localizedPath(locale, "/ecosystem")} label={h.more.ecosystem} tone="ivory" />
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

      {/* Leadership teaser */}
      <section aria-labelledby="leadership-title" className={`${container} flex flex-col gap-11 py-20 sm:py-[104px]`}>
        <div>
          <p className={`m-0 ${eyebrow} text-rf-gold`}>{h.leadership.label}</p>
          <h2 id="leadership-title" className={`${sectionTitle} mt-3`}>
            {h.leadership.title}
          </h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-7 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {t.leaders.map((leader, index) => (
            <li key={leader.name} className="flex flex-col gap-4">
              <LeaderPortrait leader={leader} index={index} sizes="(min-width: 1280px) 280px, (min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" />
              <div>
                <h3 className="m-0 text-[19px] font-semibold">{leader.name}</h3>
                <p className="m-0 mt-1 text-sm text-rf-gold">{leader.role}</p>
                <p className="m-0 mt-2.5 text-[15px] leading-[1.6] text-rf-muted">{leader.short}</p>
              </div>
            </li>
          ))}
        </ul>
        <MoreLink href={localizedPath(locale, "/leadership")} label={h.more.leadership} />
      </section>

      {/* Vision and contact */}
      <ContactBand label={h.vision.label} title={h.vision.title} body={h.vision.body} cta={h.vision.cta} ctaHref={localizedPath(locale, "/contact")} />
    </SiteShell>
  );
}
