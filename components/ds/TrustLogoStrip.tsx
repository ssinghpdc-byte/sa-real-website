/**
 * Ported from the Claude Design project "Sandeep Real Estate Design System"
 * (736a4f38-a3bb-4d16-988c-9c0afb2ccfa0), source: components/sections/TrustLogoStrip.jsx
 *
 * No .prompt.md or .d.ts sibling was fetchable in this environment (see
 * report). The project's _adherence.oxlintrc.json only enforces a contract
 * for a sibling single-logo component named <TrustLogo> ({ name, src }) —
 * this strip's own props (caption, logos, onDark) are taken directly from
 * the source .jsx, which is the actual implementation used by the pages.
 *
 * Design-system law: intentionally quiet — no cards, no borders, very wide
 * horizontal spacing is the signature. Logos render monochrome
 * (grayscale+brightness on light, inverted on dark) — never full colour.
 */

import type { CSSProperties } from "react";

// TODO(next/image): each logo's `src` renders through a raw <img> below.
export type TrustLogoStripLogo =
  | string
  | {
      name?: string;
      src?: string;
    };

export type TrustLogoStripProps = {
  caption?: string;
  logos?: TrustLogoStripLogo[];
  onDark?: boolean;
};

export function TrustLogoStrip({ caption, logos = [], onDark = false }: TrustLogoStripProps) {
  const wrapperStyle: CSSProperties = {
    textAlign: "center",
    fontFamily: "var(--font-body)",
    // Intentionally quiet: no cards, no borders — spacing does the work.
    padding: "80px 0",
  };

  const captionStyle: CSSProperties = {
    fontSize: "var(--text-caption)",
    color: onDark ? "var(--text-on-dark-muted)" : "var(--text-muted)",
    marginBottom: "56px",
  };

  const rowStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    // Very wide horizontal spacing is the signature of this strip.
    gap: "64px",
  };

  return (
    <div style={wrapperStyle}>
      {caption && <p style={captionStyle}>{caption}</p>}

      <div style={rowStyle}>
        {logos.map((logo, i) => {
          const label = typeof logo === "string" ? logo : logo.name;
          const src = typeof logo === "string" ? null : logo.src;

          if (src) {
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={label ?? i}
                src={src}
                alt={label}
                style={{
                  height: "28px",
                  // Monochrome partner marks, never full colour.
                  filter: onDark ? "brightness(0) invert(1)" : "grayscale(1) brightness(0)",
                  opacity: onDark ? 0.8 : 0.7,
                }}
              />
            );
          }

          return (
            <span
              key={label ?? i}
              style={{
                fontSize: "var(--text-body-lg)",
                letterSpacing: "var(--tracking-normal)",
                color: onDark ? "var(--text-on-dark)" : "var(--text-primary)",
                opacity: onDark ? 0.8 : 0.7,
              }}
            >
              {label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
