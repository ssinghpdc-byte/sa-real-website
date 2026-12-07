import type { Lang } from "@/lib/i18n";
import { homeContent } from "@/content/home";
import { Hero } from "./Hero";
import { StatRow } from "./StatRow";
import { HowItWorks } from "./HowItWorks";
import { Ebook } from "./Ebook";
import { EbookDialog } from "./EbookDialog";
import { DealBand } from "./DealBand";
import { TrackRecord } from "./TrackRecord";
import { PropertyGallery } from "./PropertyGallery";
import { Testimonials } from "./Testimonials";
import { IntroReel } from "./IntroReel";
import { BeforeAfter } from "./BeforeAfter";
import { TaxExample } from "./TaxExample";
import { Pathway } from "./Pathway";
import { Contact } from "./Contact";

/**
 * The home page body, shared by two ad landing pages:
 * - `/{lang}`        "book a call" ad - the hero button books the call.
 * - `/{lang}/ebook`  "free e-book" ad - identical page, but the hero button
 *                    opens the e-book form instead.
 */
export function HomeSections({ lang, variant }: { lang: Lang; variant: "call" | "ebook" }) {
  const t = homeContent(lang);
  const heroAction =
    variant === "ebook" ? <EbookDialog t={t.ebook.form} cta={t.ebook.cta} lang={lang} block /> : undefined;

  return (
    <main>
      <Hero t={t.hero} cta={t.cta} variant={variant} action={heroAction} />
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
