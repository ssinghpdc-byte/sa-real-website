import { en as home } from "@/content/home/en";
import type { WebinarContent } from "./types";

/** English copy for /webinar. */
export const en = {
  meta: {
    title: "Free live webinar: Real Estate Instead of Taxes",
    description:
      "Live with Sandeep Singh: how expats in Germany use an investment property to save tax legally and build wealth. Free, online.",
  },
  cta: "Yes, save my free seat!",

  hero: {
    badge: "Free live webinar",
    heading: "How expats",
    headingAccent: "save tax with property",
    headingTail: "and build long-term wealth",
    subheading: "... explained live by Sandeep, with real worked examples and your questions.",
    chips: ["Live & online", "100% free"],
    countdownLabel: "The webinar starts in",
    proof: home.hero.eyebrow,
    portraitAlt: home.hero.portraitAlt,
    stampTitle: "Live with Sandeep",
    stampSubtitle: "Licensed Real Estate Agent",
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
    eyebrow: "Sound familiar?",
    heading: "A good salary, high taxes -",
    headingAccent: "and no plan for what to do about it.",
    intro: "That's where most of the international professionals we speak to start. You're not alone.",
    items: [
      {
        heading: "A heavy tax bill",
        body: "Every pay rise sends a bigger share to the tax office, and you don't know how to change that legally.",
      },
      {
        heading: "Money that isn't working",
        body: "Your savings sit in a bank account while inflation takes a slice of them every year.",
      },
      {
        heading: "An opaque market",
        body: "Banks, notary, property transfer tax and a purchase contract in German: where do you even start?",
      },
      {
        heading: "Who can you trust?",
        body: "Every exposé promises returns, but hardly anyone shows you what is left after costs.",
      },
    ],
    closing: "The answer isn't working harder - it's putting your income to work strategically.",
  },

  agenda: {
    eyebrow: "The webinar",
    heading: "What you'll learn",
    headingAccent: "in 60 minutes, live.",
    intro: "Not a sales pitch: what we normally explain in a strategy call, for everyone at once.",
    items: [
      {
        heading: "Why expats hit the 42% tax rate so early",
        body: "And what it costs you every year, worked through on a real salary.",
      },
      {
        heading: "The three tax levers of an investment property",
        body: "Depreciation (AfA), interest and renovation costs: how they work and where their limits are.",
      },
      {
        heading: "Financing on a Blue Card or international income",
        body: "What German banks want to see, and how much equity you realistically need.",
      },
      {
        heading: "From the first call to the notary",
        body: "The German buying process step by step, without the jargon.",
      },
      {
        heading: "The most common first-purchase mistakes",
        body: "Gross yields, the wrong location, no reserves - and how to avoid them.",
      },
    ],
    includedTitle: "Included",
    included: ["Live Q&A with Sandeep", "Worked examples on the 2026 tax rates", "Access link by email before the start"],
  },

  speaker: {
    eyebrow: "Your host",
    name: "Sandeep Singh",
    role: "Founder of Sandeep Real Estate · Licensed real estate agent",
    bio: [
      "Sandeep has worked in real estate for more than twelve years. With his team he guides international professionals through buying an investment property in Germany - from the first question to the notary and beyond.",
      "The team has advised more than 340 buyers since 2019, with over €20M in transaction volume. More than 26,000 people follow him on Instagram to understand how property in Germany works.",
      "In the webinar he shows how he runs the numbers with buyers: net, after tax and honest, risks included.",
    ],
    photoAlt: "Sandeep Singh in a suit outside an office building",
    yearsValue: "12",
    yearsLabel: "years of experience in real estate",
  },

  faq: {
    eyebrow: "FAQ",
    heading: "Got questions?",
    headingAccent: "Here are the answers.",
    items: [
      {
        q: "What does the webinar cost?",
        a: "Nothing. The webinar is free and there is no obligation of any kind.",
      },
      {
        q: "How do I join?",
        a: "After you register we email you the access link in good time before the start. No software needed: a browser on your laptop, tablet or phone is enough.",
      },
      {
        q: "What if I can't make the date?",
        a: "Register anyway. We'll email you about further dates.",
      },
      {
        q: "Who is the webinar for?",
        a: "International professionals and expats with a steady income in Germany who are thinking about a first or further investment property. No prior knowledge needed.",
      },
      {
        q: "Why do you need my phone number?",
        a: "We confirm your registration with a short code by WhatsApp or SMS, so nobody can sign up with your details. It also lets us reach you if anything about the date changes.",
      },
      {
        q: "Is this tax advice?",
        a: "No. We show simplified worked examples. What applies to your situation is something to confirm with your tax adviser.",
      },
    ],
  },

  final: {
    eyebrow: "Register now",
    heading: "Save your",
    headingAccent: "free seat.",
    intro: "One hour that shows you what your income can do for you, not just for the tax office.",
    whenLabel: "When",
    whereLabel: "Where",
    whereValue: "Live & online, link by email",
    priceLabel: "Price",
    priceValue: "Free",
  },

  form: {
    ...home.ebook.form,
    title: "Your seat in the live webinar",
    intro: "Leave your details - we'll email you the access link before the start.",
    codeSubmit: "Confirm and register",
    privacy: "We'll email you the access link and a reminder, and may get in touch about your registration. More in our",
    submit: "Register for free",
  },

  thanks: {
    title: "Registration confirmed",
    heading: "You're in!",
    headingAccent: "Your seat in the webinar is saved.",
    intro: "We'll email you the access link in good time before the start. Best put the date in your calendar now.",
    whenLabel: "Date",
    calendarGoogle: "Add to Google Calendar",
    calendarIcs: "Calendar file (.ics)",
    nextTitle: "What happens next",
    next: [
      "Before the webinar you'll get an email with the access link.",
      "Write down your questions - Sandeep answers them live.",
      "After the webinar you can book a free strategy call about your own situation.",
    ],
    ctaLead: "Don't want to wait for the webinar?",
    cta: home.cta,
  },
} satisfies WebinarContent;
