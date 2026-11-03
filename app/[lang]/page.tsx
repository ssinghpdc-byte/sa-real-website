import { isLang, DEFAULT_LOCALE } from "@/lib/i18n";
import { homeContent } from "@/content/home";
import {
  Hero,
  StatRow,
  IntroReel,
  HowItWorks,
  TrackRecord,
  Pathway,
  Ebook,
  DealBand,
  BeforeAfter,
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
      <Hero t={t.hero} cta={t.cta} />
      <StatRow t={t.statsRow} />
      <HowItWorks t={t.howItWorks} />
      <Ebook t={t.ebook} lang={lang} />
      <DealBand t={t.dealBand} lang={lang} cta={t.cta} />
      <TrackRecord t={t.trackRecord} />
      <PropertyGallery t={t.gallery} />
      <Testimonials t={t.testimonials} />
      <IntroReel t={t.reel} lang={lang} />
      <BeforeAfter t={t.beforeAfter} />
      <TaxExample t={t.taxExample} cta={t.cta} />
      <Pathway t={t.pathway} cta={t.cta} />
      <Contact t={t.contact} lang={lang} />
    </main>
  );
}
