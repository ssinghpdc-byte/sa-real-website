import { DarkFeatureBand, StatCard } from "@/components/ds";
import type { HomeContent } from "@/content/home";

/**
 * `#numbers` — DarkFeatureBand with 4 on-dark StatCards. `tone` defaults to
 * "green" per the mock's `bandTone` prop default.
 */
export function TrackRecord({ t }: { t: HomeContent["trackRecord"] }) {
  return (
    <section id="numbers" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 var(--gutter) 120px" }}>
      <DarkFeatureBand tone="green" eyebrow={t.eyebrow} heading={t.heading}>
        <div className="sre-autofit" style={{ ["--min" as string]: "200px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 24 }}>
          {t.stats.map((stat) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} sublabel={stat.sublabel} onDark />
          ))}
        </div>
      </DarkFeatureBand>
    </section>
  );
}
