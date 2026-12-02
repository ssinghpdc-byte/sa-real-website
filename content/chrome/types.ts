/**
 * Every user-facing string in the announcement bar, sticky nav and footer.
 *
 * Typed as a plain shape (not `Record<Lang, string>` per field) so that
 * `content/chrome/de.ts` / `content/chrome/en.ts` each declare
 * `satisfies ChromeContent` — a missing German string becomes a compile
 * error, not a runtime blank.
 */

export type ChromeContent = {
  announcement: {
    /** The scrolling/static headline in the black announcement bar. */
    text: string;
    /** Label for the link next to it (e.g. "See the report"). */
    ctaLabel: string;
  };

  nav: {
    /** "Deals 🔥" nav item that opens the CSS-only dropdown. */
    dealsLabel: string;
    dropdownHeading: string;
    /** Shown in place of the city for a sold deal in the dropdown. */
    soldLabel: string;
    dropdownSeeAll: string;
    howItWorks: string;
    trackRecord: string;
    contact: string;
    clientLogin: string;
    bookConsultation: string;
    /** Alt text for the logo image in the nav. */
    logoAlt: string;
    /** Accessible name of the mobile menu button. */
    menu: string;
    /** The home page's minimal header: the one line beside the logo. */
    landingInfo: string;
    /** The same line on /ebook, the e-book ad's landing page. */
    landingInfoEbook: string;
    /** The same line on /webinar; the date is appended from content/webinar/event.ts. */
    landingInfoWebinar: string;
  };

  footer: {
    logoAlt: string;
    tagline: string;
    impressum: string;
    datenschutz: string;
    agb: string;
    cookies: string;
    copyright: string;
    badgeGdpr: string;
    badgeSsl: string;
    badgeLocation: string;
    /** "All figures are examples and do not constitute guaranteed returns…" */
    disclaimer: string;
  };

  /** The marketing-cookie banner and the footer link that reopens it. */
  consent: {
    title: string;
    text: string;
    accept: string;
    decline: string;
    privacyLink: string;
    /** Footer link that brings the banner back. */
    settings: string;
  };

  langSwitch: {
    de: string;
    en: string;
  };
};
