import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  Code2,
  Compass,
  Droplets,
  GraduationCap,
  Network,
  Palette,
  Rocket,
  SearchCheck,
  Sparkles
} from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";
import type { EcosystemAccentKey } from "./ProductsShowcase";
import { whatsappHref } from "../lib/contact";
import { capabilitiesMobileItem, capabilitiesNav, localizedPath, productsMobileItem, productsNav, studioMobileItem, wateragentUrl } from "./siteNav";
import { SocialLinks, StudioNavLink } from "./ExternalLinks";
import type { Locale, Messages } from "./siteNav";
type PageKind = "about" | "institute" | "vision";

/** Index-aligned with `ecosystem.items` in the messages; keep both in the same order. */
export const ecosystemAssets: {
  href: string;
  logo: string;
  logoClassName: string;
  icon: typeof Droplets;
  showcased?: boolean;
  accent?: EcosystemAccentKey;
}[] = [
  {
    href: wateragentUrl,
    logo: "/assets/logos/wateragent.svg",
    logoClassName: "bg-white",
    icon: Droplets,
    showcased: true,
    accent: "wateragent"
  },
  {
    href: "https://maroclist.com",
    logo: "/assets/logos/maroclist-logo2.jpg",
    logoClassName: "bg-white",
    icon: Building2
  },
  {
    href: "https://islamicschoolreview.com",
    logo: "/assets/logos/islamic-school-review.svg",
    logoClassName: "bg-white",
    icon: SearchCheck
  },
  {
    href: "/institute",
    logo: "/assets/logos/rfala-institute.svg",
    logoClassName: "bg-ink",
    icon: GraduationCap
  },
  {
    href: "https://studio.rfala.com",
    logo: "/assets/logos/rfala-studio.svg",
    logoClassName: "border-studio-ink bg-studio-ink",
    icon: Palette,
    accent: "studio"
  }
];

const instituteAssets = [
  BrainCircuit,
  Network,
  Code2,
  Rocket,
  GraduationCap,
  Compass
];

const learningPlatforms = [
  { name: "MIT Open Learning", logo: "/assets/logos/mit-open-learning.svg" },
  { name: "Harvard Online", logo: "/assets/logos/harvard-online.svg" },
  { name: "Coursera", logo: "/assets/logos/coursera.svg" },
  { name: "edX", logo: "/assets/logos/edx.svg" }
];

