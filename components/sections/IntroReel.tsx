import type { Lang } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { ClickToLoadEmbed } from "@/components/consent/ClickToLoadEmbed";
import type { HomeContent } from "@/content/home";
import { SectionHeading } from "./parts";

const REEL_SRC = "https://www.instagram.com/reel/DRAaHNoDK_u/embed";

/**
 * The "two minutes on how we work" band, on the reference's pale wash with an
 * oversized faded word behind it. The reel stays behind `ClickToLoadEmbed`:
 * German TDDDG §25 requires consent before Meta is contacted at all, so the
 * iframe must not exist in the DOM until the visitor clicks.
 */
export function IntroReel({ t, lang }: { t: HomeContent["reel"]; lang: Lang }) {
  return (
    <section className="lp-sec lp-wash lp-mark">
      <span className="lp-mark__word" aria-hidden="true">
        {t.watermark}
      </span>
      <div className="lp-wrap">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} accent={t.headingAccent} intro={t.body} />
        <div className="lp-reel">
          <ClickToLoadEmbed
            src={REEL_SRC}
            title={t.embedTitle}
            label={t.embedLabel}
            notice={t.embedNotice}
            buttonLabel={t.embedButtonLabel}
            provider={t.embedProvider}
            privacyHref={href(lang, "/datenschutz")}
            privacyLabel={t.embedPrivacyLabel}
            style={{ aspectRatio: "9/16", maxWidth: 380, width: "100%", background: "#fff", boxShadow: "var(--shadow-card)" }}
          />
        </div>
      </div>
    </section>
  );
}
