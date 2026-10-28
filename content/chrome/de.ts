import type { ChromeContent } from "./types";

/**
 * German copy — formal Sie-form, real-estate-professional register.
 * ~99% of leads arrive from German-language Instagram ads, so this is the
 * primary version, not a translation afterthought.
 */
export const de = {
  announcement: {
    // Eine Bandbreite, keine exakte Zahl — dieser String steht im HTML jeder Seite.
    text: "Nürnberg Südstadt - abgeschlossen, alle Einheiten verkauft bzw. reserviert",
    ctaLabel: "Zum Objekt",
  },

  nav: {
    dealsLabel: "Angebote 🔥",
    dropdownHeading: "Angebote",
    soldLabel: "Verkauft",
    dropdownSeeAll: "Zum Angebot der Woche",
    howItWorks: "So funktioniert's",
    trackRecord: "Erfolgsbilanz",
    contact: "Kontakt",
    clientLogin: "Kunden-Login",
    bookConsultation: "Beratung vereinbaren",
    logoAlt: "Sandeep Real Estate",
    menu: "Menü",
  },

  footer: {
    logoAlt: "Sandeep Real Estate",
    tagline:
      "Langfristiger Vermögensaufbau durch sichere, steueroptimierte Immobilien in Deutschland.",
    companyHeading: "Unternehmen",
    // Jeder href hier muss auch ankommen. "/..." wird von SiteFooter mit der
    // Sprache versehen. Über uns / Team / Karriere zeigten im Mock auf
    // Abschnitte, die es nicht gibt.
    companyLinks: [
      { label: "So funktioniert's", href: "/#how" },
      { label: "Erfolgsbilanz", href: "/#numbers" },
      { label: "Der Ablauf", href: "/#pathway" },
    ],
    resourcesHeading: "Ressourcen",
    resourcesLinks: [
      { label: "Angebot der Woche", href: "/deal-of-the-week" },
      { label: "Steuerbeispiel", href: "/#tax-example" },
      { label: "Kundenstimmen", href: "/#testimonials" },
    ],
    legalHeading: "Rechtliches",
    impressum: "Impressum",
    datenschutz: "Datenschutz",
    agb: "Nutzungsbedingungen",
    cookies: "Cookie-Richtlinie",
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
