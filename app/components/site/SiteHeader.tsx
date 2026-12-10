import { MobileMenu } from "../MobileMenu";
import { advisoryPath, localizedPath, productsMobileItem, productsNav, studioMobileItem } from "../siteNav";
import type { Locale, Messages } from "../siteNav";
import { RfalaMark, RfalaWordmark } from "./RfalaMark";
import { MobileContactActions, WhatsAppIconLink } from "./WhatsApp";
import { focusRing, sitePages } from "./ui";
import type { SitePageKey } from "./ui";

const goldPill = `items-center justify-center rounded-full bg-rf-gold px-5 py-[11px] text-sm font-semibold text-rf-ink transition-colors duration-300 ease-out hover:bg-rf-gold-light ${focusRing}`;

/** "Book a consultation" while the contact page is open: ivory, like the highlighted menu entry. */
const activePill = `items-center justify-center rounded-full bg-rf-ivory px-5 py-[11px] text-sm font-semibold text-rf-ink ${focusRing}`;

const navLink =`rounded-full px-3 py-[9px] text-sm font-medium transition-colors duration-[250ms] ease-out xl:px-[18px] ${focusRing}`;

type SiteHeaderProps = {
  dictionary: Messages;
  locale: Locale;
  /** English path of the current page, used by the language switch to stay on the same page. */
  path: string;
  /** Menu entry to highlight ("contact" highlights "Book a consultation"); none on the home page. */
  current?: SitePageKey;
};

/**
 * Sticky header of the new design (docs/design/home-redesign-brief.md, section 2): orbit logo and wordmark,
 * the four pages in one pill bar with the current page highlighted, the EN / FR switch, the WhatsApp button and "Book a consultation",
 * which opens the contact page.
 * Below 1024 px the menu collapses into the site's mobile menu, which also lists the other pages and marks the current one.
 */
export function SiteHeader({ dictionary, locale, path, current }: SiteHeaderProps) {
  const t = dictionary;
  const h = t.home;
  const contactHref = localizedPath(locale, "/contact");
  const pages = sitePages.map((page) => ({ key: page.key, href: localizedPath(locale, page.path), label: h.nav[page.key] }));
  const mobileItems = [
    ...pages.map(({ key, href, label }) => ({ href, label, current: key === current })),
    { href: localizedPath(locale, advisoryPath), label: t.nav.capabilitiesMenu.advisory },
    productsMobileItem(productsNav(t, locale)),
    studioMobileItem(t),
    { href: contactHref, label: t.nav.contact, current: current === "contact" }
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-[#1A2232] bg-[rgba(11,18,32,0.82)] backdrop-blur-[14px]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-5 py-4 sm:px-10">
        {/* Named by its visible text ("RFALA" and the tagline), so voice-control users can say what they see (WCAG 2.5.3). */}
        <a href={localizedPath(locale, "/")} className={`flex items-center gap-3 rounded-md ${focusRing}`}>
          <RfalaMark />
          <span className="flex flex-col leading-none">
            <RfalaWordmark className="text-[25px] font-semibold tracking-[0.05em] text-rf-ivory" />
            <span className="mt-[5px] text-[11.5px] tracking-[0.01em] text-rf-subtle">{h.brandTagline}</span>
          </span>
        </a>

        <nav aria-label={h.nav.label} className="hidden gap-0.5 rounded-full border border-rf-line bg-[rgba(18,26,42,0.7)] p-[5px] lg:flex">
          {pages.map((page) => {
            const active = page.key === current;
            return (
              <a
                key={page.key}
                href={page.href}
                aria-current={active ? "page" : undefined}
                className={`${navLink} ${
                  active ? "bg-rf-ivory text-rf-ink" : "text-rf-gold hover:bg-rf-gold/[0.14] hover:text-rf-gold-light"
                }`}
              >
                {page.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3.5">
          <div role="group" aria-label={h.nav.language} className="flex rounded-full border border-rf-line p-[3px] text-[12.5px] font-semibold">
            {(["en", "fr"] as const).map((code) => (
              <a
                key={code}
                href={localizedPath(code, path)}
                hrefLang={code}
                lang={code}
                aria-current={code === locale ? "page" : undefined}
                className={`rounded-full px-[11px] py-1.5 ${focusRing} ${
                  code === locale ? "bg-rf-ivory text-rf-ink" : "text-rf-muted hover:text-rf-ivory"
                }`}
              >
                {code.toUpperCase()}
              </a>
            ))}
          </div>
          <WhatsAppIconLink strings={h.whatsapp} newTab={t.nav.productsMenu.newTab} className="hidden lg:inline-flex" />
          <a
            href={contactHref}
            aria-current={current === "contact" ? "page" : undefined}
            className={`${current === "contact" ? activePill : goldPill} hidden lg:inline-flex`}
          >
            {h.bookConsultation}
          </a>
          <MobileMenu
            items={mobileItems}
            locale={locale}
            actions={
              <MobileContactActions
                contactHref={contactHref}
                bookLabel={h.bookConsultation}
                strings={h.whatsapp}
                newTab={t.nav.productsMenu.newTab}
                contactCurrent={current === "contact"}
              />
            }
          />
        </div>
      </div>
    </header>
  );
}
