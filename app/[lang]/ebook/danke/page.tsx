import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLang, type Lang } from "@/lib/i18n";
import { BOOKING_URL } from "@/lib/links";
import { PrimaryCta } from "@/components/sections/parts";
import "@/components/sections/landing.css";
import { AutoDownload } from "./AutoDownload";

/**
 * Where the e-book form sends the visitor (`?download=1` starts the PDF).
 * Shows Sandeep's video, a manual download link, and the one CTA. The same
 * PDF link and the booking link also go out in the thank-you email (Brevo
 * template `BREVO_TEMPLATE_ID_EBOOK`).
 *
 * Copy inline, as on `/danke`: a handful of strings used nowhere else, typed
 * per locale so a missing translation is a compile error.
 */

const PDF = "/downloads/real-estate-instead-of-taxes.pdf";
const PDF_NAME = "Real-Estate-Instead-of-Taxes_Sandeep-Real-Estate.pdf";

const COPY: Record<
  Lang,
  { title: string; heading: string; headingAccent: string; intro: string; videoLabel: string; fallback: string; fallbackLink: string; ctaLead: string; cta: string }
> = {
  de: {
    title: "Ihr E-Book",
    heading: "Danke!",
    headingAccent: "Ihr E-Book ist unterwegs.",
    intro: "Der Download startet automatisch, und wir haben Ihnen das E-Book auch per E-Mail geschickt. Nehmen Sie sich in der Zwischenzeit ein paar Minuten für dieses Video von Sandeep.",
    videoLabel: "Video von Sandeep Singh",
    fallback: "Der Download hat nicht gestartet?",
    fallbackLink: "E-Book hier herunterladen (PDF)",
    ctaLead: "Sie möchten wissen, was das für Ihr Einkommen bedeutet?",
    cta: "Ja, ich will mein kostenloses Strategiegespräch!",
  },
  en: {
    title: "Your e-book",
    heading: "Thank you!",
    headingAccent: "Your e-book is on its way.",
    intro: "The download starts automatically, and we've also emailed you the e-book. In the meantime, take a few minutes for this video from Sandeep.",
    videoLabel: "Video from Sandeep Singh",
    fallback: "Download didn't start?",
    fallbackLink: "Download the e-book here (PDF)",
    ctaLead: "Want to know what this means for your income?",
    cta: "Yes, I want my free strategy call!",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const copy = isLang(lang) ? COPY[lang] : COPY.de;
  return {
    title: copy.title,
    description: copy.headingAccent,
    // A post-signup page has no business in search results.
    robots: { index: false, follow: false },
  };
}

export default async function EbookThanksPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const copy = COPY[lang];

  return (
    <main className="lp-sec lp-wash lp-thanks">
      <AutoDownload file={PDF} filename={PDF_NAME} />
      <div className="lp-wrap">
        <div className="lp-head">
          <h1>
            {copy.heading} <span className="lp-accent">{copy.headingAccent}</span>
          </h1>
          <p className="lp-head__intro">{copy.intro}</p>
        </div>

        <div className="lp-thanks__video">
          <video controls playsInline preload="metadata" poster="/videos/ebook-thanks.jpg" aria-label={copy.videoLabel}>
            <source src="/videos/ebook-thanks.mp4" type="video/mp4" />
          </video>
        </div>

        <p className="lp-thanks__fallback">
          {copy.fallback}{" "}
          <a href={PDF} download={PDF_NAME}>
            {copy.fallbackLink}
          </a>
        </p>

        <p className="lp-closing">{copy.ctaLead}</p>
        <div className="lp-cta-row">
          <PrimaryCta href={BOOKING_URL}>{copy.cta}</PrimaryCta>
        </div>
      </div>
    </main>
  );
}
