import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { dealOfTheWeek } from "@/content/deals";
import type { HomeContent } from "@/content/home";

/**
 * `#deals` — the deal band. Per the port's figures rule, this renders
 * `content/deals.ts` bands (`priceBand`) only — the mock's exact
 * `"€239,000"` never enters this component. The locked-row treatment
 * ("Vollständige Zahlen im Erstgespräch") carries over from the current
 * landing page's conversion device for the figures that would otherwise be
 * exact (rent, tax saving, purchase price).
 */
export function DealBand({ t, lang }: { t: HomeContent["dealBand"]; lang: Lang }) {
  const deal = dealOfTheWeek();
  const dealHref = href(lang, "/deal-of-the-week");

  return (
    <section className="sre-sec" id="deals" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 var(--gutter) 120px" }}>
      <Link href={dealHref} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
        <div
          className="sre-split"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
            gap: 0,
            borderRadius: 22,
            overflow: "hidden",
            background: "var(--soft-stone)",
          }}
        >
          <div style={{ padding: "56px 48px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 20 }}>
            <div className="overline">{t.eyebrow}</div>
            <h2 style={{ fontSize: "var(--text-card)", fontWeight: 400, lineHeight: 1.2, letterSpacing: "-.01em", margin: 0, maxWidth: "18ch" }}>
              {t.heading}
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.5, color: "var(--body-muted)", margin: 0, maxWidth: "44ch" }}>
              {t.bodyPrefix} {deal.district[lang]}, {t.bodyMiddle} {deal.priceBand}.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 24px", fontSize: 14, color: "var(--slate)" }}>
              {t.lockedRows.map((row) => (
                <span key={row.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {row.label}: <span style={{ fontFamily: "var(--font-mono)", letterSpacing: ".08em" }}>••••</span>
                </span>
              ))}
            </div>
            <div style={{ fontSize: 12, color: "var(--slate)" }}>{t.lockedCaption}</div>

            <span style={{ fontSize: 16, color: "var(--action-blue)", textDecoration: "underline", textUnderlineOffset: 4 }}>{t.ctaLabel}</span>
          </div>
          <div style={{ minHeight: 320, background: "var(--soft-stone)" }}>
            {deal.image ? (
              <Image
                src={deal.image}
                alt={deal.imageAlt[lang]}
                width={1370}
                height={911}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            ) : null}
          </div>
        </div>
      </Link>
    </section>
  );
}
