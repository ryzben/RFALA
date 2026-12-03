import type { ReactNode } from "react";
import { RootDocument, siteMetadata } from "../lib/rootDocument";

/** Root layout for English pages: renders <html lang="en">. French pages have their own in app/fr/layout.tsx. */
export const metadata = siteMetadata("en");

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
