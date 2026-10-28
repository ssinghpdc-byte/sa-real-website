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
    /** "Nürnberg · Südstadt" — falls back to deal.district if unset. */
    subheadline: string;
    body: string;
    ctaJoin: string;
    ctaCall: string;
    /** Honest replacement for the mock's `Math.random()` "last sign-up N
     * minutes ago" line. No count, real or fake — see report. */
    listNote: string;
    countdownEyebrow: string;
    countdownFooter: string;
  };

  /** Replaces the reservation copy once the deal's `status` is "sold". */
  sold: {
    pill: string;
    listNote: string;
    cardEyebrow: string;
    cardHeadline: string;
    cardBody: string;
    cta: string;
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
    /** Label over `deal.taxBand`; the card renders only when the deal has one. */
    taxLabel: string;
    /** Sits under the tax card's band — the "deduction, not a refund" guard. */
    taxNote: string;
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
    /**
     * The schedule rows, written per deal rather than derived from
     * `deal.releaseAt`: once a building is already selling, "release + 2 days"
     * stops describing anything real. `date` is a short label ("18. Aug.",
     * "Laufend", "08/2027") and is rendered verbatim, so it must be updated
     * with the deal. The last row renders muted, as the one still ahead.
     */
    rows: { date: string; body: string }[];
    /**
     * The one tile in the photo grid that stays a placeholder on purpose: the
     * cost breakdown is waiting-list-only, so the empty frame is the point.
     * Photo alts and captions are per-deal data — see `Deal.photos`.
     */
    costBreakdownCaption: string;
  };

  /** Accessible names for the click-to-enlarge photo viewer. */
  gallery: {
    open: string;
    close: string;
    previous: string;
    next: string;
    /** Both `{current}` and `{total}` are substituted. */
    counter: string;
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
      /** Keys must stay in step with `EQUITY_BANDS` in `lib/forms.ts`. */
      equityOptions: Record<"up-to-20k" | "20k-50k" | "over-50k", string>;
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
