import type { HomeContent } from "@/content/home";
import { LineIcon, SectionHeading } from "./parts";

const ICON_HOUSE = "M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z";
const ICON_BARS = "M4 20V9M10 20V5M16 20v-7M22 20H2";
const ICON_SHIELD = "M12 3l8 4v6c0 4.5-3.2 7.6-8 8.9C7.2 20.6 4 17.5 4 13V7z";

/** `#how` - the reference's "In diesem Workshop lernst Du" card grid. */
export function HowItWorks({ t }: { t: HomeContent["howItWorks"] }) {
  const icons = [ICON_HOUSE, ICON_BARS, ICON_SHIELD];
  // Structural, not copy - so it lives here beside the icons.
  const hrefs = ["#tax-example", "#deals", "#pathway"];

  return (
    <section className="lp-sec" id="how">
      <div className="lp-wrap">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} accent={t.headingAccent} intro={t.intro} />
        <div className="lp-features">
          {t.cards.map((card, i) => (
            <article key={card.heading} className="lp-card lp-feature">
              <span className="lp-icon-disc">
                <LineIcon d={icons[i]} />
              </span>
              <h3>{card.heading}</h3>
              <p>{card.body}</p>
              <a href={hrefs[i]}>{card.linkLabel} →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
