import Image from "next/image";
import type { ReactNode } from "react";
import { container, eyebrow, focusRing, goldButton, leaderPhotos, sectionTitle } from "./ui";

/** Opening section of an inner page: gold label, page title and intro, with optional buttons. */
export function PageIntro({ label, title, intro, children }: { label: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <section className={`${container} flex flex-col gap-6 pb-16 pt-14 sm:pb-20 sm:pt-20`}>
      <p className={`m-0 ${eyebrow} text-rf-gold`}>{label}</p>
      <h1 className="m-0 max-w-[900px] text-[40px] font-normal leading-[1.05] tracking-[-0.01em] sm:text-[60px]">{title}</h1>
      <p className="m-0 max-w-[680px] text-[19px] leading-[1.6] text-rf-muted">{intro}</p>
      {children ? <div className="mt-2 flex flex-wrap gap-3.5">{children}</div> : null}
    </section>
  );
}

/**
 * Link from a home-page teaser to its full page, e.g. "See all services". Text only, no arrow;
 * `tone` picks gold on the ink background or a darker gold on ivory.
 */
export function MoreLink({ href, label, tone = "ink" }: { href: string; label: string; tone?: "ink" | "ivory" }) {
  const colours =
    tone === "ink"
      ? "border-rf-gold/60 text-rf-gold hover:border-rf-gold hover:bg-rf-gold/[0.1] hover:text-rf-gold-light"
      : "border-rf-gold-deep/60 text-rf-gold-deep hover:border-rf-gold-deep hover:bg-rf-gold-deep/[0.08]";
  return (
    <a href={href} className={`self-start rounded-full border px-5 py-2.5 text-[15px] font-semibold transition-colors duration-300 ${colours} ${focusRing}`}>
      {label}
    </a>
  );
}

type ContactBandProps = {
  label: string;
  title: string;
  body: string;
  cta: string;
  /** Where the button goes: the localized /contact page. */
  ctaHref: string;
  /** Id of the heading, unique on the page. */
  headingId?: string;
};

/**
 * Ivory closing band: a button to the contact page (`ctaHref`, the localized /contact), the email address and the
 * phone number.
 */
export function ContactBand({ label, title, body, cta, ctaHref, headingId = "contact-title" }: ContactBandProps) {
  return (
    <section aria-labelledby={headingId} className="bg-rf-ivory text-rf-ink">
      <div className={`${container} flex flex-wrap items-end justify-between gap-12 py-20 sm:py-[104px]`}>
        <div className="min-w-0 flex-[1_1_520px]">
          <p className={`m-0 ${eyebrow} text-rf-gold-deep`}>{label}</p>
          <h2 id={headingId} className={`${sectionTitle} mb-4 mt-3`}>
            {title}
          </h2>
          <p className="m-0 max-w-[600px] text-[17px] leading-[1.6] text-rf-slate">{body}</p>
        </div>
        <div className="flex flex-col gap-3.5">
          <a
            href={ctaHref}
            className="rounded-md bg-rf-ink px-7 py-4 text-center text-[15px] font-semibold text-rf-ivory transition-colors duration-300 ease-out hover:bg-[#1A2232] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rf-ink"
          >
            {cta}
          </a>
          <p className="m-0 text-[15px] text-rf-slate">
            <a href="mailto:contact@rfala.com" className="hover:text-rf-ink hover:underline">
              contact@rfala.com
            </a>
            {" · "}
            <a href="tel:+19175822768" className="hover:text-rf-ink hover:underline">
              (917) 582-2768
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/** "Book a consultation" button; `href` is the localized /contact page. */
export function BookButton({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} className={goldButton}>
      {label}
    </a>
  );
}

type Leader = { name: string; initials: string; role: string };

/**
 * A leader's portrait in a 4:5 frame: the photo from `leaderPhotos` (alt text "name, role"), or the initials on a
 * dashed placeholder when there is no photo yet. `sizes` tells the browser how wide the frame is drawn.
 */
export function LeaderPortrait({ leader, index, sizes, priority = false }: { leader: Leader; index: number; sizes: string; priority?: boolean }) {
  const photo = leaderPhotos[index];
  if (!photo) {
    return (
      <div
        aria-hidden="true"
        className="flex aspect-[4/5] w-full items-center justify-center rounded-lg border border-dashed border-[#3A4456] bg-[#162033] text-[44px] text-rf-subtle"
      >
        {leader.initials}
      </div>
    );
  }
  return (
    <Image
      src={photo}
      alt={`${leader.name}, ${leader.role}`}
      width={800}
      height={1000}
      sizes={sizes}
      priority={priority}
      className="aspect-[4/5] h-auto w-full rounded-lg bg-[#162033] object-cover object-top"
    />
  );
}
