import { en as home } from "@/content/home/en";
import type { WebinarContent } from "./types";

/**
 * English copy for /webinar - the primary language, since the webinar is held
 * in English. Texts from the landing-page briefing of 2026-12-02, taken over
 * as written. Rules from that briefing: no fees or prices, no return or tax
 * promises ("can", "lower", "legally reduce"), no financing promises, every
 * figure with a source or date.
 */
export const en = {
  meta: {
    title: "The 40 % Problem: free live webinar for expats",
    description:
      "Free live webinar with Sandeep: how internationals in Germany use the tax code to build a property portfolio, step by step. In English.",
  },
  cta: "Save My Free Seat",

  hero: {
    badge: "Free live webinar",
    heading: "",
    headingAccent: "The 40 % Problem:",
    headingTail: "How Expats Turn Their Tax Bill Into German Real Estate",
    subheading:
      "You earn well, pay rent and hand around 40 % of your salary to the tax office. In 90 minutes, learn how internationals in Germany use the tax code to build a property portfolio, step by step.",
    chips: ["Live online, 90 min + Q&A", "In English", "Free of charge"],
    countdownLabel: "The webinar starts in",
    proof: "200+ investors · 8 own properties · 7+ years experience",
    portraitAlt: home.hero.portraitAlt,
    stampTitle: "Your host: Sandeep",
    stampSubtitle: "Founder, Sandeep Real Estate",
  },

  countdown: {
    days: "Days",
    hours: "Hrs",
    minutes: "Min",
    seconds: "Sec",
    live: "The webinar is live right now.",
    over: "This webinar has ended. Register and we'll let you know about the next date.",
  },

  pains: {
    eyebrow: "The problem",
    heading: "Sound",
    headingAccent: "familiar?",
    intro: "This is where most of the internationals we speak to start.",
    items: [
      {
        heading: "High taxes, nothing to show",
        body: "You pay a high tax rate in Germany, but nothing you own grows from it.",
      },
      {
        heading: "Rent for someone else's wealth",
        body: "You pay rent every month, and it builds your landlord's wealth, not yours.",
      },
      {
        heading: "A black box",
        body: "You want to buy property, but a foreign tax system, a German contract and banks feel like a black box.",
      },
      {
        heading: "The best flats stay hidden",
        body: "The best apartments never seem to reach ImmoScout.",
      },
    ],
    closing:
      "This is for you if you live and work in Germany, have a stable income and want to build wealth with real estate, even if you have never bought property here.",
    notFor: "This is not for you if you are looking for a get-rich-quick scheme.",
  },

  agenda: {
    eyebrow: "What you'll learn",
    heading: "In this webinar",
    headingAccent: "you'll learn",
    intro: "90 minutes live with Sandeep, followed by a live Q&A.",
    items: [
      {
        heading: "Why Germany",
        body: "The EU's #1 tenant country and the housing gap that is not going away.",
      },
      {
        heading: "The 6 biggest mistakes expats make",
        body: "Starting with buying their own home first.",
      },
      {
        heading: "Real numbers",
        body: "One apartment, three strategies, and what each does for your cash flow and taxes.",
      },
      {
        heading: "How landlords legally lower their tax bill",
        body: "Interest, depreciation and renovation.",
      },
      {
        heading: "The step-by-step path",
        body: "From first call to notary, in English.",
      },
    ],
    includedTitle: "Included",
    included: ["Live Q&A with Sandeep", "Replay for registered participants", "Access link by email before the start"],
  },

  whyGermany: {
    eyebrow: "Why Germany",
    heading: "Why",
    headingAccent: "Germany?",
    bandWords: ["Tenants.", "Shortage.", "Time."],
    stats: [
      {
        value: "53.5 %",
        label: "of people in Germany rent: the highest share in the EU",
        sublabel: "Source: Eurostat / Destatis",
      },
      {
        value: "206,600",
        label: "homes built in 2025, compared with 400,000+ needed per year",
        sublabel: "As of 2025",
      },
      {
        value: "10 years",
        label: "hold a rental property this long and the gain on sale is tax-free",
        sublabel: "Under current law",
      },
    ],
  },

  speaker: {
    eyebrow: "Your host",
    name: "Sandeep",
    role: "Founder of Sandeep Real Estate",
    bio: [
      "Born and raised in Germany, Sandeep started in financial consulting in 2017 and bought his first property in 2020.",
      "Today he owns 8 properties in Germany and has helped more than 200 internationals buy theirs.",
      "His mission: help 10,000 expats turn their tax bill into real estate.",
    ],
    photoAlt: "Sandeep Singh in a suit outside an office building",
    yearsValue: "7+",
    yearsLabel: "years experience",
  },

  faq: {
    eyebrow: "FAQ",
    heading: "Got questions?",
    headingAccent: "Here are the answers.",
    items: [
      {
        q: "Is the webinar really free?",
        a: "Yes. There is no cost and no obligation.",
      },
      {
        q: "Do I need German?",
        a: "No. The webinar, our team and our notaries work in English.",
      },
      {
        q: "I don't have much equity. Is this still relevant?",
        a: "Yes. We show which financing options exist, and what the requirements are.",
      },
      {
        q: "Will there be a recording?",
        a: "Registered participants receive a replay for a limited time.",
      },
      {
        q: "Is this tax or investment advice?",
        a: "No. The webinar explains general principles. Your individual situation is reviewed in a personal call.",
      },
      {
        q: "Why do you need my phone number?",
        a: "We confirm your registration with a short code by WhatsApp or SMS, so nobody can sign up with your details. It also lets us reach you if anything about the date changes.",
      },
    ],
  },

  final: {
    eyebrow: "Save your seat",
    heading: "Your tax bill is already paid.",
    headingAccent: "The question is whether it builds anything for you.",
    intro: "90 minutes live with Sandeep, plus Q&A. In English and free of charge.",
    whenLabel: "When",
    whereLabel: "Where",
    whereValue: "Live online, link by email",
    priceLabel: "Price",
    priceValue: "Free of charge",
    disclaimer:
      "This webinar provides general information about real estate in Germany and does not constitute tax, legal or investment advice. Individual results depend on personal circumstances.",
  },

  form: {
    ...home.ebook.form,
    title: "Save your free seat",
    intro: "Leave your details and we'll email you the confirmation and the access link.",
    codeSubmit: "Confirm and register",
    privacy: "We'll email you about this webinar: the confirmation, reminders and the replay. More in our",
    submit: "Register for free",
  },

  thanks: {
    title: "Registration confirmed",
    heading: "You're in!",
    headingAccent: "Your seat in the webinar is saved.",
    intro: "Check your inbox: your confirmation email is on its way. Best put the date in your calendar now.",
    whenLabel: "Date",
    calendarGoogle: "Add to Google Calendar",
    calendarIcs: "Outlook / Apple Calendar (.ics)",
    nextTitle: "What happens next",
    next: [
      "Before the start we'll email you the access link and a reminder.",
      "Write down your questions. Sandeep answers them live in the Q&A.",
      "Can't make it live? Registered participants receive a replay for a limited time.",
    ],
    ctaLead: "Don't want to wait for the webinar?",
    cta: home.cta,
  },
} satisfies WebinarContent;
