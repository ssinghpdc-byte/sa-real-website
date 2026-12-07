import Image from "next/image";
import type { HomeContent } from "@/content/home";

/**
 * `#numbers` - the reference's dark photo band: oversized uppercase words
 * behind an accent rule, then the track-record figures in white.
 */
export function TrackRecord({ t, className, id = "numbers" }: { t: HomeContent["trackRecord"]; className?: string; id?: string }) {
  return (
    <section className={className ? `lp-dark ${className}` : "lp-dark"} id={id}>
      <Image src="/assets/property-balcony.jpg" alt="" fill sizes="100vw" className="lp-dark__bg" />
      <div className="lp-wrap">
        <p className="lp-dark__words" aria-hidden="true">
          {t.bandWords.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </p>
        <h2>
          {t.heading} <span className="lp-accent">{t.headingAccent}</span>
        </h2>
        <div className="lp-dark__stats">
          {t.stats.map((stat) => (
            <div key={stat.label}>
              <div className="lp-dark__value">{stat.value}</div>
              <div className="lp-dark__label">{stat.label}</div>
              {stat.sublabel ? <div className="lp-dark__sub">{stat.sublabel}</div> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
