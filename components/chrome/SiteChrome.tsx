import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import "./chrome.css";
import { AnnouncementBar } from "./AnnouncementBar";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";

/**
 * Marketing chrome shared by every page: announcement bar, sticky nav,
 * page content, footer. Server component — the only client piece is the
 * language switcher nested inside SiteNav.
 */
export function SiteChrome({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <>
      <AnnouncementBar lang={lang} />
      <SiteNav lang={lang} />
      {children}
      <SiteFooter lang={lang} />
    </>
  );
}
