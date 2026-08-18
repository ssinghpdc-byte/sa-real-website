import { StatCard } from "@/components/ds";
import type { HomeContent } from "@/content/home";

/** The 4-across StatCard row directly under the hero. */
export function StatRow({ t }: { t: HomeContent["statsRow"] }) {
  const items = [t.transactionVolume, t.investors, t.partners, t.guided];

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px var(--gutter) 0" }}>
      <div className="sre-autofit" style={{ ["--min" as string]: "200px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 32 }}>
        {items.map((item) => (
          <StatCard key={item.label} label={item.label} value={item.value} />
        ))}
      </div>
    </div>
  );
}
