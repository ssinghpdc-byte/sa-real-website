import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { chromeContent } from "@/content/chrome";

const columnListStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: 10,
};

const columnLinkStyle: React.CSSProperties = {
  color: "rgba(255,255,255,.62)",
  textDecoration: "none",
  fontSize: 12,
};

const columnHeadingStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 12,
  letterSpacing: ".08em",
  textTransform: "uppercase",
  margin: "0 0 16px",
  fontWeight: 400,
  color: "#ffffff",
};

/**
 * Footer sits the logo on a white rounded chip — `logo.png` has no alpha
 * channel, so this is a deliberate workaround, kept from the design mock.
 */
export function SiteFooter({ lang }: { lang: Lang }) {
  const t = chromeContent(lang).footer;

  return (
    <footer style={{ background: "var(--near-black,#17171c)", color: "#ffffff", padding: "96px 0 var(--gutter)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 var(--gutter)" }}>
        <div
          className="sre-footer-cols"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 40,
            paddingBottom: 56,
            borderBottom: "1px solid rgba(255,255,255,.14)",
          }}
        >
          <div>
            <div
              style={{
                background: "#ffffff",
                borderRadius: 8,
                padding: "10px 14px",
                width: "fit-content",
                marginBottom: 20,
              }}
            >
              <Image
                src="/assets/logo.png"
                alt={t.logoAlt}
                width={64}
                height={64}
                style={{ height: 64, width: "auto", display: "block" }}
              />
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,.62)", maxWidth: "32ch", margin: 0 }}>
              {t.tagline}
            </p>
          </div>

          <div>
            <h6 style={columnHeadingStyle}>{t.companyHeading}</h6>
            <ul style={columnListStyle}>
              {t.companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href.startsWith("/") ? href(lang, link.href) : link.href} style={columnLinkStyle}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 style={columnHeadingStyle}>{t.resourcesHeading}</h6>
            <ul style={columnListStyle}>
              {t.resourcesLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href.startsWith("/") ? href(lang, link.href) : link.href} style={columnLinkStyle}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 style={columnHeadingStyle}>{t.legalHeading}</h6>
            <ul style={columnListStyle}>
              <li>
                <Link href={href(lang, "/impressum")} style={columnLinkStyle}>
                  {t.impressum}
                </Link>
              </li>
              <li>
                <Link href={href(lang, "/datenschutz")} style={columnLinkStyle}>
                  {t.datenschutz}
                </Link>
              </li>
              <li>
                <Link href={href(lang, "/agb")} style={columnLinkStyle}>
                  {t.agb}
                </Link>
              </li>
              <li>
                <Link href={href(lang, "/cookies")} style={columnLinkStyle}>
                  {t.cookies}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 24,
            flexWrap: "wrap",
            paddingTop: 24,
            fontSize: 12,
            color: "rgba(255,255,255,.62)",
          }}
        >
          <span>{t.copyright}</span>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <span>{t.badgeGdpr}</span>
            <span>{t.badgeSsl}</span>
            <span>{t.badgeLocation}</span>
          </div>
        </div>

        <p
          style={{
            margin: "24px 0 0",
            fontSize: 12,
            lineHeight: 1.5,
            color: "rgba(255,255,255,.45)",
            maxWidth: "88ch",
          }}
        >
          {t.disclaimer}
        </p>
      </div>
    </footer>
  );
}
