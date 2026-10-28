import type { HomeContent } from "@/content/home";

/**
 * The full-bleed blue band straight under the hero - where the reference puts
 * its press logos, we put the four headline numbers.
 */
export function StatRow({ t }: { t: HomeContent["statsRow"] }) {
  const items = [t.transactionVolume, t.investors, t.partners, t.guided];

  return (
    <section className="lp-statband" aria-label={items.map((i) => i.label).join(", ")}>
      <div className="lp-wrap lp-statband__grid">
        {items.map((item) => (
          <div key={item.label}>
            <div className="lp-statband__value">{item.value}</div>
            <div className="lp-statband__label">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
