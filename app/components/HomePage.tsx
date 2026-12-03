import type { CSSProperties } from "react";
import { ecosystemAssets } from "./ContentPage";
import { localizedPath, studioUrl } from "./siteNav";
import type { Locale, Messages } from "./siteNav";
import type { EcosystemItem } from "./ProductsShowcase";
import { HomeHeader } from "./home/HomeHeader";
import { StrengthsRing } from "./home/StrengthsRing";

/*
 * Home page, rebuilt from the approved mock-up (docs/design/rfala-home-mockup.dc.html) and brief
 * (docs/design/home-redesign-brief.md). All copy comes from `home` in messages/en.json and fr.json;
 * the ecosystem cards also use names, links and the approved WaterAgent and RFALA Studio copy from
 * `ecosystem.items`. Only the header's mobile menu and the strengths ring run in the browser.
 */

const container = "mx-auto max-w-[1280px] px-5 sm:px-10";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rf-gold";
const eyebrow = "text-[13px] tracking-[0.14em]";
const sectionTitle = "m-0 text-[34px] font-normal leading-[1.1] sm:text-[46px]";

/** Brand colours for each ecosystem card (index-aligned with `ecosystem.items`); RFALA Studio is the dark card. */
const cardBrands: { top: string; cta: string; dark?: boolean }[] = [
  { top: "#2EB8AC", cta: "#1F8077" },
  { top: "#E57A1F", cta: "#B35A10" },
  { top: "#1E6B45", cta: "#1E6B45" },
  { top: "#3E8E9E", cta: "#2D6E7B" },
  { top: "#CE4B43", cta: "#F08A82", dark: true }
];

function NewTabHint({ label }: { label: string }) {
  return <span className="sr-only"> ({label})</span>;
}

