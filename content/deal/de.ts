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
      "Sanierter Altbau in Leipzig-Südvorstadt, 12 Einheiten — vor Markteinführung nur für die Warteliste sichtbar.",
  },

  hero: {
    overline: "Angebot der Woche · Jeden Montag aktualisiert",
    pillStatus: "Noch nicht veröffentlicht",
    pillWaitlist: "Nur für die Warteliste",
    subheadline: "", // left empty on purpose — page falls back to deal.district
    body: "Verkaufsstart in wenigen Tagen. Die Warteliste sieht das Objekt zuerst und kann zuerst reservieren.",
    ctaJoin: "Zur Warteliste anmelden",
    ctaCall: "Direkt anrufen",
    callHref: "tel:+4915112345678",
    listNote: "So funktioniert die Warteliste: Unterlagen zuerst, Reservierung 48 Stunden vor Veröffentlichung.",
    countdownEyebrow: "Reservierung öffnet in",
    countdownFooter: "Die Warteliste erhält 48 Stunden Vorsprung.",
  },

  countdown: {
    elapsedEyebrow: "Reservierung",
    elapsedHeadline: "Das Fenster ist geöffnet.",
    elapsedBody: "Wenden Sie sich direkt an uns — verbliebene Einheiten werden nach Eingang vergeben.", // REVIEW
  },

  facts: {
    locationLabel: "Lage",
    locationValue: "Leipzig, Südvorstadt",
    unitsLabel: "Einheiten",
    unitsValue: "12 auf 4 Etagen",
    roomsLabel: "Zimmer",
    roomsValue: "2 – 3 Zimmer",
    livingSpaceLabel: "Wohnfläche",
    builtRenovatedLabel: "Baujahr · Sanierung",
    builtRenovatedValue: "1908 · 2025",
    priceRangeLabel: "Preisspanne",
    yieldLabel: "Indikative Nettorendite",
    chips: [
      "Balkon bei den meisten Einheiten",
      "Aufzug",
      "Kellerabteil",
      "Einbauküchen",
      "Straßenbahn in 4 Minuten",
      "Vermietet oder frei bei Übergabe",
    ],
    disclaimer:
      "Exakte Preise, Angaben je Einheit und die vollständige Kostenaufstellung erhält ausschließlich die Warteliste — nicht auf dieser Seite.",
  },

  whySignUp: {
    eyebrow: "Warum sich früh anmelden",
    heading: "Die Warteliste kauft, bevor der Markt es sieht.", // REVIEW: literal-ish, may want a punchier German equivalent
    points: [
      {
        number: "01",
        title: "Sie sehen es Tage früher",
        body: "Grundrisse, Kosten und Besichtigungstermine erreichen die Warteliste, bevor das Gebäude irgendwo beworben wird.",
      },
      {
        number: "02",
        title: "Sie wählen die Einheit — nicht das, was übrig bleibt",
        body: "48 Stunden lang kann ausschließlich die Warteliste reservieren. Sechs Einheiten, und die besten Grundrisse gehen in diesem Fenster.",
      },
      {
        number: "03",
        title: "Sie entscheiden anhand echter Zahlen",
        body: "AfA, Finanzierung und Nettorendite werden vor Öffnung des Fensters gegen Ihr Einkommen durchgerechnet.",
      },
    ],
  },

  timeline: {
    eyebrow: "Zeitplan",
    heading: "Drei Termine, die entscheiden.",
    documentsBody: "Unterlagen und Besichtigungstermine gehen an die Warteliste",
    reservationBody: "Reservierungsfenster öffnet — 48 Stunden, nur Warteliste",
    publicBody: "Verbleibende Einheiten werden öffentlich veröffentlicht",
    floorPlanCaption: "Grundriss · Veröffentlichung siehe oben",
    facadeCaption: "Fassade · Veröffentlichung siehe oben",
    costBreakdownCaption: "Kostenaufstellung · nur Warteliste",
    bathroomAlt: "Saniertes Badezimmer",
  },

  waitlist: {
    eyebrow: "Warteliste",
    heading: "Sichern Sie sich den ersten Zugang zu diesem Objekt.",
    body: "Die Anmeldung ist kostenlos und unverbindlich. Sie können die Warteliste jederzeit mit einem Klick wieder verlassen.",
    phoneNote: "Lieber persönlich? +49 151 1234 5678",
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
        "under-50k": "Unter 50.000 €",
        "50k-100k": "50.000 € – 100.000 €",
        "100k-200k": "100.000 € – 200.000 €",
        "over-200k": "Über 200.000 €",
      },
      submitLabel: "Zur Warteliste anmelden",
      submittingLabel: "Wird gesendet …",
      disclaimer: "Keine Verpflichtung. Wir kontaktieren Sie ausschließlich zu diesem Objekt.",
      success: {
        eyebrow: "Fast geschafft",
        heading: "Bitte bestätigen Sie Ihre E-Mail-Adresse.",
        body: "Wir haben Ihnen eine E-Mail geschickt. Erst nach Klick auf den Bestätigungslink sind Sie auf der Warteliste — bitte prüfen Sie auch Ihren Spam-Ordner.",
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
