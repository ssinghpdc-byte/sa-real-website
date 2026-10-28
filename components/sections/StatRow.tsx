import type { HomeContent } from "@/content/home";

/**
 * The full-bleed band straight under the hero. On the reference it is a
 * moving strip of press logos; we have no press or partner logos cleared for
 * use yet, so the strip carries the four headline numbers. When logos arrive
 * they replace `items` and the strip keeps working unchanged.
 *
 * The list is rendered twice and the track slides by exactly half its width,
 * which makes the loop seamless. The second copy is aria-hidden so screen
 * readers hear each figure once.
 */
export function StatRow({ t }: { t: HomeContent["statsRow"] }) {
  const items = [t.transactionVolume, t.investors, t.partners, t.guided];

  const list = (hidden: boolean) => (
    <ul className="lp-marquee__list" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.label} className="lp-marquee__item">
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="lp-marquee" aria-label={items.map((i) => `${i.value} ${i.label}`).join(", ")}>
      <div className="lp-marquee__track">
        {list(false)}
        {list(true)}
      </div>
    </section>
  );
}
