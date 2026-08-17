/**
 * Ported from the Claude Design project "Sandeep Real Estate Design System"
 * (736a4f38-a3bb-4d16-988c-9c0afb2ccfa0), source: components/data-display/StatCard.jsx
 *
 * Enforced contract (from that project's _adherence.oxlintrc.json — no
 * .prompt.md was fetchable in this environment, see report):
 * - Declared props only: label, value, sublabel, onDark (plus
 *   key/ref/className/style/children).
 *
 * Design-system law: unframed by default — a top rule, not a box. Never
 * wrap this in a bordered/shadowed container.
 */

import type { CSSProperties, ReactNode } from "react";

export type StatCardProps = {
  label?: ReactNode;
  value?: ReactNode;
  sublabel?: ReactNode;
  onDark?: boolean;
};

export function StatCard({ label, value, sublabel, onDark = false }: StatCardProps) {
  const wrapperStyle: CSSProperties = {
    // Unframed by default — a top rule, not a box.
    borderTop: `1px solid ${onDark ? "var(--border-on-dark)" : "var(--border-default)"}`,
    paddingTop: "16px",
    fontFamily: "var(--font-body)",
    minWidth: "160px",
  };

  const labelStyle: CSSProperties = {
    fontFamily: "var(--font-mono)",
    fontSize: "var(--text-mono-label)",
    letterSpacing: "var(--tracking-overline)",
    textTransform: "uppercase",
    color: onDark ? "var(--text-on-dark-muted)" : "var(--text-muted)",
    marginBottom: "12px",
  };

  const valueStyle: CSSProperties = {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-card)",
    fontWeight: "var(--weight-regular)",
    letterSpacing: "var(--tracking-card)",
    lineHeight: "var(--leading-display)",
    color: onDark ? "var(--text-on-dark)" : "var(--text-primary)",
  };

  const sublabelStyle: CSSProperties = {
    fontSize: "var(--text-caption)",
    color: onDark ? "var(--text-on-dark-muted)" : "var(--text-secondary)",
    marginTop: "8px",
  };

  return (
    <div style={wrapperStyle}>
      <div style={labelStyle}>{label}</div>
      <div style={valueStyle}>{value}</div>
      {sublabel && <div style={sublabelStyle}>{sublabel}</div>}
    </div>
  );
}
