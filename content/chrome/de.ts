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
    landingInfo: "Kostenloses Strategiegespräch · 30 Min.",
    landingInfoEbook: "Gratis E-Book · Sofort-Download",
    landingInfoWebinar: "Kostenloses Live-Webinar",
  },

  footer: {
    logoAlt: "Sandeep Real Estate",
    tagline:
      "Langfristiger Vermögensaufbau durch sichere, steueroptimierte Immobilien in Deutschland.",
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

  consent: {
    title: "Cookies für Werbung",
    text: "Mit Ihrer Einwilligung nutzen wir das Meta-Pixel (Meta Platforms Ireland Ltd.), um den Erfolg unserer Anzeigen zu messen und Ihnen passende Werbung auf Facebook und Instagram zu zeigen. Dabei werden Cookies gesetzt und Daten wie Ihre IP-Adresse an Meta übermittelt, gegebenenfalls auch in die USA. Ohne Ihre Einwilligung wird nichts geladen. Sie können Ihre Wahl jederzeit unter \u201eCookie-Einstellungen\u201c unten auf jeder Seite ändern.",
    accept: "Akzeptieren",
    decline: "Ablehnen",
    privacyLink: "Datenschutzerklärung",
    settings: "Cookie-Einstellungen",
  },

  langSwitch: {
    de: "DE",
    en: "EN",
  },
} satisfies ChromeContent;
