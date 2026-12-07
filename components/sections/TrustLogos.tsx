import { TrustLogoStrip } from "@/components/ds";
import type { HomeContent } from "@/content/home";

/**
 * Trust-logo strip. `t.logos` are name-only (no image), matching the mock's
 * `trustLogos: ["SAP", "Siemens", "Allianz", "BMW", "Zalando"]`.
 *
 * These are placeholder fixtures naming real employers as "trusted by" — see
 * the report's factual-basis flag before this ships.
 */
export function TrustLogos({ t }: { t: HomeContent["trust"] }) {
  return (
    <div className="lp-wrap" style={{ borderBottom: "1px solid var(--card-border)" }}>
      <TrustLogoStrip caption={t.caption} logos={t.logos} />
    </div>
  );
}
