import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import type { HomeContent } from "@/content/home";
import { LineIcon, ICON_CHECK_CIRCLE, ICON_INFO } from "./parts";
import { EbookDialog } from "./EbookDialog";

/**
 * The free e-book, laid out like the reference's "Aktien-Dossier" bonus
 * block: the book mockup with a round badge over its edge, a card with a
 * checklist beside it, then one wide CTA and an info box. The CTA opens
 * `EbookDialog` (name, email, phone), which leads to the download and the
 * thank-you page with the video.
 *
 * The badge is drawn here, not baked into the cover image, so it follows the
 * page language. The cover itself is rendered from `assets-src/ebook-cover/`.
 */
export function Ebook({ t, lang }: { t: HomeContent["ebook"]; lang: Lang }) {
  return (
    <section className="lp-sec lp-sec--tight-top" id="ebook">
      <div className="lp-wrap">
        <div className="lp-ebook">
          <div className="lp-ebook__media">
            <Image src="/assets/ebook-cover.png" alt={t.coverAlt} width={792} height={1167} sizes="(max-width: 1024px) 320px, 380px" loading="eager" />
            <span className="lp-ebook__badge" aria-hidden="true">
              <strong>{t.badgeTop}</strong>
              <span>{t.badgeBottom}</span>
            </span>
          </div>

          <div className="lp-card lp-ebook__card">
            <h2>
              {t.heading} <span className="lp-accent">{t.headingAccent}</span>
            </h2>
            <p>{t.body}</p>
            <ul className="lp-checks">
              {t.points.map((point) => (
                <li key={point}>
                  <LineIcon d={ICON_CHECK_CIRCLE} size={24} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lp-cta-row">
          <EbookDialog t={t.form} cta={t.cta} lang={lang} />
        </div>

        <div className="lp-infobox">
          <strong>
            <LineIcon d={ICON_INFO} size={20} />
            {t.noteTitle}
          </strong>
          <p>{t.noteBody}</p>
        </div>
      </div>
    </section>
  );
}
