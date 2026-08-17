import { isLang, DEFAULT_LOCALE } from "@/lib/i18n";
import { homeContent } from "@/content/home";
import {
  Hero,
  StatRow,
  TrustLogos,
  IntroReel,
  HowItWorks,
  TrackRecord,
  Pathway,
  DealBand,
  TaxExample,
  Testimonials,
  Contact,
} from "@/components/sections";

/**
 * Home. 11 sections, ported from `design/real-estate-webpage/Home.dc.html`.
 * Only `<main>` is rendered here — the announcement bar, nav and footer come
 * from the root layout's `SiteChrome`.
 *
 * Dropped, per the port's decisions: the mock's `cities` / `listings` /
 * `heroOverlay` values (computed in `renderVals()` but never rendered) and
 * the `state = { city: "All" }` filter they backed.
 */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang = isLang(rawLang) ? rawLang : DEFAULT_LOCALE;
  const t = homeContent(lang);

  return (
    <main>
      <Hero t={t.hero} />
      <StatRow t={t.statsRow} />
      <TrustLogos t={t.trust} />
      <IntroReel t={t.reel} lang={lang} />
      <HowItWorks t={t.howItWorks} />
      <TrackRecord t={t.trackRecord} />
      <Pathway t={t.pathway} />
      <DealBand t={t.dealBand} lang={lang} />
      <TaxExample t={t.taxExample} />
      <Testimonials t={t.testimonials} />
      <Contact t={t.contact} lang={lang} />
    </main>
  );
}
