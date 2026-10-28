import Image from "next/image";
import { BOOKING_URL } from "@/lib/links";
import type { HomeContent } from "@/content/home";
import { LineIcon, PrimaryCta, ICON_CLOCK, ICON_HANDSHAKE, ICON_TAG } from "./parts";

/** The avatar stack beside the social proof: real clients from the testimonials. */
const AVATARS = [
  { src: "/assets/testimonial-debarshi.jpg", position: "center 38%" },
  { src: "/assets/testimonial-khushpreet.jpg", position: "center 30%" },
  { src: "/assets/testimonial-rajesh-meena.jpg", position: "center 38%" },
  { src: "/assets/testimonial-arun-nilam.jpg", position: "center 32%" },
];

const CHIP_ICONS = [ICON_CLOCK, ICON_HANDSHAKE, ICON_TAG];

/**
 * Home hero, in the reference's format: pill badge with a live dot, a
 * three-line H1 with the middle line in the accent, a short "... und" line,
 * three fact chips, one wide CTA, then the avatar stack as social proof.
 */
export function Hero({ t }: { t: HomeContent["hero"] }) {
  return (
    <header className="lp-hero">
      <div className="lp-wrap lp-hero__grid">
        <div>
          <div className="lp-badge">
            <span className="lp-badge__dot" aria-hidden="true" />
            {t.badge}
          </div>

          <h1>
            {t.heading} <span className="lp-accent">{t.headingAccent}</span> {t.headingTail}
          </h1>

          <p className="lp-hero__sub">{t.subheading}</p>

          <ul className="lp-chips">
            {t.chips.map((chip, i) => (
              <li key={chip} className="lp-chip">
                <LineIcon d={CHIP_ICONS[i % CHIP_ICONS.length]} size={18} />
                {chip}
              </li>
            ))}
          </ul>

          <PrimaryCta href={BOOKING_URL} block>
            {t.ctaPrimary}
          </PrimaryCta>

          <div className="lp-proof">
            <div className="lp-avatars" aria-hidden="true">
              {AVATARS.map((a) => (
                <Image key={a.src} src={a.src} alt="" width={92} height={92} style={{ objectPosition: a.position }} />
              ))}
            </div>
            <p className="lp-proof__text">{t.eyebrow}</p>
          </div>
        </div>

        <div className="lp-hero__media">
          <Towers />
          <div className="lp-hero__photo">
            <Image
              src="/assets/founder-portrait.jpg"
              alt={t.portraitAlt}
              width={1200}
              height={1800}
              priority
              sizes="(max-width: 1024px) 480px, 45vw"
            />
          </div>
          <div className="lp-hero__verified">
            <span style={{ width: 10, height: 10, borderRadius: 9999, background: "#5ab431", flex: "none" }} />
            <div>
              <strong>{t.verifiedTitle}</strong>
              <span>{t.verifiedSubtitle}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/** The logo's three slanted towers, traced from `public/assets/logo.png`. */
function Towers() {
  return (
    <svg className="lp-hero__towers" viewBox="0 0 520 600" fill="currentColor" aria-hidden="true">
      <path d="M45 0 195 150V594H45z" opacity=".55" />
      <path d="M0 475 306 169V594H0z" />
      <path d="M333 340 516 523V594H333z" />
    </svg>
  );
}
