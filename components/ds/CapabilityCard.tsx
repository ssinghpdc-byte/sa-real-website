"use client";

/**
 * Ported from the Claude Design project "Sandeep Real Estate Design System"
 * (736a4f38-a3bb-4d16-988c-9c0afb2ccfa0), source: components/sections/CapabilityCard.jsx
 *
 * Enforced contract (from that project's _adherence.oxlintrc.json — no
 * .prompt.md was fetchable in this environment, see report):
 * - Declared props only: icon, heading, body, linkLabel, href, onDark
 *   (plus key/ref/className/style/children).
 *
 * Design-system law: capability blocks are unframed by default — a top
 * rule, not a box. Icon should be a thin-line geometric illustration
 * (1.5px stroke, currentColor), not a filled icon.
 */

import type { CSSProperties, ReactNode } from "react";
import { useState } from "react";

export type CapabilityCardProps = {
  icon?: ReactNode;
  heading?: ReactNode;
  body?: ReactNode;
  linkLabel?: ReactNode;
  href?: string;
  onDark?: boolean;
};

export function CapabilityCard({ icon, heading, body, linkLabel, href = "#", onDark = false }: CapabilityCardProps) {
  const [hovered, setHovered] = useState(false);

  const wrapperStyle: CSSProperties = {
    // A top rule, not a box. Capability blocks are unframed by default.
    borderTop: `1px solid ${onDark ? "var(--border-on-dark)" : "var(--border-default)"}`,
    paddingTop: "24px",
    fontFamily: "var(--font-body)",
    color: onDark ? "var(--text-on-dark)" : "var(--text-primary)",
  };

  const iconStyle: CSSProperties = {
    marginBottom: "24px",
    color: onDark ? "var(--text-on-dark)" : "var(--text-primary)",
    // Thin-line geometric illustration, 1.5px stroke.
    lineHeight: 0,
  };

  const headingStyle: CSSProperties = {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-feature)",
    fontWeight: "var(--weight-regular)",
    lineHeight: "var(--leading-snug)",
    letterSpacing: "var(--tracking-normal)",
    color: "inherit",
    margin: "0 0 12px",
  };

  const bodyStyle: CSSProperties = {
    fontSize: "var(--text-body)",
    lineHeight: "var(--leading-body)",
    color: onDark ? "var(--text-on-dark-muted)" : "var(--text-secondary)",
    maxWidth: "42ch",
  };

  const linkStyle: CSSProperties = {
    display: "inline-block",
    marginTop: "24px",
    fontSize: "var(--text-body)",
    color: onDark ? "var(--text-on-dark)" : "var(--text-link)",
    textDecoration: "underline",
    textUnderlineOffset: "4px",
    textDecorationColor: hovered ? "currentColor" : onDark ? "var(--text-on-dark-faint)" : "var(--hairline)",
  };

  return (
    <div style={wrapperStyle}>
      {icon && <div style={iconStyle}>{icon}</div>}

      <h5 style={headingStyle}>{heading}</h5>

      {body && <p style={bodyStyle}>{body}</p>}

      {linkLabel && (
        <a href={href} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={linkStyle}>
          {linkLabel}
        </a>
      )}
    </div>
  );
}
