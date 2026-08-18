import Image from "next/image";
import type { HomeContent } from "@/content/home";

/**
 * `#pathway` — "The Expat Property Pathway™": 6 numbered cards beside a
 * sticky photo column. The mock's `style-hover="…"` on each card (a
 * dc-runtime affordance with no HTML equivalent) becomes the real
 * `.sre-pathway-step:hover` CSS rule in `./sections.css`.
 */
export function Pathway({ t }: { t: HomeContent["pathway"] }) {
  return (
    <section className="sre-sec" id="pathway" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 var(--gutter) 120px" }}>
      <div className="overline" style={{ marginBottom: 24 }}>
        {t.eyebrow}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40, flexWrap: "wrap", marginBottom: 56 }}>
        <h2 style={{ fontSize: "var(--text-section)", fontWeight: 400, lineHeight: 1.2, letterSpacing: "-.01em", margin: 0, maxWidth: "16ch" }}>
          {t.heading}
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.4, color: "var(--body-muted)", maxWidth: "46ch", margin: 0 }}>{t.intro}</p>
      </div>

      <div className="sre-split" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.15fr) minmax(0,1fr)", gap: 48, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {t.steps.map((step, i) => (
            <div
              key={step.heading}
              className="sre-pathway-step"
              style={{
                display: "grid",
                gridTemplateColumns: "auto minmax(0,1fr)",
                gap: 22,
                padding: "26px 28px",
                borderRadius: 16,
                border: "1px solid var(--card-border)",
              }}
            >
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, letterSpacing: ".08em", color: "var(--deep-green)", paddingTop: 3 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 400, lineHeight: 1.3, margin: "0 0 8px" }}>{step.heading}</h3>
                <p style={{ fontSize: 16, lineHeight: 1.5, color: "var(--body-muted)", margin: 0, maxWidth: "58ch" }}>{step.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ position: "sticky", top: 120 }}>
          <div style={{ position: "relative", borderRadius: 22, overflow: "hidden", height: 620, background: "var(--soft-stone)" }}>
            <Image
              src="/assets/property-balcony.jpg"
              alt={t.photoAlt}
              width={1370}
              height={911}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
          <div
            style={{
              position: "relative",
              margin: "-88px 0 0 24px",
              width: "fit-content",
              background: "#ffffff",
              borderRadius: 16,
              padding: "26px 30px",
              border: "1px solid var(--card-border)",
            }}
          >
            <div className="overline" style={{ marginBottom: 12 }}>
              {t.yearsLabel}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 60, fontWeight: 400, lineHeight: 1, letterSpacing: "-.02em" }}>
              {t.yearsValue}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
