import type { ReactNode } from "react";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false
};

/** Thin line icons for the six strengths, in the same order as `home.ring.items`. Decorative. */
export const STRENGTH_ICONS: ReactNode[] = [
  // Briefcase: Business Consulting
  <svg key="briefcase" {...iconProps}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></svg>,
  // Network: AI & Machine Learning
  <svg key="network" {...iconProps}><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /><path d="M7.6 7.2l2.8 3.6M16.4 7.2l-2.8 3.6M12 14v3" /></svg>,
  // Target: Tech & Product Advisory
  <svg key="target" {...iconProps}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></svg>,
  // Code: Software Development
  <svg key="code" {...iconProps}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>,
  // Trend: Growth & Marketing
  <svg key="trend" {...iconProps}><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg>,
  // Graduation cap: Learning
  <svg key="cap" {...iconProps}><path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /></svg>
];
