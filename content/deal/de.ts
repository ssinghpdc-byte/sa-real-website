import type { DealPageContent } from "./types";

/**
 * German copy — formal Sie-form, real-estate-investment-marketing register.
 * Primary version: ~99% of leads arrive from German-language Instagram ads.
 *
 * Strings flagged “REVIEW:” in a trailing comment are ones a native speaker
 * should sanity-check before launch (register/idiom judgement calls) — see
 * the final report for the consolidated list.
 */
export const de = {
  meta: {
    title: "Angebot der Woche",
    description:
      "Wohnhaus von 1958 in der Nürnberger Südstadt, 17 Einheiten - die Sanierung ist im Jahr des Kaufs als Erhaltungsaufwand abzugsfähig. Sieben Einheiten sind reserviert, zehn noch verfügbar.",
  },

  hero: {
    overline: "Angebot der Woche · Jeden Montag aktualisiert",
    pillStatus: "Reservierung geöffnet",
    pillWaitlist: "Nur für die Warteliste",
    subheadline: "", // left empty on purpose — page falls back to deal.district
    body: "Das Besondere an diesem Haus ist nicht die Miete, sondern die Steuer: Die komplette Sanierung wird als Erhaltungsaufwand gebucht und ist damit im Jahr des Kaufs abzugsfähig - nicht über Jahrzehnte verteilt. Dazu eine etablierte Südstadt-Adresse mit stabiler Mietnachfrage.",
    ctaJoin: "Zur Warteliste anmelden",
    ctaCall: "Erstgespräch anfragen",
    listNote: "Sieben der 17 Einheiten sind bereits reserviert - es sind die sieben kleinsten. Alles, was noch offen ist, hat 60 m² oder mehr.",
    // Bleiben für künftige Objekte mit echtem Verkaufsstart in der Zukunft:
    // dieses Haus verkauft bereits, deshalb rendert die Seite die Karte
    // „Anmeldung geöffnet“ statt eines Countdowns.
    countdownEyebrow: "Reservierung öffnet in",
    countdownFooter: "Die Warteliste erhält 48 Stunden Vorsprung.",
  },

  sold: {
    pill: "Abgeschlossen · Verkauft",
    listNote: "Alle Einheiten sind verkauft bzw. reserviert - eine Reservierung ist nicht mehr möglich.",
    cardEyebrow: "Status",
    cardHeadline: "Dieses Angebot ist abgeschlossen.",
    cardBody: "Alle Einheiten sind verkauft bzw. reserviert. Sprechen Sie uns an, wenn Sie beim nächsten Objekt dabei sein möchten.",
    cta: "Erstgespräch für das nächste Objekt",
  },

  countdown: {
    elapsedEyebrow: "Reservierung",
    elapsedHeadline: "Die Anmeldung ist jetzt geöffnet.",
    elapsedBody: "Zehn der 17 Einheiten sind noch offen. Unterlagen und Reservierungen werden in der Reihenfolge der Anfragen bearbeitet.",
  },

  facts: {
    locationLabel: "Lage",
    locationValue: "Nürnberg, Südstadt",
    unitsLabel: "Einheiten",
    unitsValue: "17 im Haus · 10 verfügbar",
    roomsLabel: "Zimmer",
    roomsValue: "2 – 4 Zimmer",
    livingSpaceLabel: "Wohnfläche",
    builtRenovatedLabel: "Baujahr · Sanierung",
    builtRenovatedValue: "1958 · Fertigstellung 2027",
    priceRangeLabel: "Preisspanne",
    yieldLabel: "Indikative Bruttorendite",
    taxLabel: "Erhaltungsaufwand im 1. Jahr",
    taxNote: "Abzug von der Steuerbemessungsgrundlage, keine Rückzahlung.",
    chips: [
      "Sanierung zum Festpreis",
      "Einbauküche & neues Bad inklusive",
      "Fertigstellung und Erstvermietung 08/2027",
      "Vermietung nach Zimmern (WG-Standard)",
      "Vier Einheiten vermietet übernehmbar",
    ],
    disclaimer:
      "Exakte Kaufpreise, der Erhaltungsaufwand je Einheit und die vollständige Kostenaufstellung erhält ausschließlich die Warteliste - nicht auf dieser Seite. Der Erhaltungsaufwand mindert Ihr zu versteuerndes Einkommen; was tatsächlich bei Ihnen ankommt, ist die Steuer, die Sie darauf nicht mehr zahlen. Keine Steuerberatung - die Prüfung übernimmt Ihr Steuerberater.",
  },

  whySignUp: {
    eyebrow: "Warum dieses Objekt",
    heading: "Der Steuervorteil ist der Grund. Die Lage ist der zweite.",
    points: [
      {
        number: "01",
        title: "Die Sanierung ist im Kaufjahr abzugsfähig",
        body: "Elf der 17 Einheiten werden vor Übergabe auf WG-Standard saniert. Die Kosten werden als Erhaltungsaufwand gebucht, nicht aktiviert - sie mindern Ihr zu versteuerndes Einkommen im Jahr des Kaufs, statt über Jahrzehnte abgeschrieben zu werden.",
      },
      {
        number: "02",
        title: "Etablierte Südstadt-Adresse, Vermietung nach Zimmern",
        body: "Ein Haus von 1958 in einer Straße mit konstant starker Mietnachfrage. Vermietet wird nach Zimmern, nicht als ganze Wohnung - deshalb liegt die Bruttorendite bei den sanierten Einheiten näher an 5,2 % als an 4 %.",
      },
      {
        number: "03",
        title: "Das Baurisiko liegt beim Verkäufer",
        body: "Die Baufirma des Verkäufers saniert zum Festpreis nach Sanierungsvereinbarung - Umfang und Kosten stehen vor der Unterschrift fest. Fertigstellung und Erstvermietung sind für August 2027 vorgesehen. Sie sind Käufer, nicht Bauträger.",
      },
    ],
  },

  timeline: {
    eyebrow: "Zeitplan",
    heading: "Drei Termine, die zählen.",
    rows: [
      { date: "Jetzt", body: "Unterlagen, Grundrisse und die Steuerrechnung je Einheit gehen an die Warteliste" },
      { date: "Laufend", body: "Reservierung geöffnet - sieben Einheiten sind vergeben, zehn noch offen" },
      { date: "08/2027", body: "Fertigstellung der Sanierung und garantierte Erstvermietung" },
    ],
    costBreakdownCaption: "Kostenaufstellung · nur Warteliste",
  },

  gallery: {
    open: "Bild vergrößern",
    close: "Schließen",
    previous: "Vorheriges Bild",
    next: "Nächstes Bild",
    counter: "{current} von {total}",
  },

  waitlist: {
    eyebrow: "Warteliste",
    heading: "Sichern Sie sich den ersten Zugang zu diesem Objekt.",
    body: "Die Anmeldung ist kostenlos und unverbindlich. Sie können die Warteliste jederzeit mit einem Klick wieder verlassen.",
    phoneNote: "Lieber persönlich? +49 178 6265463",
    form: {
      firstNameLabel: "Vorname",
      firstNamePlaceholder: "Alex",
      lastNameLabel: "Nachname",
      lastNamePlaceholder: "Meyer",
      emailLabel: "E-Mail",
      emailPlaceholder: "sie@unternehmen.de",
      phoneLabel: "Telefon",
      phonePlaceholder: "+49 …",
      equityLabel: "Verfügbares Eigenkapital",
      equityOptions: {
        "up-to-20k": "Bis 20.000 €",
        "20k-50k": "20.000 € - 50.000 €",
        "over-50k": "Über 50.000 €",
      },
      submitLabel: "Zur Warteliste anmelden",
      submittingLabel: "Wird gesendet …",
      disclaimer: "Keine Verpflichtung. Wir kontaktieren Sie ausschließlich zu diesem Objekt.",
      success: {
        eyebrow: "Fast geschafft",
        heading: "Bitte bestätigen Sie Ihre E-Mail-Adresse.",
        body: "Wir haben Ihnen eine E-Mail geschickt. Erst nach Klick auf den Bestätigungslink sind Sie auf der Warteliste - bitte prüfen Sie auch Ihren Spam-Ordner.",
      },
      errors: {
        required: "Bitte füllen Sie dieses Feld aus.",
        invalid_email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        invalid_phone: "Bitte geben Sie eine gültige Telefonnummer ein.",
        invalid_enum: "Bitte treffen Sie eine Auswahl.",
        invalid_deal: "Dieses Angebot ist aktuell nicht verfügbar. Bitte laden Sie die Seite neu.",
        too_long: "Diese Eingabe ist zu lang.",
        bot_detected: "Ihre Anfrage konnte nicht verarbeitet werden. Bitte versuchen Sie es später erneut.",
        rate_limited: "Zu viele Versuche. Bitte versuchen Sie es in ein paar Minuten erneut.",
        server_error: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
      },
      genericErrorPrefix: "Die Anmeldung ist leider fehlgeschlagen. Bitte versuchen Sie es erneut oder schreiben Sie uns an",
      contactEmail: "info@sa-real.de",
    },
  },
} satisfies DealPageContent;
