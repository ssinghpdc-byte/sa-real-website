import type { DealPageContent } from "./types";

/**
 * English copy — for the expat-in-Germany ICP. Not a literal translation of
 * `de.ts`; same facts, native English real-estate-marketing register.
 */
export const en = {
  meta: {
    title: "Deal of the Week",
    description:
      "Renovated Altbau in Leipzig Südvorstadt, 12 units — visible only to the waiting list before it goes on sale.",
  },

  hero: {
    overline: "Deal of the week · Updated every Monday",
    pillStatus: "Not yet released",
    pillWaitlist: "Waiting list only",
    subheadline: "", // left empty on purpose — page falls back to deal.district
    body: "Goes on sale in a few days. The waiting list views it first and reserves it first.",
    ctaJoin: "Join the waiting list",
    ctaCall: "Call us directly",
    callHref: "tel:+4915112345678",
    listNote: "How the list works: documents first, a 48-hour reservation window before it goes public.",
    countdownEyebrow: "Reservation opens in",
    countdownFooter: "Waiting list gets 48 hours first.",
  },

  countdown: {
    elapsedEyebrow: "Reservation",
    elapsedHeadline: "The window is open.",
    elapsedBody: "Get in touch directly — remaining units are allocated in the order enquiries arrive.",
  },

  facts: {
    locationLabel: "Location",
    locationValue: "Leipzig, Südvorstadt",
    unitsLabel: "Units",
    unitsValue: "12 across 4 floors",
    roomsLabel: "Rooms",
    roomsValue: "2 – 3 rooms",
    livingSpaceLabel: "Living space",
    builtRenovatedLabel: "Built · renovated",
    builtRenovatedValue: "1908 · 2025",
    priceRangeLabel: "Price range",
    yieldLabel: "Indicative net yield",
    chips: [
      "Balcony in most units",
      "Lift",
      "Cellar storage",
      "Fitted kitchens",
      "Tram in 4 minutes",
      "Let or vacant on handover",
    ],
    disclaimer:
      "Exact prices, unit-level figures and the full cost breakdown are shared with the waiting list, not published here.",
  },

  whySignUp: {
    eyebrow: "Why sign up first",
    heading: "The list buys before the market sees it.",
    points: [
      {
        number: "01",
        title: "You see it days earlier",
        body: "Floor plans, costs and viewing slots reach the list before the building is advertised anywhere.",
      },
      {
        number: "02",
        title: "You choose the unit, not what is left",
        body: "For 48 hours only the list can reserve. Six units, and the best layouts go in that window.",
      },
      {
        number: "03",
        title: "You decide on real numbers",
        body: "AfA, financing and net yield modelled against your income before the window opens.",
      },
    ],
  },

  timeline: {
    eyebrow: "Timeline",
    heading: "Three dates that decide it.",
    documentsBody: "Documents and viewing dates sent to the waiting list",
    reservationBody: "Reservation window opens — list only, 48 hours",
    publicBody: "Remaining units published publicly",
    floorPlanCaption: "Floor plan · released as above",
    facadeCaption: "Facade · released as above",
    costBreakdownCaption: "Cost breakdown · list only",
    bathroomAlt: "Renovated bathroom",
  },

  waitlist: {
    eyebrow: "Waiting list",
    heading: "Get first access to this building.",
    body: "Joining costs nothing and commits you to nothing. You can leave the list with one click.",
    phoneNote: "Prefer to talk? +49 151 1234 5678",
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
        "under-50k": "Under €50,000",
        "50k-100k": "€50,000 – €100,000",
        "100k-200k": "€100,000 – €200,000",
        "over-200k": "Over €200,000",
      },
      submitLabel: "Join the waiting list",
      submittingLabel: "Submitting …",
      disclaimer: "No obligation. We only contact you about this building.",
      success: {
        eyebrow: "Almost there",
        heading: "Please confirm your email address.",
        body: "We've sent you an email — you're only on the list once you click the confirmation link inside it. Check your spam folder if it doesn't arrive shortly.",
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
