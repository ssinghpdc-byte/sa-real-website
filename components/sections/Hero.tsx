import Image from "next/image";
import type { ReactNode } from "react";
import { BOOKING_URL, EXTERNAL_LINK_PROPS, INSTAGRAM_URL } from "@/lib/links";
import type { HomeContent } from "@/content/home";
import { LineIcon, PrimaryCta, ICON_CHART, ICON_CLOCK, ICON_DOWNLOAD, ICON_HANDSHAKE, ICON_TAG } from "./parts";

/** The avatar stack beside the social proof: real clients from the testimonials. */
const AVATARS = [
  { src: "/assets/testimonial-debarshi.jpg", position: "center 38%" },
  { src: "/assets/testimonial-khushpreet.jpg", position: "center 30%" },
  { src: "/assets/testimonial-rajesh-meena.jpg", position: "center 38%" },
  { src: "/assets/testimonial-arun-nilam.jpg", position: "center 32%" },
];

const CHIP_ICONS = [ICON_CLOCK, ICON_HANDSHAKE, ICON_TAG];
const EBOOK_CHIP_ICONS = [ICON_TAG, ICON_DOWNLOAD, ICON_CHART];

/**
 * Home hero, in the reference's format: pill badge with a live dot, a
 * three-line H1 with the middle line in the accent, a short "... und" line,
 * three fact chips, one wide CTA, the avatar stack as social proof - and on
 * the right a cut-out portrait standing on the band below, with a rising
 * chart behind it and a stamp beside it.
 *
 * `variant="ebook"` is the e-book ad landing page (/ebook): the same hero,
 * but badge, chips and the button (`action`, the e-book form) all speak about
 * the e-book, so the page matches the ad that sent the visitor.
 */
export function Hero({
  t,
  cta,
  variant = "call",
  action,
}: {
  t: HomeContent["hero"];
  cta: string;
  variant?: "call" | "ebook";
  action?: ReactNode;
}) {
  const ebook = variant === "ebook";
  const chips = ebook ? t.ebookChips : t.chips;
  const chipIcons = ebook ? EBOOK_CHIP_ICONS : CHIP_ICONS;
  return (
    <header className="lp-hero">
      <div className="lp-wrap lp-hero__grid">
        <div className="lp-hero__copy">
          <div className="lp-badge">
            <span className="lp-badge__dot" aria-hidden="true" />
            {ebook ? t.ebookBadge : t.badge}
          </div>

          <h1>
            {t.heading} <span className="lp-accent">{t.headingAccent}</span> {t.headingTail}
          </h1>

          <p className="lp-hero__sub">{t.subheading}</p>

          <ul className="lp-chips">
            {chips.map((chip, i) => (
              <li key={chip} className="lp-chip">
                <LineIcon d={chipIcons[i % chipIcons.length]} size={18} />
                {chip}
              </li>
            ))}
          </ul>

          {action ?? (
            <PrimaryCta href={BOOKING_URL} block>
              {cta}
            </PrimaryCta>
          )}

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
          <Chart />
          <Image
            className="lp-hero__cutout"
            src="/assets/founder-cutout.png"
            alt={t.portraitAlt}
            width={900}
            height={1349}
            priority
            sizes="(max-width: 1024px) 360px, 420px"
          />
          <a className="lp-hero__insta" href={INSTAGRAM_URL} {...EXTERNAL_LINK_PROPS}>
            <InstagramGlyph />
            <span>
              <strong>{t.instagram.followers}</strong> {t.instagram.label}
              <small>{t.instagram.handle}</small>
            </span>
          </a>
          <div className="lp-hero__stamp">
            <strong>{t.verifiedTitle}</strong>
            <span>{t.verifiedSubtitle}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

/** Instagram's glyph on its gradient tile, as its brand guidelines allow for a profile link. */
function InstagramGlyph() {
  return (
    <svg className="lp-hero__insta-icon" width={40} height={40} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0" stopColor="#fdf497" />
          <stop offset=".05" stopColor="#fdf497" />
          <stop offset=".45" stopColor="#fd5949" />
          <stop offset=".6" stopColor="#d6249f" />
          <stop offset=".9" stopColor="#285aeb" />
        </radialGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#ig-grad)" />
      <rect x="10" y="10" width="20" height="20" rx="6" fill="none" stroke="#fff" strokeWidth="2.4" />
      <circle cx="20" cy="20" r="4.6" fill="none" stroke="#fff" strokeWidth="2.4" />
      <circle cx="25.6" cy="14.4" r="1.4" fill="#fff" />
    </svg>
  );
}

/**
 * Rising bars and a trend arrow behind the portrait - the reference draws a
 * candlestick chart there. Bars echo the logo's towers by slanting their tops.
 */
export function Chart() {
  const bars = [
    [40, 330, 60],
    [100, 290, 100],
    [160, 300, 90],
    [220, 240, 150],
    [280, 250, 140],
    [340, 180, 210],
    [400, 150, 240],
    [460, 90, 300],
  ];
  return (
    <svg className="lp-hero__chart" viewBox="0 0 520 420" aria-hidden="true">
      {bars.map(([x, y, h]) => (
        <g key={x}>
          <line x1={x + 9} x2={x + 9} y1={y - 18} y2={y + h + 12} stroke="currentColor" strokeWidth={2} opacity={0.5} />
          <rect x={x} y={y} width={18} height={h} rx={3} fill="currentColor" />
        </g>
      ))}
      <path d="M20 360 C 140 330, 220 250, 300 220 S 420 120, 490 60" fill="none" stroke="var(--accent)" strokeWidth={6} strokeLinecap="round" />
      <path d="M462 58 L494 56 L486 88" fill="none" stroke="var(--accent)" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
