/**
 * Ported from the Claude Design project "Sandeep Real Estate Design System"
 * (736a4f38-a3bb-4d16-988c-9c0afb2ccfa0), source: components/sections/DarkFeatureBand.jsx
 *
 * Enforced contract (from that project's _adherence.oxlintrc.json — no
 * .prompt.md was fetchable in this environment, see report):
 * - Declared props only: tone, eyebrow, heading, body, children, rounded
 *   (plus key/ref/className/style/children).
 * - tone must be one of 'green' | 'navy' | 'black'.
 *
 * Design-system law: 22px radius on an inset band; square (0) when it runs
 * full-bleed. This is one of the system's dark product bands — content
 * inside stays on the --text-on-dark / --text-on-dark-muted scale.
 */

import type { CSSProperties, ReactNode } from "react";

export type DarkFeatureBandTone = "green" | "navy" | "black";

export type DarkFeatureBandProps = {
  tone?: DarkFeatureBandTone;
  eyebrow?: ReactNode;
  heading?: ReactNode;
  body?: ReactNode;
  children?: ReactNode;
  rounded?: boolean;
};

export function DarkFeatureBand({ tone = "green", eyebrow, heading, body, children, rounded = true }: DarkFeatureBandProps) {
  const backgrounds: Record<DarkFeatureBandTone, string> = {
    green: "var(--surface-band-green)",
    navy: "var(--surface-band-navy)",
    black: "var(--surface-inverse)",
  };

  const sectionStyle: CSSProperties = {
    background: backgrounds[tone],
    color: "var(--text-on-dark)",
    // 22px on an inset band; square when it runs full-bleed.
    borderRadius: rounded ? "var(--radius-lg)" : "0",
    padding: "80px",
    fontFamily: "var(--font-body)",
  };

  const eyebrowStyle: CSSProperties = {
    fontFamily: "var(--font-mono)",
    fontSize: "var(--text-mono-label)",
    letterSpacing: "var(--tracking-overline)",
    textTransform: "uppercase",
    color: "var(--text-on-dark-muted)",
    marginBottom: "24px",
  };

  const headingStyle: CSSProperties = {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-section)",
    fontWeight: "var(--weight-regular)",
    lineHeight: "var(--leading-tight)",
    letterSpacing: "var(--tracking-section)",
    color: "var(--text-on-dark)",
    maxWidth: "20ch",
    margin: 0,
  };

  const bodyStyle: CSSProperties = {
    fontSize: "var(--text-body-lg)",
    lineHeight: "var(--leading-normal)",
    color: "var(--text-on-dark-muted)",
    maxWidth: "60ch",
    marginTop: "24px",
  };

  return (
    <section className="sre-band" style={sectionStyle}>
      {eyebrow && <div style={eyebrowStyle}>{eyebrow}</div>}

      {heading && <h3 style={headingStyle}>{heading}</h3>}

      {body && <p style={bodyStyle}>{body}</p>}

      {children && <div style={{ marginTop: "56px" }}>{children}</div>}
    </section>
  );
}
