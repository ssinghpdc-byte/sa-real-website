import type { Lang } from "@/lib/i18n";
import { chromeContent } from "@/content/chrome";

/** Black bar above the nav. Ported verbatim (colours, sizes, padding) from
 * the design mock's top-of-page `<div>` in Home.dc.html / Deal of the Week.dc.html. */
export function AnnouncementBar({ lang }: { lang: Lang }) {
  const t = chromeContent(lang).announcement;

  return (
    <div
      style={{
        background: "#000000",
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
      <a
        href="#insights"
        style={{ color: "#ffffff", textDecoration: "underline", textUnderlineOffset: "3px" }}
      >
        {t.ctaLabel}
      </a>
    </div>
  );
}
