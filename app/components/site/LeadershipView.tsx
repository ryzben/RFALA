import { localizedPath } from "../siteNav";
import type { Locale, Messages } from "../siteNav";
import { ContactBand, LeaderPortrait, PageIntro } from "./sections";
import { SiteShell } from "./SiteShell";
import { container } from "./ui";

/**
 * /leadership: the four leaders as cards (photo, or the initials placeholder while there is none; name; role; bio from
 * `leaders`). Four in one row on desktop (lg), two on tablets (sm), one on phones.
 */
export function LeadershipView({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const h = t.home;

  return (
    <SiteShell dictionary={t} locale={locale} path="/leadership" current="leadership">
      <PageIntro label={h.leadership.label} title={h.leadership.title} intro={t.leadershipPage.intro} />

      <ul className={`${container} m-0 grid list-none grid-cols-1 gap-x-7 gap-y-12 pb-20 sm:grid-cols-2 sm:pb-24 lg:grid-cols-4`}>
        {t.leaders.map((leader, index) => (
          <li key={leader.name} className="flex flex-col gap-5 border-t border-rf-rule pt-8">
            <div className="w-full max-w-[360px] sm:max-w-none">
              <LeaderPortrait
                leader={leader}
                index={index}
                sizes="(min-width: 1280px) 280px, (min-width: 1024px) 22vw, (min-width: 640px) 45vw, 360px"
                priority
              />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="m-0 text-[26px] font-normal leading-tight">{leader.name}</h2>
              <p className="m-0 text-[15px] text-rf-gold">{leader.role}</p>
              {leader.bio.map((paragraph) => (
                <p key={paragraph} className="m-0 text-base leading-[1.65] text-rf-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <ContactBand
        label={t.contactBand.label}
        title={t.contactBand.title}
        body={t.contactBand.body}
        cta={h.bookConsultation}
        ctaHref={localizedPath(locale, "/contact")}
      />
    </SiteShell>
  );
}
