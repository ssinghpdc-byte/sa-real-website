import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { chromeContent } from "@/content/chrome";
import { navDeals } from "@/content/deals";
import { BOOKING_URL, EXTERNAL_LINK_PROPS } from "@/lib/links";
import { LangSwitcher } from "./LangSwitcher";
import { MobileNav } from "./MobileNav";

/**
 * Sticky nav: `rgba(255,255,255,.92)` + `backdrop-filter: blur(8px)`, ported
 * verbatim from the design mock. The "Deals" dropdown (`.sre-dd` /
 * `.sre-navdeals`, styled in `./chrome.css`) is CSS-only — hover and
 * `:focus-within`, no JS.
 */
export function SiteNav({ lang }: { lang: Lang }) {
  const t = chromeContent(lang);
  const deals = navDeals();
  const dealOfTheWeekHref = href(lang, "/deal-of-the-week");
  // Section anchors are on Home, so they must be absolute — a bare "#how" in
  // the nav does nothing on /deal-of-the-week or a legal page.
  const homeHref = href(lang, "/");

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "rgba(255,255,255,.92)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--hairline,#d9d9dd)",
      }}
    >
      <nav
        className="sre-navbar"
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "14px var(--gutter)",
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Link href={href(lang, "/")} style={{ display: "block" }}>
          <Image
            src="/assets/logo.png"
            alt={t.nav.logoAlt}
            width={52}
            height={52}
            style={{ height: 52, width: "auto", display: "block" }}
            priority
          />
        </Link>

        <div
          className="sre-navmenu"
          style={{ display: "flex", gap: 36, margin: "0 auto", fontSize: 16 }}
        >
          <div
            className="sre-navdeals"
            style={{ position: "relative", display: "flex", alignItems: "center" }}
          >
            <Link
              href={dealOfTheWeekHref}
              style={{
                color: "var(--ink,#212121)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
              }}
            >
              {t.nav.dealsLabel}
              <span style={{ fontSize: 10, color: "var(--slate,#75758a)" }}>▼</span>
            </Link>
            <div className="sre-dd" style={{ position: "absolute", top: "100%", left: -20, paddingTop: 18, width: 340 }}>
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--hairline,#d9d9dd)",
                  borderRadius: 16,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    padding: "14px 20px 10px",
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "var(--slate,#75758a)",
                  }}
                >
                  {t.nav.dropdownHeading}
                </div>
                {deals.map((deal) => (
                  <Link
                    key={deal.slug}
                    href={dealOfTheWeekHref}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 16,
                      padding: "12px 20px",
                      textDecoration: "none",
                      color: "var(--ink,#212121)",
                      borderTop: "1px solid var(--card-border,#f2f2f2)",
                      fontSize: 15,
                    }}
                  >
                    <span>{deal.title[lang]}</span>
                    <span style={{ color: "var(--slate,#75758a)", fontSize: 13, whiteSpace: "nowrap" }}>
                      {deal.status === "sold" ? `${t.nav.soldLabel} · ${deal.city[lang]}` : deal.city[lang]}
                    </span>
                  </Link>
                ))}
                <Link
                  href={dealOfTheWeekHref}
                  style={{
                    display: "block",
                    padding: "12px 20px",
                    borderTop: "1px solid var(--hairline,#d9d9dd)",
                    fontSize: 14,
                    color: "var(--action-blue,#1863dc)",
                    textDecoration: "none",
                  }}
                >
                  {t.nav.dropdownSeeAll}
                </Link>
              </div>
            </div>
          </div>
          <Link href={`${homeHref}#how`} style={{ color: "var(--ink,#212121)", textDecoration: "none" }}>
            {t.nav.howItWorks}
          </Link>
          <Link href={`${homeHref}#numbers`} style={{ color: "var(--ink,#212121)", textDecoration: "none" }}>
            {t.nav.trackRecord}
          </Link>
          <Link href={`${homeHref}#contact`} style={{ color: "var(--ink,#212121)", textDecoration: "none" }}>
            {t.nav.contact}
          </Link>
        </div>

        {/* Below 1024px `.sre-navmenu` above is hidden and this takes over -
            exactly one of the two is ever visible. */}
        <MobileNav
          label={t.nav.menu}
          items={[
            { label: t.nav.dropdownSeeAll, href: dealOfTheWeekHref },
            ...deals.map((deal) => ({
              label: deal.title[lang],
              href: dealOfTheWeekHref,
              note: deal.city[lang],
            })),
            { label: t.nav.howItWorks, href: `${homeHref}#how` },
            { label: t.nav.trackRecord, href: `${homeHref}#numbers` },
            { label: t.nav.contact, href: `${homeHref}#contact` },
          ]}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <LangSwitcher lang={lang} labels={t.langSwitch} />
          {/* The mock's "Client login" link pointed at #login, a section that
              does not exist — there is no client area. Removed rather than
              left as a link that goes nowhere. */}
          <a
            href={BOOKING_URL}
            {...EXTERNAL_LINK_PROPS}
            className="sre-navbook"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: 36,
              padding: "0 20px",
              borderRadius: "var(--radius-pill,32px)",
              background: "var(--accent-strong,#4a6a96)",
              color: "#ffffff",
              fontSize: 14,
              fontWeight: 500,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            {t.nav.bookConsultation}
          </a>
        </div>
      </nav>
    </div>
  );
}
