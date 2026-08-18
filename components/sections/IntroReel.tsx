import type { Lang } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { ClickToLoadEmbed } from "@/components/consent/ClickToLoadEmbed";
import type { HomeContent } from "@/content/home";

const REEL_SRC = "https://www.instagram.com/reel/DRAaHNoDK_u/embed";

/**
 * The "two minutes on how we work" section. The mock's raw
 * `<iframe src="instagram.com/…">` is replaced with `ClickToLoadEmbed` —
 * German TDDDG §25 requires consent before Meta is contacted at all, so the
 * iframe must not exist in the DOM until the visitor clicks.
 */
export function IntroReel({ t, lang }: { t: HomeContent["reel"]; lang: Lang }) {
  return (
    <section
      className="sre-sec sre-split"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "120px var(--gutter) 0",
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr) minmax(0,.75fr)",
        gap: 64,
        alignItems: "center",
      }}
    >
      <div>
        <div className="overline" style={{ marginBottom: 24 }}>
          {t.eyebrow}
        </div>
        <h2 style={{ fontSize: "var(--text-section)", fontWeight: 400, lineHeight: 1.2, letterSpacing: "-.01em", margin: "0 0 24px", maxWidth: "16ch" }}>
          {t.heading}
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.4, color: "var(--body-muted)", maxWidth: "44ch", margin: 0 }}>{t.body}</p>
      </div>

      <ClickToLoadEmbed
        src={REEL_SRC}
        title={t.embedTitle}
        label={t.embedLabel}
        notice={t.embedNotice}
        buttonLabel={t.embedButtonLabel}
        provider={t.embedProvider}
        privacyHref={href(lang, "/datenschutz")}
        privacyLabel={t.embedPrivacyLabel}
        style={{ aspectRatio: "9/16", maxWidth: 400, width: "100%", justifySelf: "end" }}
      />
    </section>
  );
}
