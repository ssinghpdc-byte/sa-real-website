import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { BOOKING_URL, EXTERNAL_LINK_PROPS } from "@/lib/links";
import { chromeContent } from "@/content/chrome";
import { LangSwitcher } from "./LangSwitcher";

/**
 * The home page's header, as on the reference: a large, readable logo on the
 * left and one line of information on the right. No menu, no announcement bar.
 */
export function LandingHeader({ lang }: { lang: Lang }) {
  const t = chromeContent(lang);

  return (
    <div className="lp-topbar">
      <div className="lp-topbar__inner">
        <Link href={href(lang, "/")} aria-label={t.nav.logoAlt}>
          <Image src="/assets/logo-horizontal.png" alt={t.nav.logoAlt} width={900} height={215} priority className="lp-topbar__logo" />
        </Link>
        <div className="lp-topbar__right">
          <a href={BOOKING_URL} className="lp-topbar__info" {...EXTERNAL_LINK_PROPS}>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
            </svg>
            {t.nav.landingInfo}
          </a>
          <LangSwitcher lang={lang} labels={t.langSwitch} />
        </div>
      </div>
    </div>
  );
}
