import type { ChromeContent } from "./types";

/** English copy, carried over verbatim from the design mock. */
export const en = {
  announcement: {
    // A band, not an exact figure — this string ships in every page's HTML.
    text: "Nuremberg Südstadt - closed, all units sold or reserved",
    ctaLabel: "See the building",
  },

  nav: {
    dealsLabel: "Deals 🔥",
    dropdownHeading: "Deals",
    soldLabel: "Sold",
    dropdownSeeAll: "See deal of the week",
    howItWorks: "How it works",
    trackRecord: "Track record",
    contact: "Contact",
    clientLogin: "Client login",
    bookConsultation: "Book a consultation",
    logoAlt: "Sandeep Real Estate",
    menu: "Menu",
    landingInfo: "Free strategy call · 30 min",
    landingInfoEbook: "Free e-book · instant download",
    landingInfoWebinar: "Free live webinar",
  },

  footer: {
    logoAlt: "Sandeep Real Estate",
    tagline: "Long-term wealth through safe, tax-optimised German real estate.",
    impressum: "Impressum",
    datenschutz: "Privacy policy",
    agb: "Terms of service",
    cookies: "Cookie policy",
    copyright: "© 2026 Sandeep Real Estate. All rights reserved.",
    badgeGdpr: "GDPR Compliant",
    badgeSsl: "SSL Secured",
    badgeLocation: "Munich, Germany",
    disclaimer:
      "All figures are examples and do not constitute guaranteed returns. Real estate investments involve risks and require individual assessment. This website does not provide tax, legal, or investment advice.",
  },

  consent: {
    title: "Cookies for advertising",
    text: "With your consent we use the Meta Pixel (Meta Platforms Ireland Ltd.) to measure how well our ads work and to show you relevant ads on Facebook and Instagram. This sets cookies and passes data such as your IP address to Meta, possibly also to the USA. Without your consent nothing is loaded. You can change your choice at any time under \u201cCookie settings\u201d at the bottom of every page.",
    accept: "Accept",
    decline: "Decline",
    privacyLink: "Privacy policy",
    settings: "Cookie settings",
  },

  langSwitch: {
    de: "DE",
    en: "EN",
  },
} satisfies ChromeContent;
