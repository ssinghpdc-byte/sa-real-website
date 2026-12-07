import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLang, type Lang } from "@/lib/i18n";
import { BOOKING_URL } from "@/lib/links";
import { PrimaryCta } from "@/components/sections/parts";
import "@/components/sections/landing.css";
import { ThanksVideo } from "./ThanksVideo";

/**
 * Where the e-book form sends the visitor. Sandeep's video starts playing on
 * its own (muted, with a sound-on button); the PDF downloads only when the
 * visitor presses the download button. Then the one CTA. The same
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
  {
    title: string;
    heading: string;
    headingAccent: string;
    intro: string;
    videoLabel: string;
    unmute: string;
    download: string;
    downloadNote: string;
    ctaLead: string;
    cta: string;
  }
> = {
  de: {
    title: "Ihr E-Book",
    heading: "Danke!",
    headingAccent: "Ihr E-Book ist unterwegs.",
    intro: "Bevor Sie loslesen: Nehmen Sie sich ein paar Minuten für dieses Video von Sandeep. Ihr E-Book können Sie direkt darunter herunterladen, und wir haben es Ihnen auch per E-Mail geschickt.",
    videoLabel: "Video von Sandeep Singh",
    unmute: "Ton einschalten",
    download: "E-Book jetzt herunterladen",
    downloadNote: "PDF · Real Estate Instead of Taxes · auf Englisch",
    ctaLead: "Sie möchten wissen, was das für Ihr Einkommen bedeutet?",
    cta: "Ja, ich will mein kostenloses Strategiegespräch!",
  },
  en: {
    title: "Your e-book",
    heading: "Thank you!",
    headingAccent: "Your e-book is on its way.",
    intro: "Before you start reading: take a few minutes for this video from Sandeep. You can download your e-book right below it, and we've also emailed it to you.",
    videoLabel: "Video from Sandeep Singh",
    unmute: "Turn sound on",
    download: "Download the e-book now",
    downloadNote: "PDF · Real Estate Instead of Taxes",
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
      <div className="lp-wrap">
        <div className="lp-head">
          <h1>
            {copy.heading} <span className="lp-accent">{copy.headingAccent}</span>
          </h1>
          <p className="lp-head__intro">{copy.intro}</p>
        </div>

        <ThanksVideo src="/videos/ebook-thanks.mp4" poster="/videos/ebook-thanks.jpg" label={copy.videoLabel} unmuteLabel={copy.unmute} />

        <div className="lp-thanks__download">
          <a href={PDF} download={PDF_NAME} className="lp-btn">
            {copy.download}
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v12M6 10l6 6 6-6M5 20h14" />
            </svg>
          </a>
          <p>{copy.downloadNote}</p>
        </div>

        <p className="lp-closing">{copy.ctaLead}</p>
        <div className="lp-cta-row">
          <PrimaryCta href={BOOKING_URL}>{copy.cta}</PrimaryCta>
        </div>
      </div>
    </main>
  );
}
