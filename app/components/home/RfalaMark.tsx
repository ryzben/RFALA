import styles from "./home.module.css";

/**
 * RFALA orbit mark from the home redesign: a gold core, two gold rings and a small ivory satellite
 * that circles the outer ring every 14 s (stopped under prefers-reduced-motion). Decorative: the
 * wordmark next to it carries the name.
 */
export function RfalaMark({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="16.5" fill="none" stroke="#C9A45C" strokeOpacity="0.5" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="9" fill="none" stroke="#C9A45C" strokeOpacity="0.25" strokeWidth="1" />
      <circle cx="20" cy="20" r="5" fill="#C9A45C" />
      <g className={styles.satellite}>
        <circle cx="20" cy="3.5" r="2.8" fill="#F7F5F0" />
      </g>
    </svg>
  );
}

/** "RFALA" with the R in gold. */
export function RfalaWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      <span className="text-rf-gold">R</span>FALA
    </span>
  );
}
