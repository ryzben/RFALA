import type { Locale, Messages } from "../siteNav";
import { ContactBand, LeaderPortrait, PageIntro } from "./sections";
import { SiteShell } from "./SiteShell";
import { container } from "./ui";

/** /leadership: the four leaders, each with photo (or initials placeholder), role and full bio from `leaders`. */
export function LeadershipView({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const h = t.home;

  return (
    <SiteShell dictionary={t} locale={locale} path="/leadership" current="leadership">
      <PageIntro label={h.leadership.label} title={h.leadership.title} intro={t.leadershipPage.intro} />

      <ul className={`${container} m-0 flex list-none flex-col pb-20 sm:pb-24`}>
        {t.leaders.map((leader, index) => (
          <li key={leader.name} className="grid gap-8 border-t border-rf-rule py-12 sm:grid-cols-[minmax(0,240px)_1fr] sm:gap-12 lg:grid-cols-[300px_1fr] lg:gap-16">
            <div className="max-w-[300px]">
              <LeaderPortrait leader={leader} index={index} sizes="(min-width: 1024px) 300px, (min-width: 640px) 240px, 300px" priority={index === 0} />
            </div>
            <div className="flex max-w-[680px] flex-col gap-4">
              <h2 className="m-0 text-[32px] font-normal leading-tight">{leader.name}</h2>
              <p className="m-0 text-[15px] text-rf-gold">{leader.role}</p>
              {leader.bio.map((paragraph) => (
                <p key={paragraph} className="m-0 text-[17px] leading-[1.65] text-rf-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <ContactBand label={t.contactBand.label} title={t.contactBand.title} body={t.contactBand.body} cta={h.bookConsultation} />
    </SiteShell>
  );
}
