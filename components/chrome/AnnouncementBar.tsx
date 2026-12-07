import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { chromeContent } from "@/content/chrome";

/** Black bar above the nav. Ported verbatim (colours, sizes, padding) from
 * the design mock's top-of-page `<div>` in Home.dc.html / Deal of the Week.dc.html. */
export function AnnouncementBar({ lang }: { lang: Lang }) {
  const t = chromeContent(lang).announcement;

  return (
    <div
      className="sre-announce"
      style={{
        background: "var(--black)",
        color: "#ffffff",
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        letterSpacing: ".08em",
        textTransform: "uppercase",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
        padding: "10px 20px",
      }}
    >
      <span>{t.text}</span>
      {/* The mock pointed this at #insights — a section that does not exist.
          The bar announces the current deal, so it links to the deal page. */}
      <Link
        href={href(lang, "/deal-of-the-week")}
        style={{ color: "#ffffff", textDecoration: "underline", textUnderlineOffset: "3px" }}
      >
        {t.ctaLabel}
      </Link>
    </div>
  );
}
