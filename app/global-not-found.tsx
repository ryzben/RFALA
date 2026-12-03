import type { Metadata } from "next";
import { RootDocument } from "./lib/rootDocument";

/*
 * 404 page for any unknown URL. The site has two root layouts (app/(en)/layout.tsx and app/fr/layout.tsx),
 * so there is no single layout to wrap a not-found page; this file renders the whole document itself.
 * The URL may be English or French, so the page says both.
 */

export const metadata: Metadata = {
  title: "RFALA | Page not found",
  robots: { index: false }
};

const link =
  "rounded-full border border-rf-line px-5 py-2.5 text-sm text-rf-ivory transition-colors hover:border-rf-gold hover:text-rf-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rf-gold";

export default function GlobalNotFound() {
  return (
    <RootDocument lang="en">
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-rf-ink px-6 text-center font-times text-rf-ivory">
        <p className="text-sm tracking-[0.2em] text-rf-gold">404</p>
        <h1 className="text-4xl">Page not found</h1>
        <p lang="fr" className="text-xl text-rf-muted">
          Page introuvable
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/" className={link}>
            RFALA home
          </a>
          <a href="/fr" lang="fr" hrefLang="fr" className={link}>
            Accueil en français
          </a>
        </div>
      </main>
    </RootDocument>
  );
}
