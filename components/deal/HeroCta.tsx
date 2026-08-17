/**
 * Hero call-to-action links, styled to match `components/ds/Button`'s
 * primary/outline pills exactly (same paddings, radii, colours, tokens).
 *
 * Deliberately NOT the `Button` component: these are page navigation (an
 * in-page anchor to #waitlist, a `tel:` link) and Button always renders a
 * `<button>`, which cannot itself navigate and cannot be nested inside an
 * `<a>` (invalid HTML — both are interactive content). Rendering an `<a>`
 * with the same visual treatment keeps this a real, no-JS link while
 * matching the design system pixel-for-pixel. Not a re-implementation of
 * Button for reuse elsewhere — scoped to this page's two hero CTAs.
 */
import type { CSSProperties, ReactNode } from "react";

export function HeroCta({
  href,
  variant,
  size = "lg",
  children,
}: {
  href: string;
  variant: "primary" | "outline";
  size?: "sm" | "lg";
  children: ReactNode;
}) {
  const sizeStyle: CSSProperties =
    size === "lg" ? { padding: "16px 32px", fontSize: "var(--text-body)" } : { padding: "8px 18px", fontSize: "var(--text-button)" };

  const variantStyle: CSSProperties =
    variant === "primary"
      ? {
          background: "var(--brand-primary)",
          color: "var(--text-inverse)",
          border: "1px solid transparent",
          borderRadius: "var(--radius-pill)",
        }
      : {
          background: "transparent",
          color: "var(--brand-primary)",
          border: "1px solid var(--border-strong)",
          borderRadius: "var(--radius-xl)",
          padding: "6px 12px",
        };

  const style: CSSProperties = {
    ...sizeStyle,
    ...variantStyle,
    fontFamily: "var(--font-body)",
    fontWeight: "var(--weight-medium)",
    lineHeight: "var(--leading-button)",
    letterSpacing: "var(--tracking-normal)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    textDecoration: "none",
    cursor: "pointer",
  };

  return (
    <a href={href} style={style}>
      {children}
    </a>
  );
}
