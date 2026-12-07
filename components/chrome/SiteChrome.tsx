import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import "./chrome.css";
import { AnnouncementBar } from "./AnnouncementBar";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
import { HeaderSwitch } from "./HeaderSwitch";
import { LandingHeader } from "./LandingHeader";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { MetaPixel } from "@/components/consent/MetaPixel";
import { href } from "@/lib/i18n";
import { chromeContent } from "@/content/chrome";

/**
 * Marketing chrome shared by every page: header, page content, footer.
 * Home gets the minimal landing header; every other page the announcement
 * bar and full nav (see `HeaderSwitch`). The consent banner and the
 * consent-gated Meta Pixel ride along on every page.
 */
export function SiteChrome({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <>
      <HeaderSwitch
        landing={<LandingHeader lang={lang} />}
        landingEbook={<LandingHeader lang={lang} variant="ebook" />}
        landingWebinar={<LandingHeader lang={lang} variant="webinar" />}
        landingThanks={<LandingHeader lang={lang} variant="thanks" />}
        site={
          <>
            <AnnouncementBar lang={lang} />
            <SiteNav lang={lang} />
          </>
        }
      />
      {children}
      <SiteFooter lang={lang} />
      <ConsentBanner copy={chromeContent(lang).consent} privacyHref={href(lang, "/datenschutz")} />
      <MetaPixel />
    </>
  );
}
