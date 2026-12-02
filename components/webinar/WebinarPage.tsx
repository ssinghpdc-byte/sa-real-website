import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import { homeContent } from "@/content/home";
import { WEBINAR_EVENT, webinarContent, webinarDate, webinarTime, type WebinarContent } from "@/content/webinar";
import { Chart } from "@/components/sections/Hero";
import { EbookDialog } from "@/components/sections/EbookDialog";
import { StatRow } from "@/components/sections/StatRow";
import { TrackRecord } from "@/components/sections/TrackRecord";
import { Testimonials } from "@/components/sections/Testimonials";
import { LineIcon, SectionHeading, ICON_CHECK_CIRCLE, ICON_CLOCK, ICON_TAG } from "@/components/sections/parts";
import { WebinarCountdown } from "./WebinarCountdown";
import "@/components/sections/landing.css";
import "./webinar.css";

/**
 * `/{lang}/webinar` - the webinar sign-up page, in the shape of the
 * onepage.me webinar template, with the texts of the 2026-12-02 briefing:
 * hero with countdown, pain points, agenda, why Germany, speaker, social
 * proof, FAQ, closing sign-up block with the disclaimer.
 * Built from the home page's `lp-` pieces so it looks like the rest of the
 * site; only the webinar-specific blocks have their own `wb-` styles.
 *
 * Registration is the e-book dialog (name, email, phone + WhatsApp/SMS code)
 * pointed at `POST /api/webinar`, which writes the Close lead.
 */

const AVATARS = [
  { src: "/assets/testimonial-debarshi.jpg", position: "center 38%" },
  { src: "/assets/testimonial-khushpreet.jpg", position: "center 30%" },
  { src: "/assets/testimonial-rajesh-meena.jpg", position: "center 38%" },
  { src: "/assets/testimonial-arun-nilam.jpg", position: "center 32%" },
];

const ICON_CALENDAR = "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4";
const ICON_VIDEO = "M3 7h12v10H3zM15 10l6-3v10l-6-3";
const PAIN_ICONS = [
  "M4 20V10M10 20V5M16 20v-8M22 20H2", // bars
  "M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z", // house
  "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 11v5M12 8h.01", // info
  "M12 3l8 4v6c0 4.5-3.2 7.6-8 8.9C7.2 20.6 4 17.5 4 13V7z", // shield
];

function Register({ t, lang, block = false }: { t: WebinarContent; lang: Lang; block?: boolean }) {
  return (
    <EbookDialog
      t={t.form}
      cta={t.cta}
      lang={lang}
      block={block}
      submitUrl="/api/webinar"
      successPath="/webinar/danke"
      pixelContentName={`Webinar: ${WEBINAR_EVENT.title}`}
      icon="arrow"
    />
  );
}

