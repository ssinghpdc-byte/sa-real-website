import type { HomeContent } from "@/content/home";

/**
 * `#testimonials`, photo-less by design decision (see build prompt / report):
 * the five testimonial PNGs don't exist on disk and can't be recovered, and a
 * stock photo of a stranger under a named client's photo would be a
 * misrepresentation. The design's small initial-avatar circle is promoted to
 * fill the whole `--soft-stone` placeholder frame the layout already
 * reserves for a photo, so the grid/spacing stays byte-identical to the mock.
 */
export function Testimonials({ t }: { t: HomeContent["testimonials"] }) {
  return (
    <section className="sre-sec" id="testimonials" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px 120px" }}>
      <div className="overline" style={{ marginBottom: 24 }}>
        {t.eyebrow}
      </div>
      <h2 style={{ fontSize: "var(--text-section)", fontWeight: 400, lineHeight: 1.2, letterSpacing: "-.01em", margin: "0 0 56px", maxWidth: "20ch" }}>
        {t.heading}
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 40 }}>
        {t.items.map((item) => (
          <article key={item.name} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              role="img"
              aria-label={item.imageAlt}
              style={{
                borderRadius: 22,
                overflow: "hidden",
                height: 320,
                background: "var(--soft-stone)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 9999,
                  background: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-mono)",
                  fontSize: 28,
                  color: "var(--deep-green)",
                }}
              >
                {item.initial}
              </span>
            </div>
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 400, lineHeight: 1.3, margin: "0 0 12px" }}>{item.heading}</h3>
              <p style={{ fontSize: 16, lineHeight: 1.5, color: "var(--body-muted)", margin: "0 0 20px", maxWidth: "58ch" }}>&ldquo;{item.quote}&rdquo;</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 16, borderTop: "1px solid var(--hairline)" }}>
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 9999,
                    background: "var(--soft-stone)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-mono)",
                    fontSize: 14,
                    color: "var(--deep-green)",
                  }}
                >
                  {item.initial}
                </span>
                <span style={{ fontSize: 16, color: "var(--ink)" }}>{item.name}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
