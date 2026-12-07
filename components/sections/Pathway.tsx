import Image from "next/image";
import { BOOKING_URL } from "@/lib/links";
import type { HomeContent } from "@/content/home";
import { PrimaryCta, SectionHeading } from "./parts";

/**
 * `#pathway` - "The Expat Property Pathway™", in the layout of the
 * reference's "Für wen ist dieser Workshop" block: a tilted-frame photo with a
 * CTA under it, beside a list card ruled down its left edge in the accent.
 */
export function Pathway({ t, cta }: { t: HomeContent["pathway"]; cta: string }) {
  return (
    <section className="lp-sec lp-sec--tight-top" id="pathway">
      <div className="lp-wrap">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} accent={t.headingAccent} intro={t.intro} />
        <div className="lp-path">
          <div className="lp-path__aside">
            <div className="lp-path__frame">
              <Image src="/assets/founder-chess.jpg" alt={t.photoAlt} width={1120} height={1400} sizes="(max-width: 1024px) 100vw, 440px" />
              <div className="lp-path__years">
                <strong>{t.yearsValue}</strong>
                <span>{t.yearsLabel}</span>
              </div>
            </div>
            <PrimaryCta href={BOOKING_URL} block>
              {cta}
            </PrimaryCta>
          </div>

          <ol className="lp-card lp-steps">
            {t.steps.map((step) => (
              <li key={step.heading}>
                <div>
                  <h3>{step.heading}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
