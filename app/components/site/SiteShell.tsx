import type { ReactNode } from "react";
import { localizedPath } from "../siteNav";
import type { Locale, Messages } from "../siteNav";
import { SiteHeader } from "./SiteHeader";
import { container, focusRing } from "./ui";
import type { SitePageKey } from "./ui";

type SiteShellProps = {
  dictionary: Messages;
  locale: Locale;
  /** English path of the page, e.g. "/services". */
  path: string;
  current?: SitePageKey;
  children: ReactNode;
};

/** Page frame of the new design: ink background, Times New Roman, the sticky header and the footer. */
export function SiteShell({ dictionary, locale, path, current, children }: SiteShellProps) {
  const t = dictionary;

  return (
    <div className="min-h-screen bg-rf-ink font-times text-rf-ivory">
      <SiteHeader dictionary={t} locale={locale} path={path} current={current} />
      <main>{children}</main>
      <footer className={`${container} py-9 text-[13px] text-rf-subtle`}>
        <div className="flex flex-wrap justify-between gap-4">
          <p className="m-0">{t.home.footer.copyright}</p>
          <p className="m-0">{t.ecosystem.items.map((item) => item.name).join(" · ")}</p>
          <p className="m-0 flex gap-4">
            <a href={localizedPath(locale, "/contact")} className={`rounded-sm hover:text-rf-gold ${focusRing}`}>
              {t.footer.contact}
            </a>
            <a href={localizedPath(locale, "/privacy")} className={`rounded-sm hover:text-rf-gold ${focusRing}`}>
              {t.footer.privacy}
            </a>
          </p>
        </div>
        {/* Legal note on the trade names, under the footer row. */}
        <p className="m-0 mt-4 text-xs leading-[1.6]">{t.footer.tradeNames}</p>
      </footer>
    </div>
  );
}