export function Header({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;
  const products = productsNav(t, locale);
  const capabilities = capabilitiesNav(t, locale);
  const navItems = [
    { href: localizedPath(locale, "/about"), label: t.nav.about },
    { href: localizedPath(locale, "/ecosystem"), label: t.nav.ecosystem },
    { href: localizedPath(locale, "/institute"), label: t.nav.institute },
    productsMobileItem(products),
    capabilitiesMobileItem(capabilities),
    studioMobileItem(t),
    { href: localizedPath(locale, "/vision"), label: t.nav.vision },
    { href: localizedPath(locale, "/contact"), label: t.nav.contact }
  ];

  return (
    <header className="relative z-40 border-b border-white/10 bg-black text-white backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 w-[min(1180px,calc(100%-32px))] items-center justify-between">
        <Link href={localizedPath(locale, "/")} className="flex items-center gap-3 font-extrabold" aria-label="RFALA home">
          <img src="/assets/logos/rfala-logo.png" alt="RFALA" className="h-14 w-52 object-contain sm:h-16 sm:w-60" />
        </Link>
        <div className="hidden items-center gap-5 whitespace-nowrap text-sm font-bold text-white/80 lg:flex xl:gap-7">
          <Link href={localizedPath(locale, "/about")} className="transition hover:text-mint">{t.nav.about}</Link>
          <Link href={localizedPath(locale, "/ecosystem")} className="transition hover:text-mint">{t.nav.ecosystem}</Link>
          <Link href={localizedPath(locale, "/institute")} className="transition hover:text-mint">{t.nav.institute}</Link>
          <NavDropdown nav={products} />
          <NavDropdown nav={capabilities} />
          <StudioNavLink dictionary={t} />
          <Link href={localizedPath(locale, "/vision")} className="transition hover:text-mint">{t.nav.vision}</Link>
          <Link href={localizedPath(locale, "/contact")} className="transition hover:text-mint">{t.nav.contact}</Link>
          <LanguageSwitcher locale={locale} />
        </div>
        <MobileMenu items={navItems} locale={locale} />
      </nav>
    </header>
  );
}

function PageHero({ dictionary, locale, kind }: { dictionary: Messages; locale: Locale; kind: Exclude<PageKind, "about"> }) {
  const t = dictionary;
  const page = t.pages[kind];

  return (
    <section className="relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_18%,rgba(47,178,132,0.24),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(109,200,255,0.18),transparent_26%),linear-gradient(135deg,#071426_0%,#102c3b_54%,#0f172a_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-10 lg:grid-cols-[1fr_.72fr] lg:items-end">
        <div>
          <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.24em] text-mint">{page.label}</p>
          <h1 className="max-w-5xl text-5xl font-black leading-[0.96] tracking-tight sm:text-7xl">{page.title}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">{page.description}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link href={localizedPath(locale, "/contact")} className="inline-flex items-center justify-center gap-2 rounded-xl bg-mint px-6 py-4 text-sm font-black text-ink shadow-glow transition hover:-translate-y-0.5 hover:bg-white">
              {t.pages.common.contact}
              <ArrowRight className="size-5" />
            </Link>
            <Link href={localizedPath(locale, "/")} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:border-mint hover:text-mint">
              {t.pages.common.backHome}
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-5 shadow-[0_24px_90px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-emerald">{t.pages.common.strategicFocus}</p>
          <div className="mt-5 grid gap-3">
            {"highlights" in page ? page.highlights.map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-4">
                <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-emerald to-gold text-xs font-black text-ink">0{index + 1}</span>
                <span className="font-extrabold text-slate-100">{item}</span>
              </div>
            )) : null}
            {"pillars" in page ? page.pillars.map((item, index) => (
              <div key={item.title} className="rounded-xl border border-white/10 bg-slate-950/50 p-4">
                <div className="mb-2 flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-emerald to-gold text-xs font-black text-ink">0{index + 1}</span>
                  <h2 className="font-black text-white">{item.title}</h2>
                </div>
                <p className="text-sm leading-6 text-slate-400">{item.description}</p>
              </div>
            )) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ dictionary, locale }: { dictionary: Messages; locale: Locale }) {
  const t = dictionary;

  return (
    <footer className="border-t border-white/10 bg-black py-12 text-white">
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <Link href={localizedPath(locale, "/")} className="mb-5 flex items-center gap-3 font-extrabold">
            <img src="/assets/logos/rfala-logo.png" alt="RFALA" className="h-14 w-52 object-contain" />
          </Link>
          <p className="max-w-md text-slate-400">{t.footer.description}</p>
        </div>
        <div>
          <h3 className="mb-4 font-black">{t.footer.quickLinks}</h3>
          <div className="grid gap-2 text-slate-400">
            <Link href={localizedPath(locale, "/")} className="hover:text-mint">{t.nav.home}</Link>
            <Link href={localizedPath(locale, "/about")} className="hover:text-mint">{t.nav.about}</Link>
            <Link href={localizedPath(locale, "/ecosystem")} className="hover:text-mint">{t.nav.ecosystem}</Link>
            <Link href={localizedPath(locale, "/institute")} className="hover:text-mint">{t.nav.institute}</Link>
            <Link href={localizedPath(locale, "/products")} className="hover:text-mint">{t.nav.products}</Link>
            <Link href={localizedPath(locale, "/services")} className="hover:text-mint">{t.nav.services}</Link>
            <Link href={localizedPath(locale, "/vision")} className="hover:text-mint">{t.nav.vision}</Link>
            <Link href={localizedPath(locale, "/contact")} className="hover:text-mint">{t.footer.contact}</Link>
            <Link href={localizedPath(locale, "/privacy")} className="hover:text-mint">{t.footer.privacy}</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-black">{t.footer.connect}</h3>
          <div className="grid gap-2 text-slate-400">
            <a href="mailto:contact@rfala.com" className="hover:text-mint">contact@rfala.com</a>
            <a href="tel:+19175822768" className="hover:text-mint">{t.contact.phone}</a>
            <a href={whatsappHref(t.contact.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="rounded-sm hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">
              {t.contact.whatsappLabel}
              <span className="sr-only"> ({t.nav.productsMenu.newTab})</span>
            </a>
            <SocialLinks dictionary={t} />
            <p className="pt-4 text-sm">{t.footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

const teamMembers = [
  { name: "Dr. Abdellah", role: "Founder", description: "Visionary behind RFALA. Leading the ecosystem strategy, partnerships, and long-term direction since ryztech.com in 2006.", initials: "AB", gradient: "from-emerald to-sky" },
  { name: "Dr. Houda", role: "VP Customer Satisfaction", description: "Ensures every client, partner, and community member has an exceptional experience across all RFALA initiatives.", initials: "HO", gradient: "from-sky to-mint" },
  { name: "Ilyass", role: "Digital Marketing Director", description: "Leads RFALA's digital marketing strategy, brand growth, and online presence across all platforms and initiatives.", initials: "IL", gradient: "from-gold to-emerald" },
  { name: "Rayan", role: "IT Director", description: "Drives the technical architecture and engineering across RFALA's platforms, products, and digital infrastructure.", initials: "RA", gradient: "from-sky to-emerald" }
];

function AboutBody({ dictionary }: { dictionary: Messages }) {
  const t = dictionary;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink py-24 text-white">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_16%,rgba(47,178,132,0.22),transparent_28%),radial-gradient(circle_at_82%_20%,rgba(109,200,255,0.16),transparent_26%),linear-gradient(135deg,#071426_0%,#102c3b_52%,#0f172a_100%)]" />
        <div className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="mx-auto grid w-[min(1120px,calc(100%-32px))] gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-mint">{t.about.label}</p>
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">{t.about.title}</h1>
          </div>
          <div className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.08] p-6 text-lg leading-8 text-slate-300 shadow-[0_24px_90px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:p-8">
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={paragraph} className={index === t.about.paragraphs.length - 1 ? "font-extrabold text-white" : undefined}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto w-[min(1120px,calc(100%-32px))]">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-emerald">The Team</p>
          <h2 className="mb-4 text-4xl font-black leading-tight tracking-tight text-ink sm:text-5xl">People behind RFALA</h2>
          <p className="mb-14 max-w-2xl text-lg leading-8 text-slate-600">A small, focused team with over 20 years of combined experience in technology, business, and digital innovation.</p>
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {teamMembers.map((member) => (
              <div key={member.name} className="group rounded-xl border border-slate-200 bg-slate-50 p-8 transition hover:border-emerald/40 hover:bg-white hover:shadow-lg">
                <div className={`mb-6 grid size-16 place-items-center rounded-xl bg-gradient-to-br ${member.gradient} text-xl font-black text-white shadow-sm`}>
                  {member.initials}
                </div>
                <h3 className="text-xl font-black text-ink">{member.name}</h3>
                <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald">{member.role}</p>
                <p className="leading-7 text-slate-600">{member.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-xl border border-slate-200 bg-slate-50 p-8 sm:p-10">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-emerald">Leadership & Industry Experience</p>
            <h3 className="mb-4 text-2xl font-black leading-tight tracking-tight text-ink sm:text-3xl">Grounded in real-world enterprise experience</h3>
            <p className="max-w-3xl text-lg leading-8 text-slate-600">RFALA's founder and co-founder bring hands-on professional consulting and enterprise experience across the Government, Healthcare, Financial Services, and Manufacturing sectors. Years spent working inside large organizations taught us how businesses actually adopt technology, and where AI initiatives succeed or stall. That real-world exposure shapes everything RFALA builds: practical, industry-ready AI solutions designed for how organizations really operate.</p>
          </div>
        </div>
      </section>
    </>
  );
}

function InstituteBody({ dictionary }: { dictionary: Messages }) {
  const t = dictionary;

  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 text-white">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_20%,rgba(47,178,132,0.24),transparent_30%),radial-gradient(circle_at_82%_24%,rgba(109,200,255,0.18),transparent_28%),linear-gradient(135deg,#071426_0%,#081827_48%,#06111f_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(114,223,189,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(109,200,255,.08)_1px,transparent_1px)] [background-size:64px_64px]" />
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-8 lg:grid-cols-2 lg:items-start">
        <div>
          <div className="mb-6 flex h-24 w-full max-w-sm items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-ink p-4 shadow-[0_0_40px_rgba(47,178,132,0.14)]">
            <img src="/assets/logos/rfala-institute.svg" alt="RFALA Institute logo" className="max-h-16 max-w-full object-contain" />
          </div>
          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">{t.institute.title}</h1>
          <div className="mt-6 space-y-5 text-lg leading-8 text-slate-300">
            {t.institute.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <p className="mt-6 rounded-xl border border-mint/20 bg-mint/10 p-5 font-bold leading-7 text-slate-100">{t.institute.human}</p>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.08] p-5 shadow-soft backdrop-blur-2xl">
          <div className="mb-5 rounded-xl border border-white/10 bg-white/[0.06] p-4">
            <p className="mb-3 text-[0.68rem] font-black uppercase tracking-[0.18em] text-white/45">{t.institute.resources}</p>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {learningPlatforms.map((platform) => (
                <div key={platform.name} className="group flex h-20 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-3 shadow-sm grayscale transition hover:-translate-y-0.5 hover:border-mint/50 hover:shadow-soft hover:grayscale-0">
                  <img src={platform.logo} alt={`${platform.name} logo`} className="max-h-12 max-w-full object-contain opacity-75 transition group-hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>
          <div className="mb-5 flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald">{t.institute.dashboardLabel}</p>
              <h2 className="mt-1 text-2xl font-black">{t.institute.dashboardTitle}</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-mint/20 bg-mint/10 px-3 py-2 text-sm font-extrabold text-mint">
              <Network className="size-4" /> {t.institute.humanAi}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.institute.items.map((item, index) => {
              const Icon = instituteAssets[index] ?? Sparkles;
              return (
                <article key={item} className="rounded-lg border border-white/10 bg-white/[0.07] p-4 transition hover:border-mint/40 hover:bg-white/[0.1]">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-emerald to-sky text-xs font-black text-ink">0{index + 1}</span>
                    <Icon className="size-5 text-mint" />
                  </div>
                  <h3 className="text-sm font-extrabold text-white">{item}</h3>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function VisionBody({ dictionary }: { dictionary: Messages }) {
  const t = dictionary;

  return (
    <section className="relative isolate bg-ink py-24 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_40%,rgba(47,178,132,0.25),transparent_30%),radial-gradient(circle_at_80%_60%,rgba(215,168,71,0.18),transparent_30%)]" />
      <div className="mx-auto w-[min(980px,calc(100%-32px))] text-center">
        <Compass className="mx-auto mb-6 size-12 text-mint" />
        <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">{t.vision.title}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">{t.vision.description}</p>
      </div>
    </section>
  );
}

export function ContentPage({ dictionary, locale, kind }: { dictionary: Messages; locale: Locale; kind: PageKind }) {
  return (
    <main className="min-h-screen bg-ink text-white">
      <Header dictionary={dictionary} locale={locale} />
      {kind === "about" ? <AboutBody dictionary={dictionary} /> : null}
      {kind === "institute" ? <InstituteBody dictionary={dictionary} /> : null}
      {kind === "vision" ? <VisionBody dictionary={dictionary} /> : null}
      <Footer dictionary={dictionary} locale={locale} />
    </main>
  );
}
