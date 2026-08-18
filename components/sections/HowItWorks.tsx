import { CapabilityCard } from "@/components/ds";
import type { HomeContent } from "@/content/home";

/**
 * Ported verbatim from the mock's `icon(d)` helper — a 30x30, 1.5px-stroke,
 * currentColor SVG built from a path `d`. The three `d` strings are language-
 * independent, so they live here rather than in content/home.
 */
function Icon({ d }: { d: string }) {
  return (
    <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const ICON_HOUSE = "M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z";
const ICON_BARS = "M4 20V9M10 20V5M16 20v-7M22 20H2";
const ICON_SHIELD = "M12 3l8 4v6c0 4.5-3.2 7.6-8 8.9C7.2 20.6 4 17.5 4 13V7z";

/** `#how` — three CapabilityCards in a row. */
export function HowItWorks({ t }: { t: HomeContent["howItWorks"] }) {
  const icons = [ICON_HOUSE, ICON_BARS, ICON_SHIELD];
  // Structural, not copy — so it lives here beside the icons. Without an href
  // CapabilityCard falls back to "#", which is how these three link labels
  // shipped as dead links.
  const hrefs = ["#tax-example", "#deals", "#pathway"];

  return (
    <section className="sre-sec sre-sec-tight-top" id="how" style={{ maxWidth: 1280, margin: "0 auto", padding: "120px var(--gutter)" }}>
      <div className="overline" style={{ marginBottom: 24 }}>
        {t.eyebrow}
      </div>
      <h2 style={{ fontSize: "var(--text-section)", fontWeight: 400, lineHeight: 1.2, letterSpacing: "-.01em", margin: "0 0 56px", maxWidth: "20ch" }}>
        {t.heading}
      </h2>
      <div className="sre-autofit" style={{ ["--min" as string]: "280px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 32 }}>
        {t.cards.map((card, i) => (
          <CapabilityCard key={card.heading} icon={<Icon d={icons[i]} />} heading={card.heading} body={card.body} linkLabel={card.linkLabel} href={hrefs[i]} />
        ))}
      </div>
    </section>
  );
}
