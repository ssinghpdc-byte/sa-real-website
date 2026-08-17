import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";

import { Card, DarkFeatureBand } from "@/components/ds";
import { Countdown } from "@/components/deal/Countdown";
import { CtaLink } from "@/components/ui/CtaLink";
import { BOOKING_URL } from "@/lib/links";
import { WaitlistForm } from "@/components/deal/WaitlistForm";
import { dealOfTheWeek } from "@/content/deals";
import { dealPageContent } from "@/content/deal";
import { isLang, pick, type Lang } from "@/lib/i18n";
import { notFound } from "next/navigation";

/**
 * /deal-of-the-week — port of `design/real-estate-webpage/Deal of the
 * Week.dc.html`. See `plans/sa-website-nextjs-vercel-port.md` Phase 4 for the
 * decisions this follows (countdown hydration safety, dropped fake social
 * proof, bands-only figures, folded announcement line).
 *
 * Entirely server-rendered except the two pieces that must react to the
 * client's clock or a click: `Countdown` and `WaitlistForm`.
 */

const chipRowStyle: CSSProperties = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
};

const chipStyle: CSSProperties = {
  fontSize: "var(--text-body)",
  color: "var(--text-secondary)",
  border: "1px solid var(--border-default)",
  borderRadius: "var(--radius-xl)",
  padding: "8px 18px",
};

const factCardStyle: CSSProperties = {
  background: "var(--surface-stone)",
  borderRadius: "var(--radius-md)",
  padding: "28px 30px",
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  minHeight: "132px",
};

const factLabelStyle: CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-mono-label)",
  letterSpacing: "var(--tracking-overline)",
  textTransform: "uppercase",
  color: "var(--text-tertiary)",
};

const factValueStyle: CSSProperties = {
  fontSize: "var(--text-card)",
  lineHeight: "var(--leading-snug)",
  color: "var(--text-primary)",
  marginTop: "auto",
};

const placeholderTileStyle: CSSProperties = {
  borderRadius: "var(--radius-lg)",
  height: "280px",
  background: "var(--surface-stone)",
  display: "flex",
  alignItems: "flex-end",
  padding: "20px",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = dealPageContent(lang);
  return { title: t.meta.title, description: t.meta.description };
}

