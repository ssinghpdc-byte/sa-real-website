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
  PropertyGallery,
  Testimonials,
  Contact,
} from "@/components/sections";

/**
 * Home. 11 sections, originally ported from `design/real-estate-webpage/Home.dc.html`
 * and since 2026-10-29 laid out and ordered after the reference landing page
 * workshop.dr-carmen-mayer.de/kostenfreie-anmeldung (styles: `landing.css`).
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
      <HowItWorks t={t.howItWorks} />
      <DealBand t={t.dealBand} lang={lang} />
      <TrackRecord t={t.trackRecord} />
      <PropertyGallery t={t.gallery} />
      <Testimonials t={t.testimonials} />
      <IntroReel t={t.reel} lang={lang} />
      <TaxExample t={t.taxExample} />
      <Pathway t={t.pathway} />
      <Contact t={t.contact} lang={lang} />
    </main>
  );
}
