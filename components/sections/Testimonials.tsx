import Image from "next/image";
import type { HomeContent } from "@/content/home";
import { SectionHeading } from "./parts";

/**
 * `#testimonials` - the reference's success-story rows: photo and story side
 * by side, alternating sides row by row.
 *
 * A card without a `photo` renders the initial-avatar placeholder: a stock
 * photo of a stranger under a named client's quote would be a
 * misrepresentation, see `content/home/types.ts`.
 */
export function Testimonials({ t }: { t: HomeContent["testimonials"] }) {
  return (
    <section className="lp-sec" id="testimonials">
      <div className="lp-wrap">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} accent={t.headingAccent} intro={t.intro} />
        <div className="lp-stories">
          {t.items.map((item, i) => (
            <article key={item.name} className={i % 2 ? "lp-story lp-story--flip" : "lp-story"}>
              <figure className="lp-story__photo" style={{ margin: 0, background: "var(--soft-stone)" }}>
                {item.photo ? (
                  <Image
                    src={item.photo}
                    alt={item.imageAlt}
                    width={item.photoWidth ?? 1200}
                    height={item.photoHeight ?? 800}
                    sizes="(max-width: 1024px) 100vw, 540px"
                    style={{ objectPosition: item.photoPosition ?? "center 35%" }}
                  />
                ) : (
                  <span
                    role="img"
                    aria-label={item.imageAlt}
                    style={{ display: "grid", placeItems: "center", height: "100%", fontSize: 64, fontWeight: 800, color: "var(--accent)" }}
                  >
                    {item.initial}
                  </span>
                )}
                <figcaption>{item.name}</figcaption>
              </figure>
              <div className="lp-card lp-story__text">
                <div className="lp-stars" aria-hidden="true">
                  ★★★★★
                </div>
                <h3>&bdquo;{item.heading}&ldquo;</h3>
                <p className="lp-story__meta">{item.name}</p>
                <blockquote>{item.quote}</blockquote>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
