import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { BOOKING_URL, EXTERNAL_LINK_PROPS } from "@/lib/links";
import { chromeContent } from "@/content/chrome";
import { webinarDateShort } from "@/content/webinar";
import { LangSwitcher } from "./LangSwitcher";

/**
 * The home page's header, as on the reference: a large, readable logo on the
 * left and one line of information on the right. No menu, no announcement bar.
 * On /ebook the line names the e-book and jumps to its block on the page,
 * instead of offering the call. On /webinar/danke ("thanks") there is only the
 * logo and the language switch: the visitor is done, nothing to click to.
 */
export function LandingHeader({ lang, variant = "call" }: { lang: Lang; variant?: "call" | "ebook" | "webinar" | "thanks" }) {
  const t = chromeContent(lang);
  const ebook = variant === "ebook";
  const webinar = variant === "webinar";
  const info = webinar ? `${t.nav.landingInfoWebinar} · ${webinarDateShort(lang)}` : ebook ? t.nav.landingInfoEbook : t.nav.landingInfo;
  const local = ebook || webinar;

  return (
    <div className="lp-topbar">
      <div className="lp-topbar__inner">
        <Link href={href(lang, "/")} aria-label={t.nav.logoAlt}>
          <Image src="/assets/logo-horizontal.png" alt={t.nav.logoAlt} width={900} height={215} priority className="lp-topbar__logo" />
        </Link>
        <div className="lp-topbar__right">
          {variant !== "thanks" && (
            <a href={webinar ? "#register" : ebook ? "#ebook" : BOOKING_URL} className="lp-topbar__info" {...(local ? {} : EXTERNAL_LINK_PROPS)}>
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {/* An open book on /ebook, a calendar otherwise (call and webinar). */}
                <path d={ebook ? "M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14" : "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"} />
              </svg>
              {info}
            </a>
          )}
          <LangSwitcher lang={lang} labels={t.langSwitch} />
        </div>
      </div>
    </div>
  );
}
