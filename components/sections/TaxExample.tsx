import { CtaLink } from "@/components/ui/CtaLink";
import { BOOKING_URL } from "@/lib/links";
import type { HomeContent } from "@/content/home";

const rowStyle = { display: "grid", gridTemplateColumns: "1fr auto", gap: 16, padding: "16px 0", borderTop: "1px solid var(--hairline)" } as const;

/** `#tax-example` — the Person A / Person B comparison, ending in a Button. */
export function TaxExample({ t }: { t: HomeContent["taxExample"] }) {
  const a = t.personA;
  const b = t.personB;

  return (
    <section className="sre-sec" id="tax-example" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 var(--gutter) 120px" }}>
      <div className="overline" style={{ marginBottom: 24 }}>
        {t.eyebrow}
      </div>
      <h2 style={{ fontSize: "var(--text-section)", fontWeight: 400, lineHeight: 1.2, letterSpacing: "-.01em", margin: "0 0 56px", maxWidth: "22ch" }}>
        {t.heading}
      </h2>

      <div className="sre-split" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "stretch" }}>
        <div style={{ border: "1px solid var(--hairline)", borderRadius: 22, padding: "36px var(--gutter)" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--slate)", marginBottom: 28 }}>
            {a.label}
          </div>
          <div style={rowStyle}>
            <span style={{ fontSize: 16, color: "var(--body-muted)" }}>{a.salaryLabel}</span>
            <span style={{ fontSize: 20 }}>{a.salaryValue}</span>
          </div>
          <div style={rowStyle}>
            <span style={{ fontSize: 16, color: "var(--body-muted)" }}>{a.propertyLabel}</span>
            <span style={{ fontSize: 20 }}>{a.propertyValue}</span>
          </div>
          <div style={rowStyle}>
            <span style={{ fontSize: 16, color: "var(--body-muted)" }}>{a.deductionsLabel}</span>
            <span style={{ fontSize: 20 }}>{a.deductionsValue}</span>
          </div>
          <div style={rowStyle}>
            <span style={{ fontSize: 16, color: "var(--body-muted)" }}>{a.taxPaidLabel}</span>
            <span style={{ fontSize: 20 }}>{a.taxPaidValue}</span>
          </div>
          <div style={{ borderTop: "1px solid var(--hairline)", paddingTop: 28, marginTop: 12 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--slate)", marginBottom: 12 }}>
              {a.taxSavedLabel}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 48, lineHeight: 1, letterSpacing: "-.02em", color: "var(--slate)" }}>
              {a.taxSavedValue}
            </div>
          </div>
        </div>

        <div style={{ background: "var(--deep-green)", color: "#ffffff", borderRadius: 22, padding: "36px var(--gutter)" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "rgba(255,255,255,.62)", marginBottom: 28 }}>
            {b.label}
          </div>
          <div style={{ ...rowStyle, borderTop: "1px solid rgba(255,255,255,.18)" }}>
            <span style={{ fontSize: 16, color: "rgba(255,255,255,.72)" }}>{b.salaryLabel}</span>
            <span style={{ fontSize: 20 }}>{b.salaryValue}</span>
          </div>
          <div style={{ ...rowStyle, borderTop: "1px solid rgba(255,255,255,.18)" }}>
            <span style={{ fontSize: 16, color: "rgba(255,255,255,.72)" }}>{b.propertyLabel}</span>
            <span style={{ fontSize: 20 }}>{b.propertyValue}</span>
          </div>
          <div style={{ ...rowStyle, borderTop: "1px solid rgba(255,255,255,.18)" }}>
            <span style={{ fontSize: 16, color: "rgba(255,255,255,.72)" }}>{b.deductionsLabel}</span>
            <span style={{ fontSize: 20 }}>{b.deductionsValue}</span>
          </div>
          <div style={{ ...rowStyle, borderTop: "1px solid rgba(255,255,255,.18)" }}>
            <span style={{ fontSize: 16, color: "rgba(255,255,255,.72)" }}>{b.taxPaidLabel}</span>
            <span style={{ fontSize: 20 }}>{b.taxPaidValue}</span>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,.18)", paddingTop: 28, marginTop: 12 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "rgba(255,255,255,.62)", marginBottom: 12 }}>
              {b.taxSavedLabel}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 48, lineHeight: 1, letterSpacing: "-.02em" }}>{b.taxSavedValue}</div>
            <div style={{ fontSize: 16, lineHeight: 1.5, color: "rgba(255,255,255,.72)", marginTop: 12 }}>{b.taxSavedNote}</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 32, flexWrap: "wrap", marginTop: 40 }}>
        <p style={{ fontSize: 24, lineHeight: 1.3, margin: 0, maxWidth: "34ch" }}>{t.closingLine}</p>
        <CtaLink href={BOOKING_URL} variant="primary">
          {t.ctaLabel}
        </CtaLink>
      </div>
      <p style={{ fontSize: 14, lineHeight: 1.4, color: "var(--slate)", margin: "24px 0 0", maxWidth: "70ch" }}>{t.disclaimer}</p>
    </section>
  );
}
