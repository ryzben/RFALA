"use client";

import { useEffect } from "react";
import { localizedPath } from "../siteNav";
import type { Locale } from "../siteNav";
import { legacyHashPaths } from "./ui";

/**
 * The home page used to be one long page with sections at /#services, /#ecosystem, /#method, /#leadership and
 * /#contact. Each section is now its own page. Servers never see the part after "#", so a redirect in next.config
 * cannot catch these: this component, rendered on the home page only, replaces the URL with the matching page
 * (keeping the language) on load and whenever the hash changes. It renders nothing.
 */
export function LegacyHashRedirect({ locale }: { locale: Locale }) {
  useEffect(() => {
    const redirect = () => {
      const target = legacyHashPaths[window.location.hash.slice(1).toLowerCase()];
      if (target) window.location.replace(localizedPath(locale, target));
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [locale]);

  return null;
}
