import { MobileMenu } from "../MobileMenu";
import { capabilitiesMobileItem, capabilitiesNav, localizedPath, productsMobileItem, productsNav, studioMobileItem } from "../siteNav";
import type { Locale, Messages } from "../siteNav";
import { RfalaMark, RfalaWordmark } from "./RfalaMark";

/** Gold pill button, used for "Book a consultation" in the header. */
const goldPill =
  "items-center justify-center rounded-full bg-rf-gold px-5 py-[11px] text-sm font-semibold text-rf-ink transition-colors duration-300 ease-out hover:bg-rf-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rf-gold";

const navLink =
  "rounded-full px-3 py-[9px] text-sm font-medium text-rf-gold transition-colors duration-[250ms] ease-out hover:bg-rf-gold/[0.14] hover:text-rf-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rf-gold xl:px-[18px]";

/**
 * Sticky home-page header (docs/design/home-redesign-brief.md, section 2): orbit logo and wordmark,
 * the section menu in one pill bar, the EN / FR switch and "Book a consultation".
 * Below 1024 px the menu collapses into the site's mobile menu, which also lists the other pages.
 */
export function HomeHeader({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const h = t.home;
  const sections = [
    { href: "#services", label: h.nav.services },
    { href: "#ecosystem", label: h.nav.ecosystem },
    { href: "#method", label: h.nav.method },
    { href: "#leadership", label: h.nav.leadership }
  ];
  const mobileItems = [
    ...sections,
    { href: "#contact", label: h.bookConsultation },
    { href: localizedPath(locale, "/about"), label: t.nav.about },
    productsMobileItem(productsNav(t, locale)),
    capabilitiesMobileItem(capabilitiesNav(t, locale)),
    studioMobileItem(t),
    { href: localizedPath(locale, "/contact"), label: t.nav.contact }
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-[#1A2232] bg-[rgba(11,18,32,0.82)] backdrop-blur-[14px]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-5 py-4 sm:px-10">
        <a
          href="#top"
          aria-label={h.homeLabel}
          className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rf-gold"
        >
          <RfalaMark />
          <span className="flex flex-col leading-none">
            <RfalaWordmark className="text-[25px] font-semibold tracking-[0.05em] text-rf-ivory" />
            <span className="mt-[5px] text-[11.5px] tracking-[0.01em] text-rf-subtle">{h.brandTagline}</span>
          </span>
        </a>

        <nav
          aria-label={h.nav.label}
          className="hidden gap-0.5 rounded-full border border-rf-line bg-[rgba(18,26,42,0.7)] p-[5px] lg:flex"
        >
          {sections.map((section) => (
            <a key={section.href} href={section.href} className={navLink}>
              {section.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3.5">
          <div role="group" aria-label={h.nav.language} className="flex rounded-full border border-rf-line p-[3px] text-[12.5px] font-semibold">
            {(["en", "fr"] as const).map((code) => (
              <a
                key={code}
                href={localizedPath(code, "/")}
                hrefLang={code}
                lang={code}
                aria-current={code === locale ? "page" : undefined}
                className={`rounded-full px-[11px] py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rf-gold ${
                  code === locale ? "bg-rf-ivory text-rf-ink" : "text-rf-muted hover:text-rf-ivory"
                }`}
              >
                {code.toUpperCase()}
              </a>
            ))}
          </div>
          <a href="#contact" className={`${goldPill} hidden lg:inline-flex`}>
            {h.bookConsultation}
          </a>
          <MobileMenu items={mobileItems} locale={locale} />
        </div>
      </div>
    </header>
  );
}
