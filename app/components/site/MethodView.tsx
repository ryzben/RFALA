import { localizedPath } from "../siteNav";
import type { Locale, Messages } from "../siteNav";
import { BookButton, ContactBand, PageIntro } from "./sections";
import { SiteShell } from "./SiteShell";
import { container, eyebrow, sectionTitle } from "./ui";

/**
 * /how-we-work: the "Quality first" principle, the four steps in detail with what the client receives after each,
 * and the principles behind every decision. Step titles come from `home.method.steps`, the rest from `methodPage`.
 */
export function MethodView({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const h = t.home;
  const p = t.methodPage;

  return (
    <SiteShell dictionary={t} locale={locale} path="/how-we-work" current="method">
      <PageIntro label={p.label} title={h.method.title} intro={h.method.intro}>
        <BookButton label={h.bookConsultation} href={localizedPath(locale, "/contact")} />
      </PageIntro>

      {/* Quality first */}
      <section aria-labelledby="quality-title" className="border-y border-rf-rule bg-rf-deep">
        <div className={`${container} grid gap-8 py-16 sm:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16`}>
          <div>
            <p className={`m-0 ${eyebrow} text-rf-gold`}>{p.quality.label}</p>
            <h2 id="quality-title" className={`${sectionTitle} mt-3 text-rf-gold`}>
              {p.quality.title}
            </h2>
          </div>
          <div className="flex flex-col gap-5 border-l-2 border-rf-gold pl-6 sm:pl-8">
            {p.quality.body.map((paragraph) => (
              <p key={paragraph} className="m-0 text-[19px] leading-[1.6] text-rf-ivory">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* The four steps */}
      <section aria-labelledby="steps-title" className={`${container} flex flex-col gap-10 py-20 sm:py-24`}>
        <h2 id="steps-title" className={`m-0 ${eyebrow} font-normal text-rf-gold`}>
          {p.stepsLabel}
        </h2>
        <ol className="m-0 flex list-none flex-col p-0">
          {p.steps.map((step, index) => (
            <li key={h.method.steps[index].title} className="grid gap-4 border-t border-rf-rule py-9 sm:grid-cols-[120px_1fr] lg:grid-cols-[120px_5fr_4fr] lg:gap-10">
              <p className="m-0 text-[44px] leading-none text-rf-gold" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div className="flex flex-col gap-3">
                <h3 className="m-0 text-[28px] font-normal">{h.method.steps[index].title}</h3>
                <p className="m-0 text-[17px] leading-[1.65] text-rf-muted">{step.body}</p>
              </div>
              <p className="m-0 self-start rounded-[10px] border border-rf-line bg-rf-panel p-5 text-[15px] leading-[1.55] text-rf-ivory sm:col-start-2 lg:col-start-auto">
                <span className="text-rf-gold">{p.receiveLabel}</span> {step.receive}
              </p>
            </li>
          ))}
        </ol>
        <p className="m-0 max-w-[720px] border-t border-rf-rule pt-8 text-[15px] leading-[1.6] text-rf-subtle">{p.note}</p>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles-title" className="border-t border-rf-rule bg-rf-deep">
        <div className={`${container} flex flex-col gap-11 py-20 sm:py-24`}>
          <div>
            <p className={`m-0 ${eyebrow} text-rf-gold`}>{p.principles.label}</p>
            <h2 id="principles-title" className={`${sectionTitle} mt-3`}>
              {p.principles.title}
            </h2>
          </div>
          <ul className="m-0 grid list-none grid-cols-1 gap-7 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {p.principles.items.map((item) => (
              <li key={item.title} className="border-t border-rf-gold pt-5">
                <h3 className="m-0 text-xl font-semibold">{item.title}</h3>
                <p className="m-0 mt-2.5 text-[15px] leading-[1.6] text-rf-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand label={t.contactBand.label} title={t.contactBand.title} body={t.contactBand.body} cta={h.bookConsultation} ctaHref={localizedPath(locale, "/contact")} />
    </SiteShell>
  );
}
