import type { ReactNode } from "react";
import { RootDocument, siteMetadata } from "../lib/rootDocument";

/** Root layout for French pages (/fr/...): renders <html lang="fr">. */
export const metadata = siteMetadata("fr");

export default function FrenchRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootDocument lang="fr">{children}</RootDocument>;
}
