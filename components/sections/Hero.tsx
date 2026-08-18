import Image from "next/image";
import { CtaLink } from "@/components/ui/CtaLink";
import { BOOKING_URL } from "@/lib/links";
import type { HomeContent } from "@/content/home";

/** Home hero: `<header class="sre-hero sre-split">`, ported 1:1 from Home.dc.html. */
export function Hero({ t }: { t: HomeContent["hero"] }) {
  return (
    <header
      className="sre-hero sre-split"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "88px var(--gutter) 56px",
        display: "grid",
        gridTemplateColumns: "minmax(0,1.05fr) minmax(0,.95fr)",
        gap: 64,
        alignItems: "center",
      }}
    >
      <div>
        <div
          style={{
            display: "inline-block",
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            letterSpacing: ".08em",
            textTransform: "uppercase",
            color: "var(--deep-green)",
            background: "var(--pale-blue)",
            borderRadius: 30,
            padding: "8px 16px",
            marginBottom: 28,
          }}
        >
          {t.eyebrow}
        </div>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-product)",
            fontWeight: 400,
            lineHeight: 1,
            letterSpacing: "-.02em",
            margin: "0 0 16px",
            maxWidth: "15ch",
            textWrap: "balance",
          }}
        >
          {t.heading}
        </h1>

        <div style={{ fontSize: "var(--text-feature)", lineHeight: 1.3, color: "var(--slate)", marginBottom: 28 }}>
          {t.subheading}
        </div>

        <p style={{ maxWidth: "52ch", margin: "0 0 40px", fontSize: 18, lineHeight: 1.4, color: "var(--body-muted)" }}>
          {t.body}
        </p>

        <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
          {/* Books the call directly on Calendly — these were bare <Button>
              elements with no href, so clicking them did nothing. */}
          <CtaLink href={BOOKING_URL} variant="primary" size="lg">
            {t.ctaPrimary}
          </CtaLink>
          <CtaLink href="#how" variant="outline">
            {t.ctaSecondary}
          </CtaLink>
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <div
          className="sre-hero-media"
          style={{
            borderRadius: 22,
            overflow: "hidden",
            height: 560,
            background: "var(--soft-stone)",
            position: "relative",
          }}
        >
          <Image
            src="/assets/founder-portrait.jpg"
            alt={t.portraitAlt}
            width={1200}
            height={1800}
            priority
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <div
            style={{
              position: "absolute",
              left: 11,
              top: 468,
              background: "#ffffff",
              borderRadius: 16,
              padding: "20px 24px",
              border: "1px solid var(--card-border)",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: 9999, display: "block", backgroundColor: "#5AB431" }} />
            <div>
              <div style={{ fontSize: 16, lineHeight: 1.3, color: "var(--ink)" }}>{t.verifiedTitle}</div>
              <div style={{ fontSize: 14, lineHeight: 1.4, color: "var(--body-muted)" }}>{t.verifiedSubtitle}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