export function WebinarPage({ lang }: { lang: Lang }) {
  const t = webinarContent(lang);
  const home = homeContent(lang);
  const date = webinarDate(lang);
  const time = webinarTime(lang);

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <header className="lp-hero" id="top">
        <div className="lp-wrap lp-hero__grid">
          <div className="lp-hero__copy">
            <div className="lp-badge">
              <span className="lp-badge__dot" aria-hidden="true" />
              {t.hero.badge}
            </div>
            <h1>
              {t.hero.heading} <span className="lp-accent">{t.hero.headingAccent}</span> {t.hero.headingTail}
            </h1>
            <p className="lp-hero__sub">{t.hero.subheading}</p>

            <ul className="lp-chips">
              <li className="lp-chip">
                <LineIcon d={ICON_CALENDAR} size={18} />
                {date}
              </li>
              <li className="lp-chip">
                <LineIcon d={ICON_CLOCK} size={18} />
                {time}
              </li>
              {t.hero.chips.map((chip, i) => (
                <li key={chip} className="lp-chip">
                  <LineIcon d={i === 0 ? ICON_VIDEO : ICON_TAG} size={18} />
                  {chip}
                </li>
              ))}
            </ul>

            <WebinarCountdown startsAt={WEBINAR_EVENT.startsAt} endsAt={WEBINAR_EVENT.endsAt} t={t.countdown} label={t.hero.countdownLabel} />

            <Register t={t} lang={lang} block />

            <div className="lp-proof">
              <div className="lp-avatars" aria-hidden="true">
                {AVATARS.map((a) => (
                  <Image key={a.src} src={a.src} alt="" width={92} height={92} style={{ objectPosition: a.position }} />
                ))}
              </div>
              <p className="lp-proof__text">{t.hero.proof}</p>
            </div>
          </div>

          <div className="lp-hero__media">
            <Chart />
            <Image
              className="lp-hero__cutout"
              src="/assets/founder-cutout.png"
              alt={t.hero.portraitAlt}
              width={900}
              height={1349}
              priority
              sizes="(max-width: 1024px) 360px, 420px"
            />
            <div className="lp-hero__stamp">
              <strong>{t.hero.stampTitle}</strong>
              <span>{t.hero.stampSubtitle}</span>
            </div>
          </div>
        </div>
      </header>

      <StatRow t={home.statsRow} />

      {/* ── Pain points ──────────────────────────────────────────────── */}
      <section className="lp-sec" id="pains">
        <div className="lp-wrap">
          <SectionHeading eyebrow={t.pains.eyebrow} heading={t.pains.heading} accent={t.pains.headingAccent} intro={t.pains.intro} />
          <div className="wb-pains">
            {t.pains.items.map((item, i) => (
              <article key={item.heading} className="lp-card wb-pain">
                <span className="lp-icon-disc">
                  <LineIcon d={PAIN_ICONS[i % PAIN_ICONS.length]} />
                </span>
                <h3>{item.heading}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <p className="lp-closing">{t.pains.closing}</p>
          <p className="lp-disclaimer">{t.pains.notFor}</p>
        </div>
      </section>

      {/* ── Agenda ───────────────────────────────────────────────────── */}
      <section className="lp-sec lp-wash" id="agenda">
        <div className="lp-wrap">
          <SectionHeading eyebrow={t.agenda.eyebrow} heading={t.agenda.heading} accent={t.agenda.headingAccent} intro={t.agenda.intro} />
          <div className="wb-agenda">
            <ol className="lp-card lp-steps">
              {t.agenda.items.map((item) => (
                <li key={item.heading}>
                  <div>
                    <h3>{item.heading}</h3>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className="lp-card wb-included">
              <h3>{t.agenda.includedTitle}</h3>
              <ul className="lp-checks">
                {t.agenda.included.map((item) => (
                  <li key={item}>
                    <LineIcon d={ICON_CHECK_CIRCLE} size={22} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <dl className="wb-facts">
                <div>
                  <dt>{t.final.whenLabel}</dt>
                  <dd>
                    {date}
                    <br />
                    {time}
                  </dd>
                </div>
                <div>
                  <dt>{t.final.whereLabel}</dt>
                  <dd>{t.final.whereValue}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <div className="lp-cta-row">
            <Register t={t} lang={lang} />
          </div>
        </div>
      </section>

      <TrackRecord t={t.whyGermany} className="wb-why" id="why-germany" />

      {/* ── Speaker ──────────────────────────────────────────────────── */}
      <section className="lp-sec" id="speaker">
        <div className="lp-wrap">
          <div className="wb-speaker">
            <div className="lp-path__frame">
              <Image src="/assets/founder-office.jpg" alt={t.speaker.photoAlt} width={933} height={1400} sizes="(max-width: 1024px) 100vw, 420px" />
              <div className="lp-path__years">
                <strong>{t.speaker.yearsValue}</strong>
                <span>{t.speaker.yearsLabel}</span>
              </div>
            </div>
            <div className="wb-speaker__text">
              <div className="lp-head__eyebrow">{t.speaker.eyebrow}</div>
              <h2>{t.speaker.name}</h2>
              <p className="wb-speaker__role">{t.speaker.role}</p>
              {t.speaker.bio.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Testimonials t={home.testimonials} />

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="lp-sec lp-sec--tight-top" id="faq">
        <div className="lp-wrap">
          <SectionHeading eyebrow={t.faq.eyebrow} heading={t.faq.heading} accent={t.faq.headingAccent} />
          <div className="wb-faq">
            {t.faq.items.map((item) => (
              <details key={item.q} className="lp-card wb-faq__item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing sign-up ──────────────────────────────────────────── */}
      <section className="lp-sec lp-wash lp-mark" id="register">
        <span className="lp-mark__word" aria-hidden="true">
          WEBINAR
        </span>
        <div className="lp-wrap">
          <SectionHeading eyebrow={t.final.eyebrow} heading={t.final.heading} accent={t.final.headingAccent} intro={t.final.intro} />
          <div className="lp-card wb-final">
            <WebinarCountdown startsAt={WEBINAR_EVENT.startsAt} endsAt={WEBINAR_EVENT.endsAt} t={t.countdown} label={t.hero.countdownLabel} />
            <dl className="wb-facts wb-facts--row">
              <div>
                <dt>{t.final.whenLabel}</dt>
                <dd>
                  {date}
                  <br />
                  {time}
                </dd>
              </div>
              <div>
                <dt>{t.final.whereLabel}</dt>
                <dd>{t.final.whereValue}</dd>
              </div>
              <div>
                <dt>{t.final.priceLabel}</dt>
                <dd>{t.final.priceValue}</dd>
              </div>
            </dl>
            <Register t={t} lang={lang} block />
          </div>
          <p className="lp-disclaimer">{t.final.disclaimer}</p>
        </div>
      </section>
    </main>
  );
}
