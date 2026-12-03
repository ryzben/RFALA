"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, ReactNode } from "react";
import styles from "./home.module.css";

export type Strength = { name: string; tag: string; line: string; proof: string };

type StrengthsRingProps = {
  /** The six strengths, clockwise from the top. */
  items: Strength[];
  /** Accessible name of the ring, e.g. "RFALA strengths". */
  label: string;
  /** Small word under "RFALA" in the core circle. */
  coreLabel: string;
  /** Label in front of the proof line in the preview card, e.g. "Proof:". */
  proofLabel: string;
  /** Where each strength links to. */
  href: string;
  /** Accessible names of the pause / play button. */
  pauseLabel: string;
  playLabel: string;
};

/** Time each strength stays active while the ring cycles on its own. */
const CYCLE_MS = 2000;

/** Node centres as percentages of the square ring, clockwise from the top (radius 200 in a 560 viewBox). */
const POSITIONS: ReadonlyArray<readonly [number, number]> = [
  [50, 14.29],
  [80.93, 32.14],
  [80.93, 67.86],
  [50, 85.71],
  [19.07, 67.86],
  [19.07, 32.14]
];

/** Spokes from the edge of the core to the edge of each node, in viewBox units: [x1, y1, x2, y2]. */
const SPOKES: ReadonlyArray<readonly [number, number, number, number]> = [
  [280, 222, 280, 160],
  [330.2, 251, 422, 198],
  [330.2, 309, 422, 362],
  [280, 338, 280, 444],
  [229.8, 309, 138, 362],
  [229.8, 251, 138, 198]
];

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

/** Thin line icons, in the same order as the strengths. */
const ICONS: ReactNode[] = [
  // Briefcase: Business Consulting
  <svg key="briefcase" {...iconProps}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></svg>,
  // Network: AI & Machine Learning
  <svg key="network" {...iconProps}><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /><path d="M7.6 7.2l2.8 3.6M16.4 7.2l-2.8 3.6M12 14v3" /></svg>,
  // Target: Tech & Product Advisory
  <svg key="target" {...iconProps}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></svg>,
  // Code: Product Build
  <svg key="code" {...iconProps}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>,
  // Trend: Growth & Marketing
  <svg key="trend" {...iconProps}><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg>,
  // Graduation cap: Learning
  <svg key="cap" {...iconProps}><path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /></svg>
];

/**
 * The hero's strengths ring: a core circle, six strengths on a slowly turning orbit, and a preview card
 * for the active strength.
 *
 * Behaviour (docs/design/home-redesign-brief.md, section 3):
 * - The active strength advances every 2 s. Server and first client render both start at the first
 *   strength, and the timer only starts in an effect, so the markup hydrates without mismatches.
 * - There is never more than one timer: `startCycle` always clears the previous one, and unmounting clears it.
 * - Hovering a strength, or focusing it from the keyboard, makes it active and pauses the cycle only for as
 *   long as the pointer is over it or the keyboard focus is on it. Mouse clicks do not count as keyboard
 *   focus (`:focus-visible`), so the cycle cannot stay paused after the pointer leaves.
 * - The pause button stops the cycle, the orbit and the pulses until it is pressed again; hover and focus
 *   still change the active strength while paused.
 * - prefers-reduced-motion: no auto-cycle, no orbit or pulses, and no pause button (nothing moves);
 *   hover and focus still change the active strength.
 * - The preview card is announced politely only when a person picks a strength, not on every automatic step.
 */
