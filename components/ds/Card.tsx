/**
 * Ported from the Claude Design project "Sandeep Real Estate Design System"
 * (736a4f38-a3bb-4d16-988c-9c0afb2ccfa0), source: components/data-display/Card.jsx
 *
 * Enforced contract (from that project's _adherence.oxlintrc.json — no
 * .prompt.md was fetchable in this environment, see report):
 * - Declared props only: children, surface, padding, radius (plus
 *   key/ref/className/style/children).
 * - surface must be one of 'canvas' | 'stone' | 'dark' | 'plain'.
 * - radius must be one of 'xs' | 'sm' | 'md' | 'lg'.
 *
 * Design-system law: cards must NEVER take a box-shadow — depth comes from
 * surface alternation and radius only. Kept as `boxShadow: var(--shadow-none)`
 * verbatim below; do not remove it or add a real shadow.
 */

import type { CSSProperties, ReactNode } from "react";

export type CardSurface = "canvas" | "stone" | "dark" | "plain";
export type CardRadius = "xs" | "sm" | "md" | "lg";

export type CardProps = {
  children?: ReactNode;
  surface?: CardSurface;
  padding?: string;
  radius?: CardRadius;
};

export function Card({ children, surface = "canvas", padding = "24px", radius = "sm" }: CardProps) {
  const surfaces: Record<CardSurface, CSSProperties> = {
    canvas: { background: "var(--surface-card)", border: "1px solid var(--border-card)", color: "var(--text-primary)" },
    // Warm stone card — the system's product/summary surface.
    stone: { background: "var(--surface-stone)", border: "1px solid transparent", color: "var(--text-primary)" },
    // Deep panel for use inside a dark band.
    dark: { background: "var(--surface-inverse)", border: "1px solid var(--border-on-dark-subtle)", color: "var(--text-on-dark)" },
    // Unframed block — rules and space do the containing, not a box.
    plain: { background: "transparent", border: "1px solid transparent", color: "var(--text-primary)" },
  };

  const style: CSSProperties = {
    ...surfaces[surface],
    borderRadius: `var(--radius-${radius})`,
    padding,
    fontFamily: "var(--font-body)",
    // No shadow. Depth comes from surface alternation and radius.
    boxShadow: "var(--shadow-none)",
  };

  return <div style={style}>{children}</div>;
}
