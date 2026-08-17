/**
 * A call-to-action **link**, styled to match `components/ds/Button`'s
 * primary/outline pills exactly (same paddings, radii, colours, tokens).
 *
 * Deliberately NOT the `Button` component. Every CTA on this site navigates
 * somewhere — Calendly, an in-page anchor — and `Button` always renders a
 * `<button>`, which cannot navigate on its own and cannot be nested inside an
 * `<a>` (invalid HTML: both are interactive content). Wrapping a `Button` in a
 * link, or giving it an onClick that calls `location.assign`, would make the
 * CTA depend on JavaScript for something an anchor does natively.
 *
 * This exists because Home's hero and tax-example CTAs were bare `<Button>`
 * elements with no href and no handler — they rendered correctly and did
 * nothing at all when clicked.
 *
 * External hrefs automatically get `target="_blank"` + `rel="noopener
 * noreferrer"`, so a Calendly CTA never needs to remember them.
 */
import type { CSSProperties, ReactNode } from "react";

import { EXTERNAL_LINK_PROPS } from "@/lib/links";

export type CtaLinkProps = {
  href: string;
  variant: "primary" | "outline";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
};

const SIZE_STYLES: Record<NonNullable<CtaLinkProps["size"]>, CSSProperties> = {
  sm: { padding: "8px 18px", fontSize: "var(--text-button)" },
  md: { padding: "12px 24px", fontSize: "var(--text-button)" },
  lg: { padding: "16px 32px", fontSize: "var(--text-body)" },
};

export function CtaLink({ href, variant, size = "md", children }: CtaLinkProps) {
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
    ...SIZE_STYLES[size],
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

  const isExternal = href.startsWith("http");

  return (
    <a href={href} style={style} {...(isExternal ? EXTERNAL_LINK_PROPS : {})}>
      {children}
    </a>
  );
}
