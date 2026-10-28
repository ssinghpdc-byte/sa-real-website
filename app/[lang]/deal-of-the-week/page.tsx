import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";

import { Card, DarkFeatureBand } from "@/components/ds";
import { Countdown } from "@/components/deal/Countdown";
import { CtaLink } from "@/components/ui/CtaLink";
import { QUALIFY_FORM_URL } from "@/lib/links";
import { PhotoLightbox, type LightboxPhoto } from "@/components/deal/PhotoLightbox";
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

  // Openness is data, not a clock reading: a deal with no `releaseAt` has
  // nothing to count down to, so the reservation is open. Comparing `releaseAt`
  // against `Date.now()` here would be an impure read in a component (and, on a
  // prerendered page, a comparison frozen at build time anyway) — a deal that
  // does carry a future `releaseAt` keeps the client-side countdown, which
  // switches itself to the elapsed card the moment it passes.
  const reservationOpen = !deal.releaseAt;
  // A sold deal keeps its page as a reference, but every reservation affordance
  // (pills, open card, waitlist CTA, the "why sign up" pitch and the form) is
  // replaced by the closed state.
  const sold = deal.status === "sold";

  const districtLine = t.hero.subheadline || pick(lang, deal.district);
  const title = pick(lang, deal.title);
  const imageAlt = pick(lang, deal.imageAlt);

  // One list, shared by every trigger, so the viewer can page through all of
  // the deal's photography no matter which image was clicked. The hero is index
  // 0; the grid tiles follow in the order `Deal.photos` declares them.
  const gridPhotos = (deal.photos ?? []).slice(0, 3);
  const lightboxPhotos: LightboxPhoto[] = [
    ...(deal.image ? [{ src: deal.image, alt: imageAlt, caption: pick(lang, deal.imageCaption ?? deal.imageAlt) }] : []),
    ...gridPhotos.map((photo) => ({
      src: photo.src,
      alt: pick(lang, photo.alt),
      caption: pick(lang, photo.caption),
    })),
  ];
  const heroOffset = deal.image ? 1 : 0;

  return (
    <main>
      {/* ---------------------------------------------------------------- Hero */}
      <header
        className="sre-split sre-pad-block"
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
              {sold ? t.sold.pill : t.hero.pillStatus}
            </span>
            {!sold && (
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
            )}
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
            {sold ? (
              <CtaLink href={QUALIFY_FORM_URL} variant="primary" size="lg">
                {t.sold.cta}
              </CtaLink>
            ) : (
              <>
                <CtaLink href="#waitlist" variant="primary" size="lg">
                  {t.hero.ctaJoin}
                </CtaLink>
                <CtaLink href={QUALIFY_FORM_URL} variant="outline">
                  {t.hero.ctaCall}
                </CtaLink>
              </>
            )}
          </div>

          {/* Honest replacement for the mock's Math.random() "last sign-up N
              minutes ago" line — see report for why nothing quantitative
              replaced it. */}
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-mono-label)", letterSpacing: "var(--tracking-mono)", color: "var(--text-tertiary)" }}>
            {sold ? t.sold.listNote : t.hero.listNote}
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <div className="sre-hero-media" style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", height: "560px", background: "var(--surface-stone)" }}>
            {deal.image ? (
              <PhotoLightbox photos={lightboxPhotos} startIndex={0} copy={t.gallery}>
                <Image src={deal.image} alt={imageAlt} width={1370} height={911} priority style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </PhotoLightbox>
            ) : (
              <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "flex-end", padding: "20px" }}>
                <span style={factLabelStyle}>{imageAlt}</span>
              </div>
            )}
          </div>

          {/* A deal whose reservation window is already open gets the open card
              rendered on the server, not via the countdown's elapsed branch:
              that branch is only reachable after the client effect runs, so
              until then the card would show a fake all-zero clock under
              "Reservierung öffnet in". Deciding it here is safe because the
              window would show a fake all-zero clock under "Reservierung
              öffnet in" until then. A deal that does have a release date ahead
              of it still renders the live countdown. */}
          {sold ? (
            <OpenCard eyebrow={t.sold.cardEyebrow} headline={t.sold.cardHeadline} body={t.sold.cardBody} />
          ) : reservationOpen ? (
            <OpenCard
              eyebrow={t.countdown.elapsedEyebrow}
              headline={t.countdown.elapsedHeadline}
              body={t.countdown.elapsedBody}
            />
          ) : (
            deal.releaseAt && (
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
            )
          )}
        </div>
      </header>

      {/* --------------------------------------------------------- Facts grid */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "24px var(--gutter) 96px" }}>
        <div className="sre-autofit" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "16px" }}>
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
          {/* The tax card is the lead benefit of this deal, but it is optional
              data: a deal without a refurbishment has no Erhaltungsaufwand, and
              a band with no "deduction, not a refund" note under it would read
              as cash in hand. Both travel together or neither renders. */}
          {deal.taxBand && (
            <div style={factCardStyle}>
              <div style={factLabelStyle}>{t.facts.taxLabel}</div>
              <div style={{ ...factValueStyle, marginTop: "auto" }}>{deal.taxBand}</div>
              <div style={{ fontSize: "var(--text-caption)", lineHeight: "var(--leading-normal)", color: "var(--text-tertiary)" }}>
                {t.facts.taxNote}
              </div>
            </div>
          )}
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

      {!sold && (
        <>
      {/* --------------------------------------------------- Why sign up first */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--gutter) 96px" }}>
        <DarkFeatureBand tone="green" eyebrow={t.whySignUp.eyebrow} heading={t.whySignUp.heading}>
          <div className="sre-autofit" style={{ ["--min" as string]: "240px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "32px" }}>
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
        </>
      )}

      {/* -------------------------------------------------------------- Timeline */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--gutter) 96px" }}>
        <div className="sre-split sre-split-gap" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "56px", alignItems: "start" }}>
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
              {t.timeline.rows.map((row, i, rows) => (
                <div
                  key={i}
                  className="sre-timeline-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "120px minmax(0,1fr)",
                    gap: "24px",
                    padding: "20px 0",
                    borderTop: "1px solid var(--border-default)",
                    borderBottom: i === rows.length - 1 ? "1px solid var(--border-default)" : undefined,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-caption)",
                      letterSpacing: "var(--tracking-mono)",
                      color: i === rows.length - 1 ? "var(--text-tertiary)" : "var(--brand-band)",
                    }}
                  >
                    {row.date}
                  </span>
                  <span style={{ fontSize: "var(--text-body)", lineHeight: "var(--leading-body)", color: "var(--text-secondary)" }}>{row.body}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Photography is per-deal data (`Deal.photos`), so swapping the deal
              swaps the grid. Three photos plus the deliberately empty
              cost-breakdown tile fill the 2×2; a deal with fewer photos just
              renders fewer tiles rather than a hardcoded stand-in from another
              property. Captions stay on top of the image because they say what
              the picture is — a Musterbild, not the unit on sale. */}
          <div className="sre-photo-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {gridPhotos.map((photo, i) => (
              <div
                key={photo.src}
                className="sre-photo-tile"
                style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", height: "280px", position: "relative", background: "var(--surface-stone)" }}
              >
                <PhotoLightbox photos={lightboxPhotos} startIndex={heroOffset + i} copy={t.gallery}>
                  <Image src={photo.src} alt={pick(lang, photo.alt)} fill sizes="(max-width: 760px) 50vw, 25vw" style={{ objectFit: "cover" }} />
                  <span
                    style={{
                      ...factLabelStyle,
                      position: "absolute",
                      left: "16px",
                      bottom: "14px",
                      color: "var(--text-on-dark)",
                      background: "rgb(0 0 0 / 0.55)",
                      borderRadius: "var(--radius-xl)",
                      padding: "6px 12px",
                    }}
                  >
                    {pick(lang, photo.caption)}
                  </span>
                </PhotoLightbox>
              </div>
            ))}
            <div style={placeholderTileStyle}>
              <span style={factLabelStyle}>{t.timeline.costBreakdownCaption}</span>
            </div>
          </div>
        </div>
      </section>

      {!sold && (
        <>
      {/* -------------------------------------------------------------- Waitlist */}
      <section id="waitlist" className="sre-sec" style={{ background: "var(--surface-wash-blue)", padding: "96px 0" }}>
        <div className="sre-split sre-split-gap" style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--gutter)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}>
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
        </>
      )}
    </main>
  );
}

/**
 * The static twin of `Countdown`'s elapsed state, for a deal whose reservation
 * window is already open. Server-rendered — no clock to read, so no client
 * component and nothing to hydrate. Styling is kept in step with `Countdown`'s
 * card deliberately: the two occupy the same slot over the hero photo.
 */
function OpenCard({ eyebrow, headline, body }: { eyebrow: string; headline: string; body: string }) {
  return (
    <div
      className="sre-hero-card"
      style={{
        position: "absolute",
        left: "-24px",
        bottom: "32px",
        background: "var(--surface-inverse)",
        color: "var(--text-on-dark)",
        borderRadius: "var(--radius-md)",
        padding: "22px 26px",
        minWidth: "260px",
        maxWidth: "340px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-mono-label)",
          letterSpacing: "var(--tracking-overline)",
          textTransform: "uppercase",
          color: "var(--text-on-dark-muted)",
          marginBottom: "12px",
        }}
      >
        {eyebrow}
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-feature)", lineHeight: "var(--leading-snug)" }}>
        {headline}
      </div>
      <div style={{ fontSize: "var(--text-body)", lineHeight: "var(--leading-normal)", color: "var(--text-on-dark-muted)", marginTop: "12px" }}>
        {body}
      </div>
    </div>
  );
}
