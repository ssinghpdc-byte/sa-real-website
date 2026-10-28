import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { dealOfTheWeek } from "@/content/deals";
import type { HomeContent } from "@/content/home";
import { LineIcon, PrimaryCta, ICON_CHECK_CIRCLE, ICON_INFO } from "./parts";

/**
 * `#deals` - laid out like the reference's bonus-dossier block: framed image
 * beside a bordered card with a checklist, then a centred CTA.
 *
 * Per the port's figures rule this renders `content/deals.ts` bands
 * (`priceBand`) only. The checklist rows are the locked figures, shown as
 * `••••`: the withheld detail is the conversion driver.
 */
export function DealBand({ t, lang }: { t: HomeContent["dealBand"]; lang: Lang }) {
  const deal = dealOfTheWeek();

  return (
    <section className="lp-sec lp-sec--tight-top" id="deals">
      <div className="lp-wrap">
        <div className="lp-deal">
          <div className="lp-deal__media">
            {deal.image ? (
              <Image src={deal.image} alt={deal.imageAlt[lang]} width={1370} height={911} sizes="(max-width: 1024px) 100vw, 520px" />
            ) : null}
            <span className="lp-deal__tag">{t.eyebrow}</span>
          </div>

          <div className="lp-card lp-deal__card">
            <h2>
              {t.heading} <span className="lp-accent">{t.headingAccent}</span>
            </h2>
            <p>
              {t.bodyPrefix} <strong>{deal.district[lang]}</strong>, {t.bodyMiddle} {deal.priceBand}.
            </p>
            <ul className="lp-checks">
              {t.lockedRows.map((row) => (
                <li key={row.label}>
                  <LineIcon d={ICON_CHECK_CIRCLE} size={24} />
                  <span>
                    {row.label}: <b>••••</b>
                  </span>
                </li>
              ))}
            </ul>
            <div className="lp-note">
              <LineIcon d={ICON_INFO} size={22} />
              {t.lockedCaption}
            </div>
          </div>
        </div>

        <div className="lp-cta-row">
          <PrimaryCta href={href(lang, "/deal-of-the-week")}>{t.ctaLabel}</PrimaryCta>
        </div>
      </div>
    </section>
  );
}
