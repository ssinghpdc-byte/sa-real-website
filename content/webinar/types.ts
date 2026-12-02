import type { HomeContent } from "@/content/home";

/**
 * Every string on /webinar and /webinar/danke. Both locales `satisfies` this,
 * so a missing translation is a compile error. Dates are not here: they come
 * from `./event.ts` so they cannot drift between the two languages.
 *
 * Testimonials and the stat strip are deliberately not repeated here: the
 * page reads them from `content/home`, so a figure is corrected in one place.
 * The home track-record band is not used: the webinar briefing rules out
 * yield and tax-saving figures, so its dark band carries `whyGermany`.
 */
export type WebinarContent = {
  meta: { title: string; description: string };
  /** Primary CTA, used on every register button. */
  cta: string;

  hero: {
    badge: string;
    heading: string;
    headingAccent: string;
    headingTail: string;
    subheading: string;
    /** Chips after the date and time chips. */
    chips: string[];
    countdownLabel: string;
    proof: string;
    portraitAlt: string;
    stampTitle: string;
    stampSubtitle: string;
  };

  countdown: { days: string; hours: string; minutes: string; seconds: string; live: string; over: string };

  pains: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    intro: string;
    items: { heading: string; body: string }[];
    /** Who it is for. */
    closing: string;
    /** Who it is not for, in small print under `closing`. */
    notFor: string;
  };

  agenda: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    intro: string;
    items: { heading: string; body: string }[];
    includedTitle: string;
    included: string[];
  };

  /** "Why Germany": three market figures, each with its source, in the dark band. */
  whyGermany: HomeContent["trackRecord"];

  speaker: {
    eyebrow: string;
    name: string;
    role: string;
    bio: string[];
    photoAlt: string;
    yearsValue: string;
    yearsLabel: string;
  };

  faq: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    items: { q: string; a: string }[];
  };

  final: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    intro: string;
    whenLabel: string;
    whereLabel: string;
    whereValue: string;
    priceLabel: string;
    priceValue: string;
    /** Small print under the closing card: not tax, legal or investment advice. */
    disclaimer: string;
  };

  /** The registration dialog: the e-book form's shape, with webinar copy. */
  form: HomeContent["ebook"]["form"];

  thanks: {
    title: string;
    heading: string;
    headingAccent: string;
    intro: string;
    whenLabel: string;
    calendarGoogle: string;
    calendarIcs: string;
    nextTitle: string;
    next: string[];
    ctaLead: string;
    cta: string;
  };
};
