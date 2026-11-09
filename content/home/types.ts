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

/**
 * Section headings are split in two, the reference layout's signature: the
 * lead renders in ink and `headingAccent` in the brand blue, on its own line.
 */
export type HomeContent = {
  /**
   * The one CTA label. As on the reference page, every primary button says the
   * same thing and books the same call, so it is defined once.
   */
  cta: string;

  hero: {
    /** Pill above the H1, with the pulsing dot. */
    badge: string;
    /** Social proof beside the avatar stack under the CTA. */
    eyebrow: string;
    heading: string;
    headingAccent: string;
    headingTail: string;
    subheading: string;
    /** Three small facts under the subheading: length, commitment, cost. */
    chips: string[];
    /**
     * The Instagram card on the portrait. `followers` is a rounded-down floor
     * ("26.000+"), not a live count, so it stays true as the account grows;
     * raise it by hand now and then.
     */
    instagram: {
      handle: string;
      followers: string;
      label: string;
    };
    /** The /ebook landing page's badge and chips, in place of the call ones. */
    ebookBadge: string;
    ebookChips: string[];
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
    /** Oversized faded word behind the band. Decorative, aria-hidden. */
    watermark: string;
    heading: string;
    headingAccent: string;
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
    headingAccent: string;
    intro: string;
    cards: {
      heading: string;
      body: string;
      linkLabel: string;
    }[];
  };

  trackRecord: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    /** The dark band's oversized words, one per line. */
    bandWords: string[];
    stats: StatItem[];
  };

  pathway: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    intro: string;
    steps: { heading: string; body: string }[];
    photoAlt: string;
    yearsLabel: string;
    yearsValue: string;
  };

  /** The reference's bonus-dossier block, for the free e-book. */
  ebook: {
    /** Round badge over the cover, two short lines. */
    badgeTop: string;
    badgeBottom: string;
    coverAlt: string;
    heading: string;
    headingAccent: string;
    body: string;
    points: string[];
    /** The info box under the CTA. */
    noteTitle: string;
    noteBody: string;
    cta: string;
    form: {
      title: string;
      intro: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      /** Accessible name of the country-code picker. */
      phoneCountryLabel: string;
      /** Step 2: the phone code. `{channel}` and `{phone}` are filled in. */
      codeTitle: string;
      codeIntro: string;
      codeLabel: string;
      codeSubmit: string;
      codePending: string;
      codeResend: string;
      codeResent: string;
      codeViaSms: string;
      codeChangeNumber: string;
      /** `{n}` is the number of attempts left. */
      codeAttemptsLeft: string;
      channelNames: Record<string, string>;
      /** Rendered before the privacy-policy link. */
      privacy: string;
      privacyLink: string;
      submit: string;
      pending: string;
      close: string;
      errorBody: string;
      fieldErrors: Record<string, string>;
    };
  };

  dealBand: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    /** "This week: {district}, from {priceBand}." split for interpolation. */
    bodyPrefix: string;
    bodyMiddle: string;
    ctaLabel: string;
    lockedRows: { label: string }[];
    lockedCaption: string;
    /** Used instead of the locked rows once the deal's `status` is "sold". */
    soldTag: string;
    soldBody: string;
    soldCta: string;
  };

  taxExample: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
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
    disclaimer: string;
  };

  /** The reference's "Vor / Nach dem Workshop" lists: X icons vs ticks. */
  beforeAfter: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    beforeTitle: string;
    afterTitle: string;
    before: string[];
    after: string[];
  };

  /** Photo strip of refurbished interiors. Captions say what each room is. */
  gallery: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    intro: string;
    photos: { src: string; alt: string; caption: string }[];
  };

  testimonials: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    intro: string;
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
    watermark: string;
    heading: string;
    headingAccent: string;
    body: string;
    photoAlt: string;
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
