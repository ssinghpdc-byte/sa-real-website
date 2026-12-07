import { BOOKING_URL } from "@/lib/links";
import type { HomeContent } from "@/content/home";
import { LineIcon, PrimaryCta, SectionHeading, ICON_CHECK_CIRCLE, ICON_X_CIRCLE } from "./parts";

type Person = HomeContent["taxExample"]["personA"] & { taxSavedNote?: string };

/** `#tax-example` - Person A / Person B as the reference's before / after cards. */
export function TaxExample({ t, cta }: { t: HomeContent["taxExample"]; cta: string }) {
  return (
    <section className="lp-sec" id="tax-example">
      <div className="lp-wrap">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} accent={t.headingAccent} />
        <div className="lp-compare">
          <PersonCard p={t.personA} win={false} />
          <PersonCard p={t.personB} win />
        </div>
        <p className="lp-closing">{t.closingLine}</p>
        <div className="lp-cta-row">
          <PrimaryCta href={BOOKING_URL}>{cta}</PrimaryCta>
        </div>
        <p className="lp-disclaimer">{t.disclaimer}</p>
      </div>
    </section>
  );
}

function PersonCard({ p, win }: { p: Person; win: boolean }) {
  const rows = [
    [p.salaryLabel, p.salaryValue],
    [p.propertyLabel, p.propertyValue],
    [p.deductionsLabel, p.deductionsValue],
    [p.taxPaidLabel, p.taxPaidValue],
  ];

  return (
    <div className={`lp-card lp-compare__card ${win ? "lp-compare__card--win" : "lp-compare__card--muted"}`}>
      <div className="lp-compare__title">
        <span className="lp-icon-disc">
          <LineIcon d={win ? ICON_CHECK_CIRCLE : ICON_X_CIRCLE} size={22} />
        </span>
        {p.label}
      </div>
      {rows.map(([label, value]) => (
        <div key={label} className="lp-compare__row">
          <span>{label}</span>
          <span>{value}</span>
        </div>
      ))}
      <div className="lp-compare__total">
        <small>{p.taxSavedLabel}</small>
        <strong>{p.taxSavedValue}</strong>
        {p.taxSavedNote ? <p>{p.taxSavedNote}</p> : null}
      </div>
    </div>
  );
}
