import type { ChromeContent } from "./types";

/** English copy, carried over verbatim from the design mock. */
export const en = {
  announcement: {
    // A band, not an exact figure — this string ships in every page's HTML.
    text: "New Leipzig portfolio — 14 units, 4 – 5% net yield",
    ctaLabel: "See the report",
  },

  nav: {
    dealsLabel: "Deals 🔥",
    dropdownHeading: "Available deals",
    dropdownSeeAll: "See deal of the week",
    howItWorks: "How it works",
    trackRecord: "Track record",
    contact: "Contact",
    clientLogin: "Client login",
    bookConsultation: "Book a consultation",
    logoAlt: "Sandeep Real Estate",
  },

  footer: {
    logoAlt: "Sandeep Real Estate",
    tagline: "Long-term wealth through safe, tax-optimised German real estate.",
    companyHeading: "Company",
    companyLinks: [
      { label: "About", href: "#about" },
      { label: "Team", href: "#team" },
      { label: "Careers", href: "#careers" },
    ],
    resourcesHeading: "Resources",
    resourcesLinks: [
      { label: "Insights", href: "#insights" },
      { label: "Guides", href: "#guides" },
      { label: "FAQ", href: "#faq" },
    ],
    legalHeading: "Legal",
    impressum: "Impressum",
    datenschutz: "Privacy policy",
    agb: "Terms & conditions",
    copyright: "© 2026 Sandeep Real Estate. All rights reserved.",
    badgeGdpr: "GDPR Compliant",
    badgeSsl: "SSL Secured",
    badgeLocation: "Munich, Germany",
    disclaimer:
      "All figures are examples and do not constitute guaranteed returns. Real estate investments involve risks and require individual assessment. This website does not provide tax, legal, or investment advice.",
  },

  langSwitch: {
    de: "DE",
    en: "EN",
  },
} satisfies ChromeContent;