export function HomePage({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const h = t.home;
  const newTab = t.nav.productsMenu.newTab;
  const items = t.ecosystem.items as EcosystemItem[];

  const ecosystemCards = items.map((item, index) => {
    const asset = ecosystemAssets[index];
    const card = h.ecosystem.cards[index] as { status?: string; summary: string; cta?: string };
    const external = asset.href.startsWith("http");
    return {
      name: item.name,
      href: external ? asset.href : localizedPath(locale, asset.href),
      external,
      status: card.status ?? item.badge ?? "",
      summary: card.summary,
      cta: card.cta ?? item.cta ?? t.ecosystem.learnMore,
      brand: cardBrands[index]
    };
  });

  const clientLinks = [
    { href: "#contact", external: false },
    { href: studioUrl, external: true },
    { href: localizedPath(locale, "/institute"), external: false }
  ];

  return (
    <div className="min-h-screen bg-rf-ink font-times text-rf-ivory">
      <HomeHeader dictionary={t} locale={locale} />

      <main>
        {/* Hero: headline and buttons on the left, strengths ring on the right. */}
        <section id="top" className={`${container} flex flex-wrap items-center gap-12 pb-[72px] pt-10 sm:pt-12`}>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
            <p className={`m-0 ${eyebrow} text-rf-ivory`}>{h.hero.eyebrow}</p>
            <h1 className="m-0 text-[40px] font-normal leading-[1.05] tracking-[-0.01em] sm:text-[64px]">
              {h.hero.titleLead} <span className="text-rf-gold">{h.hero.titleAccent}</span>
            </h1>
            <p className="m-0 max-w-[520px] text-[19px] leading-[1.6] text-rf-muted">{h.hero.subhead}</p>
            <div className="flex flex-wrap gap-3.5">
              <a
                href="#contact"
                className={`rounded-md bg-rf-gold px-[26px] py-[15px] text-[15px] font-semibold text-rf-ink transition-colors duration-300 ease-out hover:bg-rf-gold-light ${focusRing}`}
              >
                {h.bookConsultation}
              </a>
              <a
                href="#ecosystem"
                className={`rounded-md border border-[#3A4456] px-[26px] py-[14px] text-[15px] font-medium text-rf-ivory transition-colors duration-300 ease-out hover:bg-rf-ivory/[0.08] ${focusRing}`}
              >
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
              href="#services"
            />
          </div>
        </section>

        {/* Proof strip */}
        <section aria-label={h.proof.label} className="bg-rf-ivory text-rf-ink">
          <ul className={`${container} m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 py-8`}>
            {h.proof.items.map((item) => (
              <li key={item.value}>
                <p className="m-0 text-[30px] sm:text-[34px]">{item.value}</p>
                <p className="m-0 text-sm text-rf-slate">{item.label}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Ecosystem */}
        <section id="ecosystem" aria-labelledby="ecosystem-title" className="border-t border-rf-sand bg-rf-ivory text-rf-ink">
          <div className={`${container} flex flex-col gap-12 py-20 sm:py-24`}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-[640px]">
                <p className={`m-0 ${eyebrow} text-rf-gold-deep`}>{h.ecosystem.label}</p>
                <h2 id="ecosystem-title" className={`${sectionTitle} mt-3`}>{h.ecosystem.title}</h2>
              </div>
              <p className="m-0 max-w-[420px] text-base leading-[1.6] text-rf-slate">{h.ecosystem.intro}</p>
            </div>
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(196px,1fr))] gap-4 p-0">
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
          </div>
        </section>

        {/* For clients */}
        <section id="services" aria-labelledby="services-title" className={`${container} flex flex-col gap-12 py-20 sm:py-[104px]`}>
          <div className="max-w-[680px]">
            <p className={`m-0 ${eyebrow} text-rf-gold`}>{h.clients.label}</p>
            <h2 id="services-title" className={`${sectionTitle} mt-3`}>{h.clients.title}</h2>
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
        </section>

        {/* How we work */}
        <section id="method" aria-labelledby="method-title" className="border-y border-rf-rule bg-rf-deep">
          <div className={`${container} flex flex-col gap-11 py-20 sm:py-24`}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="method-title" className={`${sectionTitle} max-w-[640px]`}>{h.method.title}</h2>
              <p className="m-0 max-w-[400px] text-base leading-[1.6] text-rf-muted">{h.method.intro}</p>
            </div>
            <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-7 p-0">
              {h.method.steps.map((step, index) => (
                <li key={step.title} className="border-t border-rf-gold pt-5">
                  <p className="m-0 text-[13px] text-rf-gold" aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mb-2 mt-2.5 text-xl font-semibold">{step.title}</h3>
                  <p className="m-0 text-[15px] leading-[1.6] text-rf-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Leadership */}
        <section id="leadership" aria-labelledby="leadership-title" className={`${container} flex flex-col gap-11 py-20 sm:py-[104px]`}>
          <div>
            <p className={`m-0 ${eyebrow} text-rf-gold`}>{h.leadership.label}</p>
            <h2 id="leadership-title" className={`${sectionTitle} mt-3`}>{h.leadership.title}</h2>
          </div>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-7 p-0">
            {h.leadership.people.map((person) => (
              <li key={person.name} className="flex flex-col gap-4">
                {/* Placeholder until real photos arrive; decorative, since the name follows. */}
                <div
                  aria-hidden="true"
                  className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-[#3A4456] bg-[#162033] text-[40px] text-rf-subtle"
                >
                  {person.initials}
                </div>
                <div>
                  <h3 className="m-0 text-[19px] font-semibold">{person.name}</h3>
                  <p className="m-0 mt-1 text-sm text-rf-gold">{person.role}</p>
                  <p className="m-0 mt-2.5 text-[15px] leading-[1.6] text-rf-muted">{person.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Vision and contact */}
        <section id="contact" aria-labelledby="contact-title" className="bg-rf-ivory text-rf-ink">
          <div className={`${container} flex flex-wrap items-end justify-between gap-12 py-20 sm:py-[104px]`}>
            <div className="min-w-0 flex-[1_1_520px]">
              <p className={`m-0 ${eyebrow} text-rf-gold-deep`}>{h.vision.label}</p>
              <h2 id="contact-title" className={`${sectionTitle} mb-4 mt-3`}>{h.vision.title}</h2>
              <p className="m-0 max-w-[600px] text-[17px] leading-[1.6] text-rf-slate">{h.vision.body}</p>
            </div>
            <div className="flex flex-col gap-3.5">
              <a
                href="mailto:contact@rfala.com"
                className="rounded-md bg-rf-ink px-7 py-4 text-center text-[15px] font-semibold text-rf-ivory transition-colors duration-300 ease-out hover:bg-[#1A2232] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rf-ink"
              >
                {h.vision.cta}
              </a>
              <p className="m-0 text-[15px] text-rf-slate">
                <a href="mailto:contact@rfala.com" className="hover:text-rf-ink hover:underline">contact@rfala.com</a>
                {" · "}
                <a href="tel:+19175822768" className="hover:text-rf-ink hover:underline">(917) 582-2768</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${container} flex flex-wrap justify-between gap-4 py-9 text-[13px] text-rf-subtle`}>
        <p className="m-0">{h.footer.copyright}</p>
        <p className="m-0">
          {items.map((item) => item.name).join(" · ")}
        </p>
        <p className="m-0 flex gap-4">
          <a href={localizedPath(locale, "/contact")} className={`rounded-sm hover:text-rf-gold ${focusRing}`}>{t.footer.contact}</a>
          <a href={localizedPath(locale, "/privacy")} className={`rounded-sm hover:text-rf-gold ${focusRing}`}>{t.footer.privacy}</a>
        </p>
      </footer>
    </div>
  );
}
