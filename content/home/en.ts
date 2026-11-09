import type { HomeContent } from "./types";

/** English copy, carried over from the design mock (bands/testimonials verbatim). */
export const en = {
  cta: "Yes, I want my free strategy call!",

  hero: {
    badge: "Free strategy call",
    eyebrow: "Followed by 20,000+ Investors & Professionals",
    heading: "How expats",
    headingAccent: "save tax with property",
    headingTail: "and build long-term wealth",
    subheading: "... guided from the first question to the notary.",
    chips: ["30 minutes", "No obligation", "100% free"],
    instagram: { handle: "@realestate.sandeep_", followers: "26,000+", label: "followers on Instagram" },
    ebookBadge: "Free e-book for expats",
    ebookChips: ["100% free", "Instant download", "2026 worked examples"],
    portraitAlt: "Sandeep, licensed real estate agent",
    verifiedTitle: "Verified Expert",
    verifiedSubtitle: "Licensed Real Estate Agent",
  },

  statsRow: {
    transactionVolume: { label: "Transaction Volume", value: "€20M+" },
    investors: { label: "Investors & Professionals", value: "20K+" },
    partners: { label: "Bank & Developer Partners", value: "50+" },
    guided: { label: "End-to-End Guided", value: "100%" },
  },

  trust: {
    caption: "Trusted by buyers relocating from",
    logos: ["SAP", "Siemens", "Allianz", "BMW", "Zalando"],
  },

  reel: {
    eyebrow: "Introduction",
    watermark: "PROPERTY",
    heading: "Why",
    headingAccent: "Germany?",
    body: "More people rent here than almost anywhere else in Europe, and too little gets built. Sandeep explains why that makes German property so interesting for investors.",
    embedTitle: "Sandeep Real Estate reel: Why Germany?",
    embedLabel: "Instagram reel",
    embedNotice:
      "Loading this reel connects your browser to Instagram (Meta Platforms Ireland Ltd.), which may transfer data to Meta.",
    embedButtonLabel: "Load reel",
    embedProvider: "Meta Platforms Ireland Ltd.",
    embedPrivacyLabel: "Privacy policy",
  },

  howItWorks: {
    eyebrow: "How it works",
    heading: "Three things we do",
    headingAccent: "before you sign anything.",
    intro:
      "In the free strategy call we work through your situation in concrete numbers - net, after tax, and all the way to the notary.",
    cards: [
      {
        heading: "Tax modelling before you buy",
        body: "AfA depreciation and Grunderwerbsteuer calculated against your income.",
        linkLabel: "See the method",
      },
      {
        heading: "Yields stated net",
        body: "Every figure is after Nebenkosten and management.",
        linkLabel: "How we calculate yield",
      },
      {
        heading: "Through to the notary",
        body: "Financing, contract review and the Notartermin - handled, in German.",
        linkLabel: "What we handle",
      },
    ],
  },

  trackRecord: {
    eyebrow: "Track record",
    heading: "Numbers we are willing",
    headingAccent: "to put in writing.",
    bandWords: ["Structured.", "Transparent.", "Guided."],
    stats: [
      { label: "Average net yield", value: "4.6%", sublabel: "Across 2026 completions" },
      { label: "Median time to notary", value: "21 days", sublabel: "From first call" },
      { label: "Buyers advised", value: "340+", sublabel: "Since 2019" },
      { label: "Average AfA saving", value: "€3,100", sublabel: "Per year, per unit" },
    ],
  },

  pathway: {
    eyebrow: "The process",
    heading: "The Expat Property",
    headingAccent: "Pathway™",
    intro:
      "A proven end-to-end system for expats investing in German real estate, from strategy to ownership.",
    steps: [
      {
        heading: "Strategy & Investment Clarity",
        body: "Every investment starts with clarity. We define your personal goals, timeline, budget and risk profile, aligned with the German market. No emotional decisions, only structure.",
      },
      {
        heading: "Financing & Banking Network",
        body: "German real estate works through banks. We connect you with banks experienced with expats, structure financing for international income, and run early feasibility checks.",
      },
      {
        heading: "Property Sourcing via Nationwide Network",
        body: "Access on- and off-market investment opportunities through our developer and agent network across Germany. You don't search alone, you leverage an existing ecosystem.",
      },
      {
        heading: "Due Diligence, Numbers & Risk Transparency",
        body: "No blind buying. Every decision must make sense on paper, clear cost and cash-flow overview, market assessment, and risk factors explained openly and honestly.",
      },
      {
        heading: "Notary & Transaction Execution",
        body: "Germany is a notary-driven market. We handle preparation, coordination, and clear explanation of the purchase process, no confusion, no surprises, full transparency.",
      },
      {
        heading: "After-Sales, Handover & Rental Setup",
        body: "The journey doesn't end at the notary. We support you with handover coordination, tenant setup, and next-steps guidance. Ownership is the beginning, not the end.",
      },
    ],
    photoAlt: "Sandeep at a chessboard",
    yearsLabel: "Years of experience in real estate",
    yearsValue: "12",
  },

  ebook: {
    badgeTop: "Free",
    badgeBottom: "e-book",
    coverAlt: "Cover of the e-book \u201cReal Estate Instead of Taxes\u201d by Sandeep Singh",
    heading: "Get the free e-book",
    headingAccent: "\u201cReal Estate Instead of Taxes\u201d",
    body: "How Blue Card holders and international professionals legally turn their German tax bill into property they own - with real worked examples on the 2026 tax tariff.",
    points: [
      "Why expats on good salaries hit the 42% tax rate so early.",
      "Depreciation, interest and renovation: the three biggest tax levers.",
      "What happens to your property if you leave Germany again.",
    ],
    noteTitle: "Good to know",
    noteBody: "Simplified examples, not individual tax advice.",
    cta: "Yes, I want the free e-book!",
    form: {
      title: "Your free e-book",
      intro: "Leave your details - then download the e-book straight away.",
      nameLabel: "Name",
      namePlaceholder: "Alex Meyer",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      phoneLabel: "Phone",
      phonePlaceholder: "151 23456789",
      phoneCountryLabel: "Country code",
      codeTitle: "Please confirm your number",
      codeIntro: "We sent a 6-digit code by {channel} to {phone}.",
      codeLabel: "Code",
      codeSubmit: "Confirm and open the e-book",
      codePending: "Checking …",
      codeResend: "Send a new code",
      codeResent: "A new code is on its way.",
      codeViaSms: "No code? Send it by SMS",
      codeChangeNumber: "Change number",
      codeAttemptsLeft: "{n} attempts left.",
      channelNames: { whatsapp: "WhatsApp", sms: "SMS", email: "email", telegram: "Telegram", voice: "phone call" },
      privacy: "We'll also send you the e-book by email and may get in touch about your request. More in our",
      privacyLink: "privacy policy",
      submit: "Download the e-book now",
      pending: "One moment …",
      close: "Close",
      errorBody: "That didn't work. Please try again or email us at info@sa-real.de.",
      fieldErrors: {
        required: "Required",
        invalid_email: "Please enter a valid email address",
        invalid_phone: "Please enter a valid phone number",
        invalid_code: "Please enter the 6-digit code",
        incorrect_code: "That code isn't right.",
        expired: "The code has expired. Please request a new one.",
        attempts_exhausted: "Too many attempts. Please request a new code.",
        rate_limited: "Too many requests. Please try again in a few minutes.",
        generic: "Please check your details",
      },
    },
  },

  dealBand: {
    eyebrow: "Deal of the week",
    heading: "One building a week,",
    headingAccent: "released to the waiting list first.",
    bodyPrefix: "This week:",
    bodyMiddle: "prices",
    ctaLabel: "See deal of the week",
    lockedRows: [{ label: "Monthly rent" }, { label: "Tax saving p.a." }, { label: "Exact purchase price" }],
    lockedCaption: "Full figures in your first call",
    soldTag: "Sold",
    soldBody: "Offer closed - all units are sold or reserved. The next building goes to the waiting list first again.",
    soldCta: "See the closed offer",
  },

  taxExample: {
    eyebrow: "Worked example",
    heading: "Two people, same salary.",
    headingAccent: "One pays far less tax.",
    personA: {
      label: "Person A · no property",
      salaryLabel: "Salary",
      salaryValue: "€80,000",
      propertyLabel: "Property",
      propertyValue: "None",
      deductionsLabel: "Deductions",
      deductionsValue: "€0",
      taxPaidLabel: "Tax paid",
      taxPaidValue: "€32,000",
      taxSavedLabel: "Tax saved",
      taxSavedValue: "€0",
    },
    personB: {
      label: "Person B · one investment flat",
      salaryLabel: "Salary",
      salaryValue: "€80,000",
      propertyLabel: "Property",
      propertyValue: "€350,000 flat",
      deductionsLabel: "Deductions",
      deductionsValue: "€18,000",
      taxPaidLabel: "Tax paid",
      taxPaidValue: "€14,000",
      taxSavedLabel: "Tax saved",
      taxSavedValue: "€18,000",
      taxSavedNote: "plus the property gain",
    },
    closingLine: "That is €1,500 a month, from owning one investment property.",
    disclaimer:
      "Illustrative example, not tax advice. Your figures depend on income, tax band and the property itself.",
  },

  beforeAfter: {
    eyebrow: "The difference",
    heading: "Buying property as an expat:",
    headingAccent: "on your own, or guided.",
    beforeTitle: "On your own",
    afterTitle: "With Sandeep Real Estate",
    before: [
      "You pay high taxes and don't know what an investment property would change.",
      "Your savings sit in an account and don't work for you.",
      "You don't know which bank will finance international income at all.",
      "Exposés quote gross yields - what is left net stays unclear.",
      "The notary, Grunderwerbsteuer and a contract in German feel opaque.",
      "You search alone and only see what the portals show.",
    ],
    after: [
      "Before you buy, you see what AfA depreciation does to your income.",
      "You have a clear strategy for goals, timeline, budget and risk.",
      "You talk to banks that are experienced with expats.",
      "Every yield is stated net, after Nebenkosten and management.",
      "We prepare the notary appointment and explain every step plainly.",
      "You get access to on- and off-market properties.",
    ],
  },

  gallery: {
    eyebrow: "A look inside",
    heading: "What a refurbished",
    headingAccent: "property looks like.",
    intro: "Photos from apartments after refurbishment - new floors, new bathrooms, new kitchens.",
    photos: [
      { src: "/assets/property-kitchen.jpg", alt: "New fitted kitchen with wooden floor after refurbishment", caption: "Kitchen" },
      { src: "/assets/property-hallway.jpg", alt: "Hallway with herringbone parquet and exposed timber beams", caption: "Hallway" },
      { src: "/assets/property-shower.jpg", alt: "New shower room with glass enclosure", caption: "Shower room" },
      { src: "/assets/property-attic-bath.jpg", alt: "Attic bathroom with glass shower under the sloped ceiling", caption: "Attic bathroom" },
    ],
  },

  testimonials: {
    eyebrow: "Client stories",
    heading: "What buyers say",
    headingAccent: "after the notary.",
    intro: "Real buyers. Real properties. Real notary appointments.",
    items: [
      {
        initial: "D",
        name: "Debarshi",
        heading: "Great understanding & transparency",
        quote:
          "Hereby I would like to thank Sandeep and his team for everything. They just made everything smooth for us from property selection, viewing, financing till notary and all other bureaucratic process. And the best part is their transparency and understanding. Sandeep is one of those few guys who concerns more about clients' betterment over his own profit. Hats off to his work. I wish him all the success in his life, and cheers for many more apartments to go with him together.",
        imageAlt:
          "Clients with a Sandeep Real Estate adviser outside an office building in Düsseldorf",
        photo: "/assets/testimonial-debarshi.jpg",
        photoWidth: 1200,
        photoHeight: 1600,
        photoPosition: "center 38%",
      },
      {
        initial: "K",
        name: "Khushpreet",
        heading: "Strong support from the entire team",
        quote:
          "From the very first call, the whole team made the process feel structured and calm. Sandeep provided the strategic overview, while Gagan and the team were always available for follow-ups, documents and coordination. Every step was explained clearly and communication was fast and reliable. It really felt like a well-organized team working together in my best interest.",
        imageAlt:
          "Client holding contract documents alongside an adviser outside the building entrance",
        photo: "/assets/testimonial-khushpreet.jpg",
        photoWidth: 900,
        photoHeight: 1600,
        photoPosition: "center 30%",
      },
      {
        initial: "R",
        name: "Rajesh & Meena",
        heading: "Professional team that actually cares about details",
        quote:
          "What impressed me most was how well everything was handled behind the scenes. Gagan and the team took care of all the coordination, documents and questions in a very professional and patient way, while Sandeep focused on the bigger picture and strategy. Nothing felt chaotic or unclear. You can tell this team values transparency, preparation and long-term client success.",
        imageAlt:
          "A client couple with a Sandeep Real Estate adviser outside an office building in Düsseldorf",
        photo: "/assets/testimonial-rajesh-meena.jpg",
        photoWidth: 1200,
        photoHeight: 1600,
        photoPosition: "center 38%",
      },
      {
        initial: "A",
        name: "Arun & Nilam",
        heading: "Professional, transparent and very patient",
        quote:
          "The entire process felt very professional from the first call onwards. Every question was answered patiently, even the basic ones. I never felt judged or pushed. Everything was transparent, from numbers to risks. You really feel that long-term relationships matter more here than quick deals.",
        imageAlt:
          "A client couple holding contract documents on the steps of a building, with an adviser",
        photo: "/assets/testimonial-arun-nilam.jpg",
        photoWidth: 1200,
        photoHeight: 1600,
        photoPosition: "center 32%",
      },
      {
        initial: "B",
        name: "Berkem",
        heading: "Feels like a partner, not a broker",
        quote:
          "This didn't feel like talking to a broker, but more like talking to a partner who actually cares about your financial future. The advice was honest, realistic and tailored to my situation. I can genuinely recommend this to anyone who wants to invest in Germany the right way, especially as a foreigner.",
        imageAlt:
          "Client in conversation with a Sandeep Real Estate adviser",
        photo: "/assets/testimonial-berkem.jpg",
        photoWidth: 1080,
        photoHeight: 1350,
        photoPosition: "center 26%",
      },
    ],
  },

  contact: {
    eyebrow: "Next step",
    watermark: "STRATEGY",
    heading: "Thirty minutes,",
    headingAccent: "no obligation.",
    body: "We look at your income, your equity and what that actually buys.",
    photoAlt: "Sandeep in a suit outside an office building",
    firstNameLabel: "First name",
    firstNamePlaceholder: "Alex",
    lastNameLabel: "Last name",
    lastNamePlaceholder: "Meyer",
    emailLabel: "Email",
    emailPlaceholder: "you@company.com",
    phoneLabel: "Phone",
    phonePlaceholder: "+49 151 23456789",
    goalLabel: "Goal",
    goalOptions: [
      { value: "rental-income", label: "Rental income" },
      { value: "capital-growth", label: "Capital growth" },
      { value: "own-use", label: "Own use" },
    ],
    submitLabel: "Request a consultation",
    submitPendingLabel: "Sending …",
    successTitle: "Request received",
    successBody: "Thank you. We'll be in touch shortly to arrange a time.",
    errorTitle: "Something went wrong",
    errorBody: "Please try again, or email us directly at info@sa-real.de.",
    fieldErrors: {
      required: "This field is required",
      invalid_email: "Please enter a valid email address",
      invalid_phone: "Please enter a valid phone number",
      invalid_goal: "Please select an option",
      generic: "Please check your details",
    },
  },
} satisfies HomeContent;
