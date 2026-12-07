import type { DealPageContent } from "./types";

/**
 * English copy — for the expat-in-Germany ICP. Not a literal translation of
 * `de.ts`; same facts, native English real-estate-marketing register.
 */
export const en = {
  meta: {
    title: "Deal of the Week",
    description:
      "A 1958 building in Nuremberg's Südstadt, 17 units - the refurbishment is deductible in the year you buy. Seven units reserved, ten still available.",
  },

  hero: {
    overline: "Deal of the week · Updated every Monday",
    pillStatus: "Reservation open",
    pillWaitlist: "Waiting list only",
    subheadline: "", // left empty on purpose — page falls back to deal.district
    body: "What makes this building unusual is not the rent. It is the tax: the whole refurbishment is booked as Erhaltungsaufwand, so it comes off your taxable income in the year you buy rather than being spread over decades. On top of that, an established Südstadt address with consistently strong rental demand.",
    ctaJoin: "Join the waiting list",
    ctaCall: "Request a first call",
    listNote: "Seven of the 17 units are already reserved - and they are the seven smallest. Everything still open is 60 m² or larger.",
    // Kept for a future deal with a real release date ahead of it: this
    // building is already selling, so the page renders the "registration open"
    // card instead of a countdown.
    countdownEyebrow: "Reservation opens in",
    countdownFooter: "Waiting list gets 48 hours first.",
  },

  sold: {
    pill: "Closed · Sold",
    listNote: "All units are sold or reserved - reservations are no longer possible.",
    cardEyebrow: "Status",
    cardHeadline: "This offer is closed.",
    cardBody: "All units are sold or reserved. Talk to us if you want in on the next building.",
    cta: "Book a call for the next building",
  },

  countdown: {
    elapsedEyebrow: "Reservation",
    elapsedHeadline: "Registration is now open.",
    elapsedBody: "Ten of the 17 units are still open. Documents and reservations are handled in the order enquiries arrive.",
  },

  facts: {
    locationLabel: "Location",
    locationValue: "Nuremberg, Südstadt",
    unitsLabel: "Units",
    unitsValue: "17 in the building · 10 available",
    roomsLabel: "Rooms",
    roomsValue: "2 – 4 rooms",
    livingSpaceLabel: "Living space",
    builtRenovatedLabel: "Built · refurbishment",
    builtRenovatedValue: "1958 · completing 2027",
    priceRangeLabel: "Price range",
    yieldLabel: "Indicative gross yield",
    taxLabel: "Deductible in year one",
    taxNote: "A deduction from taxable income, not a refund.",
    chips: [
      "Refurbishment at a fixed price",
      "Fitted kitchen & new bathroom included",
      "Completion and first letting 08/2027",
      "Let by the room (WG standard)",
      "Four units sold with tenants in place",
    ],
    disclaimer:
      "Exact purchase prices, the deductible amount per unit and the full cost breakdown go to the waiting list, not onto this page. Erhaltungsaufwand reduces your taxable income; what actually reaches you is the tax you no longer pay on it. This is not tax advice - your Steuerberater signs it off, not us.",
  },

  whySignUp: {
    eyebrow: "Why this building",
    heading: "The tax case is the reason. The location is the second.",
    points: [
      {
        number: "01",
        title: "The refurbishment is deductible in the year you buy",
        body: "Eleven of the 17 units are being refurbished to shared-living (WG) standard before handover. The cost is booked as Erhaltungsaufwand rather than capitalised, so it comes off your taxable income in the purchase year instead of being written down over decades.",
      },
      {
        number: "02",
        title: "An established Südstadt address, let by the room",
        body: "A 1958 building in a street with consistently strong rental demand. The refurbished units are let by the room rather than as one flat - which is why gross yield lands nearer 5.2% than 4%.",
      },
      {
        number: "03",
        title: "The build risk sits with the seller",
        body: "The seller's own construction company carries out the work at a fixed price under the Sanierungsvereinbarung, so scope and cost are settled before you sign. Completion and the first tenancy are scheduled for August 2027. You are the buyer, not the developer.",
      },
    ],
  },

  timeline: {
    eyebrow: "Timeline",
    heading: "Three dates that matter.",
    rows: [
      { date: "Now", body: "Documents, floor plans and the per-unit tax calculation go to the waiting list" },
      { date: "Ongoing", body: "Reservation open - seven units gone, ten still available" },
      { date: "08/2027", body: "Refurbishment completed and the guaranteed first letting" },
    ],
    costBreakdownCaption: "Cost breakdown · waiting list only",
  },

  gallery: {
    open: "View larger",
    close: "Close",
    previous: "Previous image",
    next: "Next image",
    counter: "{current} of {total}",
  },

  waitlist: {
    eyebrow: "Waiting list",
    heading: "Get first access to this building.",
    body: "Joining costs nothing and commits you to nothing. You can leave the list with one click.",
    phoneNote: "Prefer to talk? +49 178 6265463",
    form: {
      firstNameLabel: "First name",
      firstNamePlaceholder: "Alex",
      lastNameLabel: "Last name",
      lastNamePlaceholder: "Meyer",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      phoneLabel: "Phone",
      phonePlaceholder: "+49 …",
      equityLabel: "Equity available",
      equityOptions: {
        "up-to-20k": "Up to €20,000",
        "20k-50k": "€20,000 - €50,000",
        "over-50k": "Over €50,000",
      },
      submitLabel: "Join the waiting list",
      submittingLabel: "Submitting …",
      disclaimer: "No obligation. We only contact you about this building.",
      success: {
        eyebrow: "Almost there",
        heading: "Please confirm your email address.",
        body: "We've sent you an email - you're only on the list once you click the confirmation link inside it. Check your spam folder if it doesn't arrive shortly.",
      },
      errors: {
        required: "Please fill in this field.",
        invalid_email: "Please enter a valid email address.",
        invalid_phone: "Please enter a valid phone number.",
        invalid_enum: "Please make a selection.",
        invalid_deal: "This deal is currently unavailable. Please reload the page.",
        too_long: "This entry is too long.",
        bot_detected: "We couldn't process your request. Please try again later.",
        rate_limited: "Too many attempts. Please try again in a few minutes.",
        server_error: "Something went wrong. Please try again.",
      },
      genericErrorPrefix: "Sorry, the sign-up failed. Please try again or write to us at",
      contactEmail: "info@sa-real.de",
    },
  },
} satisfies DealPageContent;
