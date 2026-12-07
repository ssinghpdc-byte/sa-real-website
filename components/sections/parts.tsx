/**
 * Small pieces every home section shares, styled in `./landing.css`.
 */
import type { ReactNode } from "react";

import { EXTERNAL_LINK_PROPS } from "@/lib/links";

/**
 * Centered section heading: the short accent rule, then an H2 whose second
 * half sits on its own line in the brand blue, then an optional intro.
 */
export function SectionHeading({
  eyebrow,
  heading,
  accent,
  intro,
}: {
  eyebrow?: string;
  heading: string;
  accent: string;
  intro?: string;
}) {
  return (
    <div className="lp-head">
      {eyebrow ? <div className="lp-head__eyebrow">{eyebrow}</div> : null}
      <h2>
        {heading} <span className="lp-accent">{accent}</span>
      </h2>
      {intro ? <p className="lp-head__intro">{intro}</p> : null}
    </div>
  );
}

/**
 * The big block CTA. A real `<a>` for the same reason as `components/ui/CtaLink`:
 * every CTA here navigates, and a `<button>` cannot.
 */
export function PrimaryCta({ href, block = false, children }: { href: string; block?: boolean; children: ReactNode }) {
  const isExternal = href.startsWith("http");
  return (
    <a href={href} className={block ? "lp-btn lp-btn--block" : "lp-btn"} {...(isExternal ? EXTERNAL_LINK_PROPS : {})}>
      {children}
      <ArrowIcon />
    </a>
  );
}

function ArrowIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Thin-line icon from a path `d`, in currentColor. */
export function LineIcon({ d, size = 26 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export const ICON_CHECK_CIRCLE = "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM8 12.5l2.6 2.6L16 9.6";
export const ICON_X_CIRCLE = "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM9 9l6 6M15 9l-6 6";
export const ICON_INFO = "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 11v5M12 8h.01";
export const ICON_CLOCK = "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 7v5l3 2";
export const ICON_HANDSHAKE = "M3 12l4-4 4 3 3-3 7 6-3 3M7 8l-4 4 6 6 3-2 3 2";
export const ICON_TAG = "M3 12V4h8l10 10-8 8L3 12zM7.5 7.5h.01";
export const ICON_DOWNLOAD = "M12 4v11M7 10l5 5 5-5M5 20h14";
export const ICON_CHART = "M4 20V10M10 20V5M16 20v-8M22 20H2";
