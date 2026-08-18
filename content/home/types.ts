/**
 * Every user-facing string on the Home page (`app/[lang]/page.tsx`).
 *
 * Typed as a plain shape so `content/home/de.ts` / `content/home/en.ts` each
 * declare `satisfies HomeContent` — a missing German string is a compile
 * error, not a runtime blank. Mirrors the pattern in `content/chrome/types.ts`.
 *
 * Deal-specific figures (price/size/yield) are NOT part of this shape — the
 * deal band reads those from `content/deals.ts` (bands only) and this file
 * only supplies the surrounding marketing copy.
 */

export type StatItem = {
  label: string;
  value: string;
  sublabel?: string;
};

export type HomeContent = {
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
    portraitAlt: string;
    verifiedTitle: string;
    verifiedSubtitle: string;
  };

  statsRow: {
    transactionVolume: StatItem;
    investors: StatItem;
    partners: StatItem;
    guided: StatItem;
  };

  trust: {
    caption: string;
    /** Named-employer claims — needs a factual basis before shipping, see report. */
    logos: string[];
  };

  reel: {
    eyebrow: string;
    heading: string;
    body: string;
    embedTitle: string;
    embedLabel: string;
    embedNotice: string;
    embedButtonLabel: string;
    embedProvider: string;
    embedPrivacyLabel: string;
  };

  howItWorks: {
    eyebrow: string;
    heading: string;
    cards: {
      heading: string;
      body: string;
      linkLabel: string;
    }[];
  };

  trackRecord: {
    eyebrow: string;
    heading: string;
    stats: StatItem[];
  };

  pathway: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: { heading: string; body: string }[];
    photoAlt: string;
    yearsLabel: string;
    yearsValue: string;
  };

  dealBand: {
    eyebrow: string;
    heading: string;
    /** "This week: {district}, from {priceBand}." split for interpolation. */
    bodyPrefix: string;
    bodyMiddle: string;
    ctaLabel: string;
    lockedRows: { label: string }[];
    lockedCaption: string;
  };

  taxExample: {
    eyebrow: string;
    heading: string;
    personA: {
      label: string;
      salaryLabel: string;
      salaryValue: string;
      propertyLabel: string;
      propertyValue: string;
      deductionsLabel: string;
      deductionsValue: string;
      taxPaidLabel: string;
      taxPaidValue: string;
      taxSavedLabel: string;
      taxSavedValue: string;
    };
    personB: {
      label: string;
      salaryLabel: string;
      salaryValue: string;
      propertyLabel: string;
      propertyValue: string;
      deductionsLabel: string;
      deductionsValue: string;
      taxPaidLabel: string;
      taxPaidValue: string;
      taxSavedLabel: string;
      taxSavedValue: string;
      taxSavedNote: string;
    };
    closingLine: string;
    ctaLabel: string;
    disclaimer: string;
  };

  testimonials: {
    eyebrow: string;
    heading: string;
    items: {
      initial: string;
      name: string;
      heading: string;
      quote: string;
      imageAlt: string;
      /**
       * Optional path under /public, e.g. "/assets/testimonial-debarshi.jpg".
       * Omit it and the card renders the initial-avatar placeholder instead —
       * which is the honest default, since a stock photo of a stranger under a
       * named client's quote would be a misrepresentation. Only add a real
       * photo of the person (or of them with the team) that you have their
       * permission to publish.
       */
      photo?: string;
      /** Intrinsic pixel size of `photo`. Required by next/image when set. */
      photoWidth?: number;
      photoHeight?: number;
      /**
       * CSS `object-position` for the crop, e.g. "center 32%".
       *
       * These are portrait phone photos dropped into a short, near-square
       * frame, so `cover` shows a horizontal band and a plain centre crop
       * pushes faces towards the top edge. Each value below is set from
       * where the faces actually sit in that particular shot. Defaults to
       * "center 35%".
       */
      photoPosition?: string;
    }[];
  };

  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    firstNameLabel: string;
    firstNamePlaceholder: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    goalLabel: string;
    goalOptions: { value: "rental-income" | "capital-growth" | "own-use"; label: string }[];
    submitLabel: string;
    submitPendingLabel: string;
    successTitle: string;
    successBody: string;
    errorTitle: string;
    errorBody: string;
    fieldErrors: Record<string, string>;
  };
};
