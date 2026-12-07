import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { chromeContent } from "@/content/chrome";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";

/**
 * The reference's footer: one accent band, the logo centred, a single row of
 * links, then the small print. Styled in `./chrome.css` (`.sre-footer`).
 */
export function SiteFooter({ lang }: { lang: Lang }) {
  const t = chromeContent(lang).footer;
  const links = [
    { label: t.impressum, path: "/impressum" },
    { label: t.datenschutz, path: "/datenschutz" },
    { label: t.agb, path: "/agb" },
    { label: t.cookies, path: "/cookies" },
  ];

  return (
    <footer className="sre-footer">
      <div className="sre-footer__inner">
        <Image src="/assets/logo-horizontal-white.png" alt={t.logoAlt} width={900} height={215} className="sre-footer__logo" />
        <p className="sre-footer__tagline">{t.tagline}</p>
        <ul className="sre-footer__links">
          {links.map((link) => (
            <li key={link.path}>
              <Link href={href(lang, link.path)}>{link.label}</Link>
            </li>
          ))}
          <li>
            <CookieSettingsButton label={chromeContent(lang).consent.settings} />
          </li>
        </ul>
        <div className="sre-footer__meta">
          <span>{t.copyright}</span>
          <span>{t.badgeGdpr}</span>
          <span>{t.badgeSsl}</span>
          <span>{t.badgeLocation}</span>
        </div>
        <p className="sre-footer__disclaimer">{t.disclaimer}</p>
      </div>
    </footer>
  );
}
