import Image from "next/image";
import type { HomeContent } from "@/content/home";

/**
 * `#testimonials`. Each card shows a photo when its content entry has one and
 * an initial-avatar placeholder when it does not, so photos can be added one
 * at a time as they arrive — see `content/home/types.ts`.
 *
 * The placeholder is the deliberate default: the five original testimonial
 * PNGs are unrecoverable, and a stock photo of a stranger under a named
 * client's quote would be a misrepresentation rather than a placeholder. The
 * initial-avatar fills the same `--soft-stone` frame the layout already
 * reserves, so the grid and spacing match the mock either way.
 */
export function Testimonials({ t }: { t: HomeContent["testimonials"] }) {
  return (
    <section className="sre-sec" id="testimonials" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 var(--gutter) 120px" }}>
      <div className="overline" style={{ marginBottom: 24 }}>
        {t.eyebrow}
      </div>
      <h2 style={{ fontSize: "var(--text-section)", fontWeight: 400, lineHeight: 1.2, letterSpacing: "-.01em", margin: "0 0 56px", maxWidth: "20ch" }}>
        {t.heading}
      </h2>

      <div className="sre-autofit" style={{ ["--min" as string]: "320px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 40 }}>
        {t.items.map((item) => (
          <article key={item.name} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              {...(item.photo ? {} : { role: "img", "aria-label": item.imageAlt })}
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
              {item.photo ? (
                <Image
                  src={item.photo}
                  alt={item.imageAlt}
                  width={item.photoWidth ?? 1200}
                  height={item.photoHeight ?? 800}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: item.photoPosition ?? "center 35%" }}
                />
              ) : (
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
              )}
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
