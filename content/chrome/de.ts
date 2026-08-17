import type { ChromeContent } from "./types";

/**
 * German copy — formal Sie-form, real-estate-professional register.
 * ~99% of leads arrive from German-language Instagram ads, so this is the
 * primary version, not a translation afterthought.
 */
export const de = {
  announcement: {
    // Eine Bandbreite, keine exakte Zahl — dieser String steht im HTML jeder Seite.
    text: "Neues Leipzig-Portfolio — 14 Einheiten, 4 – 5 % Nettorendite",
    ctaLabel: "Zum Bericht",
  },

  nav: {
    dealsLabel: "Angebote 🔥",
    dropdownHeading: "Verfügbare Angebote",
    dropdownSeeAll: "Zum Angebot der Woche",
    howItWorks: "So funktioniert's",
    trackRecord: "Erfolgsbilanz",
    contact: "Kontakt",
    clientLogin: "Kunden-Login",
    bookConsultation: "Beratung vereinbaren",
    logoAlt: "Sandeep Real Estate",
  },

  footer: {
    logoAlt: "Sandeep Real Estate",
    tagline:
      "Langfristiger Vermögensaufbau durch sichere, steueroptimierte Immobilien in Deutschland.",
    companyHeading: "Unternehmen",
    companyLinks: [
      { label: "Über uns", href: "#about" },
      { label: "Team", href: "#team" },
      { label: "Karriere", href: "#careers" },
    ],
    resourcesHeading: "Ressourcen",
    resourcesLinks: [
      { label: "Einblicke", href: "#insights" },
      { label: "Leitfäden", href: "#guides" },
      { label: "Häufige Fragen", href: "#faq" },
    ],
    legalHeading: "Rechtliches",
    impressum: "Impressum",
    datenschutz: "Datenschutz",
    agb: "AGB",
    copyright: "© 2026 Sandeep Real Estate. Alle Rechte vorbehalten.",
    badgeGdpr: "DSGVO-konform",
    badgeSsl: "SSL-gesichert",
    badgeLocation: "München, Deutschland",
    disclaimer:
      "Alle Angaben sind Beispiele und stellen keine garantierten Renditen dar. Immobilieninvestitionen sind mit Risiken verbunden und erfordern eine individuelle Prüfung. Diese Website bietet keine Steuer-, Rechts- oder Anlageberatung.",
  },

  langSwitch: {
    de: "DE",
    en: "EN",
  },
} satisfies ChromeContent;