export default async function DealOfTheWeekPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isLang(rawLang)) notFound();
  const lang: Lang = rawLang;

  const deal = dealOfTheWeek();
  const t = dealPageContent(lang);

  const districtLine = t.hero.subheadline || pick(lang, deal.district);
  const title = pick(lang, deal.title);
  const imageAlt = pick(lang, deal.imageAlt);

  return (
    <main>
      {/* ---------------------------------------------------------------- Hero */}
      <header
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "72px var(--gutter) 56px",
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) minmax(0,1.05fr)",
          gap: "56px",
          alignItems: "center",
        }}
      >
        <div>
          <p style={{ ...factLabelStyle, color: "var(--text-tertiary)", marginBottom: "20px" }}>{t.hero.overline}</p>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "28px" }}>
            <span
              style={{
                ...factLabelStyle,
                color: "var(--brand-band)",
                background: "var(--surface-wash-green)",
                borderRadius: "var(--radius-xl)",
                padding: "8px 16px",
              }}
            >
              {t.hero.pillStatus}
            </span>
            <span
              style={{
                ...factLabelStyle,
                color: "var(--text-tertiary)",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-xl)",
                padding: "8px 16px",
              }}
            >
              {t.hero.pillWaitlist}
            </span>
          </div>

          <div style={{ ...factLabelStyle, marginBottom: "20px" }}>{districtLine}</div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-product)",
              fontWeight: "var(--weight-regular)",
              lineHeight: "var(--leading-display)",
              letterSpacing: "var(--tracking-product)",
              margin: "0 0 24px",
              maxWidth: "14ch",
              textWrap: "balance",
            }}
          >
            {title}
          </h1>

          <p style={{ maxWidth: "50ch", margin: "0 0 36px", fontSize: "18px", lineHeight: "var(--leading-normal)", color: "var(--text-secondary)" }}>
            {t.hero.body}
          </p>

          <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap", marginBottom: "24px" }}>
            <CtaLink href="#waitlist" variant="primary" size="lg">
              {t.hero.ctaJoin}
            </CtaLink>
            <CtaLink href={BOOKING_URL} variant="outline">
              {t.hero.ctaCall}
            </CtaLink>
          </div>

          {/* Honest replacement for the mock's Math.random() "last sign-up N
              minutes ago" line — see report for why nothing quantitative
              replaced it. */}
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-mono-label)", letterSpacing: "var(--tracking-mono)", color: "var(--text-tertiary)" }}>
            {t.hero.listNote}
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", height: "560px", background: "var(--surface-stone)" }}>
            {deal.image ? (
              <Image src={deal.image} alt={imageAlt} width={1370} height={911} priority style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "flex-end", padding: "20px" }}>
                <span style={factLabelStyle}>{imageAlt}</span>
              </div>
            )}
          </div>

          {deal.releaseAt && (
            <Countdown
              releaseAt={deal.releaseAt}
              copy={{
                eyebrow: t.hero.countdownEyebrow,
                footer: t.hero.countdownFooter,
                elapsedEyebrow: t.countdown.elapsedEyebrow,
                elapsedHeadline: t.countdown.elapsedHeadline,
                elapsedBody: t.countdown.elapsedBody,
              }}
            />
          )}
        </div>
      </header>

      {/* --------------------------------------------------------- Facts grid */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "24px var(--gutter) 96px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "16px" }}>
          <div style={factCardStyle}>
            <div style={factLabelStyle}>{t.facts.locationLabel}</div>
            <div style={factValueStyle}>{t.facts.locationValue}</div>
          </div>
          <div style={factCardStyle}>
            <div style={factLabelStyle}>{t.facts.unitsLabel}</div>
            <div style={factValueStyle}>{t.facts.unitsValue}</div>
          </div>
          <div style={factCardStyle}>
            <div style={factLabelStyle}>{t.facts.roomsLabel}</div>
            <div style={{ ...factValueStyle, whiteSpace: "nowrap" }}>{t.facts.roomsValue}</div>
          </div>
          <div style={factCardStyle}>
            <div style={factLabelStyle}>{t.facts.livingSpaceLabel}</div>
            <div style={{ ...factValueStyle, whiteSpace: "nowrap" }}>{deal.sizeBand}</div>
          </div>
          <div style={factCardStyle}>
            <div style={factLabelStyle}>{t.facts.builtRenovatedLabel}</div>
            <div style={factValueStyle}>{t.facts.builtRenovatedValue}</div>
          </div>
          <div style={factCardStyle}>
            <div style={factLabelStyle}>{t.facts.priceRangeLabel}</div>
            <div style={{ ...factValueStyle, whiteSpace: "nowrap" }}>{deal.priceBand}</div>
          </div>
          <div style={factCardStyle}>
            <div style={factLabelStyle}>{t.facts.yieldLabel}</div>
            <div style={factValueStyle}>{deal.yieldBand}</div>
          </div>
        </div>

        <div style={{ ...chipRowStyle, marginTop: "40px" }}>
          {t.facts.chips.map((chip) => (
            <span key={chip} style={chipStyle}>
              {chip}
            </span>
          ))}
        </div>

        <p style={{ fontSize: "var(--text-caption)", lineHeight: "var(--leading-normal)", color: "var(--text-tertiary)", margin: "32px 0 0", maxWidth: "60ch" }}>
          {t.facts.disclaimer}
        </p>
      </section>

      {/* --------------------------------------------------- Why sign up first */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--gutter) 96px" }}>
        <DarkFeatureBand tone="green" eyebrow={t.whySignUp.eyebrow} heading={t.whySignUp.heading}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "32px" }}>
            {t.whySignUp.points.map((point) => (
              <div key={point.number}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-caption)", letterSpacing: "var(--tracking-overline)", color: "var(--text-on-dark-muted)", marginBottom: "14px" }}>
                  {point.number}
                </div>
                <div style={{ fontSize: "var(--text-feature)", lineHeight: "var(--leading-snug)", color: "var(--text-on-dark)", marginBottom: "10px" }}>
                  {point.title}
                </div>
                <p style={{ fontSize: "var(--text-body)", lineHeight: "var(--leading-body)", color: "var(--text-on-dark-muted)", margin: 0, maxWidth: "34ch" }}>
                  {point.body}
                </p>
              </div>
            ))}
          </div>
        </DarkFeatureBand>
      </section>

      {/* -------------------------------------------------------------- Timeline */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--gutter) 96px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "56px", alignItems: "start" }}>
          <div>
            <div style={{ ...factLabelStyle, marginBottom: "24px" }}>{t.timeline.eyebrow}</div>
            <h2
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-section)",
                fontWeight: "var(--weight-regular)",
                lineHeight: "var(--leading-tight)",
                letterSpacing: "var(--tracking-section)",
                margin: "0 0 40px",
                maxWidth: "16ch",
              }}
            >
              {t.timeline.heading}
            </h2>

            <div>
              {[
                { date: releaseDateLabel(deal.releaseAt, 0, lang), body: t.timeline.documentsBody, tone: "var(--brand-band)" },
                { date: releaseDateLabel(deal.releaseAt, 2, lang), body: t.timeline.reservationBody, tone: "var(--brand-band)" },
                { date: releaseDateLabel(deal.releaseAt, 4, lang), body: t.timeline.publicBody, tone: "var(--text-tertiary)", lastBorder: true },
              ].map((row, i) => (
                <div
                  key={i}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "120px minmax(0,1fr)",
                    gap: "24px",
                    padding: "20px 0",
                    borderTop: "1px solid var(--border-default)",
                    borderBottom: row.lastBorder ? "1px solid var(--border-default)" : undefined,
                  }}
                >
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-caption)", letterSpacing: "var(--tracking-mono)", color: row.tone }}>
                    {row.date}
                  </span>
                  <span style={{ fontSize: "var(--text-body)", lineHeight: "var(--leading-body)", color: "var(--text-secondary)" }}>{row.body}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", height: "280px", position: "relative", background: "var(--surface-stone)" }}>
              <Image src="/assets/property-bathroom.jpg" alt={t.timeline.bathroomAlt} fill sizes="(max-width: 760px) 50vw, 25vw" style={{ objectFit: "cover" }} />
            </div>
            <div style={placeholderTileStyle}>
              <span style={factLabelStyle}>{t.timeline.floorPlanCaption}</span>
            </div>
            <div style={placeholderTileStyle}>
              <span style={factLabelStyle}>{t.timeline.facadeCaption}</span>
            </div>
            <div style={placeholderTileStyle}>
              <span style={factLabelStyle}>{t.timeline.costBreakdownCaption}</span>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- Waitlist */}
      <section id="waitlist" style={{ background: "var(--surface-wash-blue)", padding: "96px 0" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--gutter)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}>
          <div>
            <div style={{ ...factLabelStyle, marginBottom: "24px" }}>{t.waitlist.eyebrow}</div>
            <h2
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-section)",
                fontWeight: "var(--weight-regular)",
                lineHeight: "var(--leading-tight)",
                letterSpacing: "var(--tracking-section)",
                margin: "0 0 24px",
                maxWidth: "16ch",
              }}
            >
              {t.waitlist.heading}
            </h2>
            <p style={{ fontSize: "18px", lineHeight: "var(--leading-normal)", color: "var(--text-secondary)", maxWidth: "44ch", margin: "0 0 24px" }}>
              {t.waitlist.body}
            </p>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-mono-label)", letterSpacing: "var(--tracking-mono)", color: "var(--text-tertiary)" }}>
              {t.waitlist.phoneNote}
            </div>
          </div>

          <Card surface="canvas" padding="32px" radius="lg">
            <WaitlistForm lang={lang} dealId={deal.slug} copy={t.waitlist} />
          </Card>
        </div>
      </section>
    </main>
  );
}

/**
 * Formats `releaseAt + offsetDays` pinned to Europe/Berlin, in a fixed
 * locale per language — never a bare `toLocaleString()`. Purely a display
 * helper computed at render time on the server (this page has no client
 * component doing date math), so there is no hydration risk: the value is
 * baked into the HTML the same way any other server-rendered text is.
 */
function releaseDateLabel(releaseAt: string | undefined, offsetDays: number, lang: Lang): string {
  if (!releaseAt) return "—";
  const date = new Date(new Date(releaseAt).getTime() + offsetDays * 24 * 3600 * 1000);
  return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", {
    day: "2-digit",
    month: "short",
    timeZone: "Europe/Berlin",
  }).format(date);
}
