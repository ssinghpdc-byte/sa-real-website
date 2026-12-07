import type { HomeContent } from "@/content/home";
import { LineIcon, SectionHeading, ICON_CHECK_CIRCLE, ICON_X_CIRCLE } from "./parts";

/** The reference's "Vor / Nach dem Workshop" block: grey crosses beside blue ticks. */
export function BeforeAfter({ t }: { t: HomeContent["beforeAfter"] }) {
  return (
    <section className="lp-sec">
      <div className="lp-wrap">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} accent={t.headingAccent} />
        <div className="lp-ba">
          <Column title={t.beforeTitle} items={t.before} after={false} />
          <Column title={t.afterTitle} items={t.after} after />
        </div>
      </div>
    </section>
  );
}

function Column({ title, items, after }: { title: string; items: string[]; after: boolean }) {
  const icon = after ? ICON_CHECK_CIRCLE : ICON_X_CIRCLE;
  return (
    <div className={`lp-card lp-ba__col ${after ? "lp-ba__col--after" : "lp-ba__col--before"}`}>
      <h3 className="lp-ba__title">
        <span className="lp-icon-disc">
          <LineIcon d={icon} size={22} />
        </span>
        {title}
      </h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <LineIcon d={icon} size={20} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
