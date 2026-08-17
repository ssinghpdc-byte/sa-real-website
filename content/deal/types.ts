/**
 * Every user-facing string on /deal-of-the-week, typed as a plain shape (not
 * `Record<Lang, string>` per field) so `content/deal/de.ts` / `en.ts` each
 * declare `satisfies DealPageContent` — a missing German string is a compile
 * error, not a runtime blank. See `content/chrome/types.ts` for the same
 * pattern.
 *
 * Deliberately excluded from here: anything that is per-deal *data* rather
 * than page copy — price/size/yield bands, the release instant, the photo —
 * all of that stays in `content/deals.ts` (off-limits to this page's writer)
 * and is threaded through as props. This file only holds the fixed facts of
 * *this* page's layout (unit count, room count, chip list, timeline
 * descriptions) that have no home in the shared `Deal` type.
 */

export type DealPageContent = {
  meta: {
    title: string;
    description: string;
  };

  hero: {
    /** Folds in the shared announcement bar's page-specific line, since the
     * root layout's bar cannot be overridden per page. e.g.
     * "Angebot der Woche · Jeden Montag aktualisiert". */
    overline: string;
    pillStatus: string;
    pillWaitlist: string;
    /** "Leipzig · Südvorstadt" — falls back to deal.district if unset. */
    subheadline: string;
    body: string;
    ctaJoin: string;
    ctaCall: string;
    callHref: string;
    /** Honest replacement for the mock's `Math.random()` "last sign-up N
     * minutes ago" line. No count, real or fake — see report. */
    listNote: string;
    countdownEyebrow: string;
    countdownFooter: string;
  };

  countdown: {
    elapsedEyebrow: string;
    elapsedHeadline: string;
    elapsedBody: string;
  };

  facts: {
    locationLabel: string;
    locationValue: string;
    unitsLabel: string;
    unitsValue: string;
    roomsLabel: string;
    roomsValue: string;
    livingSpaceLabel: string;
    builtRenovatedLabel: string;
    builtRenovatedValue: string;
    priceRangeLabel: string;
    yieldLabel: string;
    chips: string[];
    disclaimer: string;
  };

  whySignUp: {
    eyebrow: string;
    heading: string;
    points: { number: string; title: string; body: string }[];
  };

  timeline: {
    eyebrow: string;
    heading: string;
    documentsBody: string;
    reservationBody: string;
    publicBody: string;
    floorPlanCaption: string;
    facadeCaption: string;
    costBreakdownCaption: string;
    bathroomAlt: string;
  };

  waitlist: {
    eyebrow: string;
    heading: string;
    body: string;
    phoneNote: string;
    form: {
      firstNameLabel: string;
      firstNamePlaceholder: string;
      lastNameLabel: string;
      lastNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      equityLabel: string;
      equityOptions: Record<"under-50k" | "50k-100k" | "100k-200k" | "over-200k", string>;
      submitLabel: string;
      submittingLabel: string;
      disclaimer: string;
      success: {
        eyebrow: string;
        heading: string;
        body: string;
      };
      errors: {
        required: string;
        invalid_email: string;
        invalid_phone: string;
        invalid_enum: string;
        invalid_deal: string;
        too_long: string;
        bot_detected: string;
        rate_limited: string;
        server_error: string;
      };
      genericErrorPrefix: string;
      contactEmail: string;
    };
  };
};