export function StrengthsRing({ items, label, coreLabel, proofLabel, href, pauseLabel, playLabel }: StrengthsRingProps) {
  const [active, setActive] = useState(0);
  const [userDriven, setUserDriven] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const timer = useRef<number | null>(null);
  const hovered = useRef(false);
  const keyboardFocused = useRef(false);
  const reducedMotion = useRef(false);
  const count = items.length;

  const stopCycle = useCallback(() => {
    if (timer.current !== null) {
      window.clearInterval(timer.current);
      timer.current = null;
    }
  }, []);

  const startCycle = useCallback(() => {
    stopCycle();
    if (reducedMotion.current || pausedRef.current || hovered.current || keyboardFocused.current) return;
    timer.current = window.setInterval(() => setActive((current) => (current + 1) % count), CYCLE_MS);
  }, [count, stopCycle]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = () => {
      reducedMotion.current = query.matches;
      startCycle();
    };
    applyPreference();
    query.addEventListener("change", applyPreference);
    return () => {
      query.removeEventListener("change", applyPreference);
      stopCycle();
    };
  }, [startCycle, stopCycle]);

  const engage = (index: number) => {
    stopCycle();
    setActive(index);
    setUserDriven(true);
  };

  const release = () => {
    if (hovered.current || keyboardFocused.current) return;
    setUserDriven(false);
    startCycle();
  };

  const onFocus = (index: number) => (event: FocusEvent<HTMLAnchorElement>) => {
    if (!event.currentTarget.matches(":focus-visible")) return;
    keyboardFocused.current = true;
    engage(index);
  };

  const onBlur = () => {
    if (!keyboardFocused.current) return;
    keyboardFocused.current = false;
    release();
  };

  const togglePaused = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    startCycle();
  };

  const current = items[active];

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-5">
      <div
        role="group"
        aria-label={label}
        className={`relative aspect-square w-full max-w-[560px] ${paused ? styles.paused : ""}`}
      >
        <svg viewBox="0 0 560 560" aria-hidden="true" focusable="false" className="absolute inset-0 size-full">
          <g className={styles.orbit}>
            <circle cx="280" cy="280" r="200" fill="none" stroke="#2A3346" strokeWidth="1" strokeDasharray="3 9" />
          </g>
          <circle cx="280" cy="280" r="130" fill="none" stroke="#1A2232" strokeWidth="1" />
          <g stroke="#3A4456" strokeWidth="1">
            {SPOKES.map(([x1, y1, x2, y2]) => (
              <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />
            ))}
          </g>
          <g fill="#C9A45C">
            {SPOKES.map(([x1, y1, x2, y2], index) => (
              <circle
                key={`${x1}-${y1}`}
                className={styles.pulse}
                cx={x1}
                cy={y1}
                r="3.5"
                style={{ "--dx": `${x2 - x1}px`, "--dy": `${y2 - y1}px`, "--delay": `${index * 0.5}s` } as CSSProperties}
              />
            ))}
          </g>
        </svg>

        <div className="absolute left-1/2 top-1/2 flex size-[84px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-full border-[1.5px] border-rf-gold bg-[radial-gradient(circle,#1C2333_0%,#111827_100%)] shadow-[0_0_60px_rgba(201,164,92,0.25)] sm:size-[116px]">
          <span className="text-base font-semibold tracking-[0.06em] sm:text-[22px]">
            <span className="text-rf-gold">R</span>FALA
          </span>
          <span className="text-[9px] tracking-[0.08em] text-rf-gold sm:text-[10px]">{coreLabel}</span>
        </div>

        {items.map((item, index) => {
          const on = index === active;
          const [left, top] = POSITIONS[index];
          return (
            <a
              key={item.name}
              href={href}
              className={`${styles.node} absolute flex flex-col items-center gap-1 rounded-lg text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rf-gold sm:gap-1.5`}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                transform: `translate(-50%, -50%) scale(${on ? 1.08 : 1})`,
                opacity: on ? 1 : 0.8
              }}
              onMouseEnter={() => {
                hovered.current = true;
                engage(index);
              }}
              onMouseLeave={() => {
                hovered.current = false;
                release();
              }}
              onFocus={onFocus(index)}
              onBlur={onBlur}
            >
              <span
                className={`${styles.nodeCircle} flex size-11 items-center justify-center rounded-full bg-[#111827] sm:size-[68px] [&>svg]:size-5 sm:[&>svg]:size-[26px] ${
                  on
                    ? "border-2 border-rf-gold text-rf-gold-light shadow-[0_0_40px_rgba(201,164,92,0.5)]"
                    : "border-[1.5px] border-[#4A5468] text-rf-ivory shadow-none"
                }`}
              >
                {ICONS[index]}
              </span>
              <span
                className={`${styles.nodeText} max-w-[92px] text-[11px] font-semibold leading-tight sm:max-w-none sm:whitespace-nowrap sm:text-sm ${
                  on ? "text-rf-gold-light" : "text-rf-ivory"
                }`}
              >
                {item.name}
              </span>
              <span className={`${styles.nodeText} hidden text-[11px] tracking-[0.08em] sm:block ${on ? "text-rf-gold" : "text-rf-muted"}`}>
                {item.tag}
              </span>
            </a>
          );
        })}

        <button
          type="button"
          onClick={togglePaused}
          aria-label={paused ? playLabel : pauseLabel}
          className="absolute bottom-0 right-0 flex size-9 items-center justify-center rounded-full border border-rf-line bg-rf-panel text-rf-muted transition-colors duration-300 hover:border-rf-gold hover:text-rf-gold focus-visible:border-rf-gold focus-visible:text-rf-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rf-gold motion-reduce:hidden"
        >
          {paused ? (
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true" focusable="false">
              <rect x="6.5" y="5" width="3.5" height="14" rx="1" />
              <rect x="14" y="5" width="3.5" height="14" rx="1" />
            </svg>
          )}
        </button>
      </div>

      <div
        aria-live={userDriven ? "polite" : "off"}
        aria-atomic="true"
        className="flex w-full max-w-[480px] items-center gap-4 rounded-[10px] border border-rf-line bg-rf-panel px-[22px] py-5"
      >
        <span aria-hidden="true" className="w-1 self-stretch rounded-sm bg-rf-gold" />
        <div className="flex flex-1 flex-col gap-1.5">
          <p className="m-0 flex flex-wrap items-baseline gap-x-2.5">
            <span className="text-base font-semibold">{current.name}</span>
            <span className="text-[11px] tracking-[0.08em] text-rf-subtle">{current.tag}</span>
          </p>
          <p className="m-0 text-sm leading-normal text-rf-muted">{current.line}</p>
          <p className="m-0 text-[13px] text-rf-gold">
            {proofLabel} {current.proof}
          </p>
        </div>
      </div>
    </div>
  );
}
