import type { HomeContent } from "./types";

/**
 * German copy — formal Sie-form, real-estate-investment-marketing register.
 * ~99% of leads arrive from German-language Instagram ads, so this is the
 * primary version, not a translation of the English mock.
 *
 * Strings flagged "REVIEW:" in a trailing comment are ones a native speaker
 * should sanity-check before launch (see the report for the full list).
 */
export const de = {
  cta: "Ja, ich will mein kostenloses Strategiegespräch!",

  hero: {
    badge: "Kostenloses Strategiegespräch",
    eyebrow: "Über 20.000 Investoren und Fachkräfte folgen uns",
    heading: "Wie Sie als Expat",
    headingAccent: "mit Immobilien Steuern sparen",
    headingTail: "und Vermögen aufbauen",
    subheading: "... begleitet von der ersten Frage bis zum Notartermin.",
    chips: ["30 Minuten", "Unverbindlich", "100 % kostenlos"],
    instagram: { handle: "@realestate.sandeep_", followers: "26.000+", label: "Follower auf Instagram" },
    ebookBadge: "Gratis E-Book für Expats",
    ebookChips: ["100 % kostenlos", "Sofort-Download", "Rechenbeispiele 2026"],
    portraitAlt: "Sandeep, lizenzierter Immobilienmakler",
    verifiedTitle: "Verifizierter Experte",
    verifiedSubtitle: "Lizenzierter Immobilienmakler",
  },

  statsRow: {
    transactionVolume: { label: "Transaktionsvolumen", value: "20 Mio. €+" },
    investors: { label: "Investoren & Fachkräfte", value: "20.000+" },
    partners: { label: "Bank- & Bauträgerpartner", value: "50+" },
    guided: { label: "Vollständig begleitet", value: "100 %" },
  },

  trust: {
    caption: "Vertraut von Käufern, die aus diesen Unternehmen zu uns kommen",
    logos: ["SAP", "Siemens", "Allianz", "BMW", "Zalando"],
  },

  reel: {
    eyebrow: "Einführung",
    watermark: "IMMOBILIEN",
    heading: "Warum",
    headingAccent: "Deutschland?",
    body: "Mehr Menschen wohnen zur Miete als fast überall sonst in Europa, und es wird zu wenig gebaut. Sandeep erklärt, warum das den deutschen Immobilienmarkt für Investoren so interessant macht.",
    embedTitle: "Reel von Sandeep Real Estate: Warum Deutschland?",
    embedLabel: "Instagram-Reel",
    embedNotice:
      "Beim Laden dieses Reels stellt Ihr Browser eine Verbindung zu Instagram (Meta Platforms Ireland Ltd.) her, wodurch Daten an Meta übertragen werden können.",
    embedButtonLabel: "Reel laden",
    embedProvider: "Meta Platforms Ireland Ltd.",
    embedPrivacyLabel: "Datenschutz",
  },

  howItWorks: {
    eyebrow: "So funktioniert's",
    heading: "Drei Dinge, die wir klären,",
    headingAccent: "bevor Sie irgendetwas unterschreiben.",
    intro:
      "Im kostenlosen Strategiegespräch rechnen wir Ihre Situation konkret durch - netto, steuerlich und bis zum Notartermin.",
    cards: [
      {
        heading: "Steuerliche Modellierung vor dem Kauf",
        body: "AfA-Abschreibung und Grunderwerbsteuer werden konkret auf Ihr Einkommen gerechnet.",
        linkLabel: "Zur Methode",
      },
      {
        heading: "Renditen immer netto ausgewiesen",
        body: "Jede Zahl versteht sich nach Nebenkosten und Verwaltung.",
        linkLabel: "Wie wir die Rendite berechnen",
      },
      {
        heading: "Bis zum Notartermin begleitet",
        body: "Finanzierung, Vertragsprüfung und Notartermin - wir übernehmen das, auf Deutsch.",
        linkLabel: "Was wir übernehmen",
      },
    ],
  },

  trackRecord: {
    eyebrow: "Erfolgsbilanz",
    heading: "Zahlen, für die wir",
    headingAccent: "schriftlich einstehen.",
    bandWords: ["Strukturiert.", "Transparent.", "Begleitet."],
    stats: [
      { label: "Durchschnittliche Nettorendite", value: "4,6 %", sublabel: "Über alle Fertigstellungen 2026" },
      { label: "Median bis zum Notartermin", value: "21 Tage", sublabel: "Ab dem ersten Gespräch" },
      { label: "Beratene Käufer", value: "340+", sublabel: "Seit 2019" },
      { label: "Durchschnittliche AfA-Ersparnis", value: "3.100 €", sublabel: "Pro Jahr, pro Einheit" },
    ],
  },

  pathway: {
    eyebrow: "Der Prozess",
    heading: "The Expat Property",
    headingAccent: "Pathway™",
    intro:
      "Ein durchgängiges, bewährtes System für Expats, die in deutsche Immobilien investieren - von der Strategie bis zum Eigentum.",
    steps: [
      {
        heading: "Strategie & Klarheit über die Investition",
        body: "Jedes Investment beginnt mit Klarheit. Wir definieren Ihre persönlichen Ziele, Ihren Zeithorizont, Ihr Budget und Ihr Risikoprofil, abgestimmt auf den deutschen Markt. Keine emotionalen Entscheidungen, nur Struktur.",
      },
      {
        heading: "Finanzierung & Banken-Netzwerk",
        body: "Der deutsche Immobilienmarkt läuft über Banken. Wir bringen Sie mit Banken zusammen, die Erfahrung mit Expats haben, strukturieren die Finanzierung für internationales Einkommen und prüfen die Machbarkeit frühzeitig.",
      },
      {
        heading: "Immobiliensuche über unser bundesweites Netzwerk",
        body: "Zugang zu Investmentmöglichkeiten am und abseits des freien Marktes über unser Bauträger- und Maklernetzwerk in ganz Deutschland. Sie suchen nicht allein, sondern nutzen ein bestehendes Ökosystem.",
      },
      {
        heading: "Due Diligence, Zahlen & Risikotransparenz",
        body: "Kein Kauf ins Blaue hinein. Jede Entscheidung muss auf dem Papier funktionieren - klare Kosten- und Cashflow-Übersicht, Marktbewertung und offen erklärte Risikofaktoren.",
      },
      {
        heading: "Notartermin & Abwicklung",
        body: "Deutschland ist ein notargeführter Markt. Wir übernehmen Vorbereitung, Koordination und die verständliche Erklärung des Kaufprozesses - keine Verwirrung, keine Überraschungen, volle Transparenz.",
      },
      {
        heading: "After-Sales, Übergabe & Vermietung",
        body: "Mit dem Notartermin endet die Reise nicht. Wir begleiten Sie bei Übergabe, Mietersuche und den nächsten Schritten. Der Kauf ist der Anfang, nicht das Ende.",
      },
    ],
    photoAlt: "Sandeep am Schachbrett",
    yearsLabel: "Jahre Erfahrung in der Immobilienbranche",
    yearsValue: "12",
  },

  ebook: {
    badgeTop: "Gratis",
    badgeBottom: "E-Book",
    coverAlt: "Cover des E-Books \u201eReal Estate Instead of Taxes\u201c von Sandeep Singh",
    heading: "Holen Sie sich das kostenlose E-Book",
    headingAccent: "\u201eReal Estate Instead of Taxes\u201c",
    body: "Wie Blue-Card-Inhaber und internationale Fachkräfte ihre deutsche Steuerlast legal in eigene Immobilien verwandeln - mit echten Rechenbeispielen zum Steuertarif 2026.",
    points: [
      "Warum Expats mit gutem Gehalt so früh den 42-%-Steuersatz erreichen.",
      "Abschreibung, Zinsen und Sanierung: die drei größten Steuerhebel.",
      "Was mit Ihrer Immobilie passiert, wenn Sie Deutschland wieder verlassen.",
    ],
    noteTitle: "Gut zu wissen",
    noteBody: "Das E-Book ist auf Englisch. Vereinfachte Beispiele, keine individuelle Steuerberatung.",
    cta: "Ja, ich will das kostenlose E-Book!",
    form: {
      title: "Ihr kostenloses E-Book",
      intro: "Tragen Sie sich ein - danach können Sie das E-Book sofort herunterladen.",
      nameLabel: "Name",
      namePlaceholder: "Alex Meyer",
      emailLabel: "E-Mail",
      emailPlaceholder: "sie@unternehmen.de",
      phoneLabel: "Telefon",
      phonePlaceholder: "151 23456789",
      phoneCountryLabel: "Ländervorwahl",
      codeTitle: "Bitte bestätigen Sie Ihre Nummer",
      codeIntro: "Wir haben Ihnen einen 6-stelligen Code per {channel} an {phone} geschickt.",
      codeLabel: "Code",
      codeSubmit: "Bestätigen und E-Book öffnen",
      codePending: "Wird geprüft …",
      codeResend: "Neuen Code senden",
      codeResent: "Neuer Code ist unterwegs.",
      codeViaSms: "Kein Code? Per SMS senden",
      codeChangeNumber: "Nummer ändern",
      codeAttemptsLeft: "Noch {n} Versuche.",
      channelNames: { whatsapp: "WhatsApp", sms: "SMS", email: "E-Mail", telegram: "Telegram", voice: "Anruf" },
      privacy: "Wir schicken Ihnen das E-Book zusätzlich per E-Mail und dürfen uns zu Ihrer Anfrage bei Ihnen melden. Mehr in der",
      privacyLink: "Datenschutzerklärung",
      submit: "E-Book jetzt herunterladen",
      pending: "Einen Moment …",
      close: "Schließen",
      errorBody: "Das hat nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie uns an info@sa-real.de.",
      fieldErrors: {
        required: "Pflichtfeld",
        invalid_email: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
        invalid_phone: "Bitte geben Sie eine gültige Telefonnummer ein",
        invalid_code: "Bitte geben Sie den 6-stelligen Code ein",
        incorrect_code: "Der Code stimmt nicht.",
        expired: "Der Code ist abgelaufen. Bitte fordern Sie einen neuen an.",
        attempts_exhausted: "Zu viele Versuche. Bitte fordern Sie einen neuen Code an.",
        rate_limited: "Zu viele Anfragen. Bitte versuchen Sie es in ein paar Minuten erneut.",
        generic: "Bitte überprüfen Sie Ihre Angaben",
      },
    },
  },

  dealBand: {
    eyebrow: "Angebot der Woche",
    heading: "Jede Woche ein Objekt,",
    headingAccent: "zuerst für die Warteliste.",
    bodyPrefix: "Diese Woche:",
    bodyMiddle: "Preise",
    ctaLabel: "Zum Angebot der Woche",
    lockedRows: [
      { label: "Monatsmiete" },
      { label: "Steuerersparnis p.a." },
      { label: "Exakter Kaufpreis" },
    ],
    lockedCaption: "Vollständige Zahlen im Erstgespräch",
    soldTag: "Verkauft",
    soldBody: "Angebot abgeschlossen - alle Einheiten sind verkauft bzw. reserviert. Das nächste Objekt geht wieder zuerst an die Warteliste.",
    soldCta: "Zum abgeschlossenen Objekt",
  },

  taxExample: {
    eyebrow: "Rechenbeispiel",
    heading: "Zwei Personen, gleiches Gehalt.",
    headingAccent: "Eine zahlt deutlich weniger Steuern.",
    personA: {
      label: "Person A · ohne Immobilie",
      salaryLabel: "Gehalt",
      salaryValue: "80.000 €",
      propertyLabel: "Immobilie",
      propertyValue: "Keine",
      deductionsLabel: "Abschreibungen",
      deductionsValue: "0 €",
      taxPaidLabel: "Gezahlte Steuer",
      taxPaidValue: "32.000 €",
      taxSavedLabel: "Steuer gespart",
      taxSavedValue: "0 €",
    },
    personB: {
      label: "Person B · eine Anlagewohnung",
      salaryLabel: "Gehalt",
      salaryValue: "80.000 €",
      propertyLabel: "Immobilie",
      propertyValue: "Wohnung, 350.000 €",
      deductionsLabel: "Abschreibungen",
      deductionsValue: "18.000 €",
      taxPaidLabel: "Gezahlte Steuer",
      taxPaidValue: "14.000 €",
      taxSavedLabel: "Steuer gespart",
      taxSavedValue: "18.000 €",
      taxSavedNote: "plus der Wertzuwachs der Immobilie",
    },
    closingLine: "Das sind 1.500 € im Monat - allein durch den Besitz einer Anlageimmobilie.",
    disclaimer:
      "Illustratives Beispiel, keine Steuerberatung. Ihre tatsächlichen Zahlen hängen von Einkommen, Steuerklasse und der jeweiligen Immobilie ab.",
  },

  beforeAfter: {
    eyebrow: "Der Unterschied",
    heading: "Immobilien kaufen als Expat:",
    headingAccent: "allein oder begleitet.",
    beforeTitle: "Ohne Begleitung",
    afterTitle: "Mit Sandeep Real Estate",
    before: [
      "Sie zahlen hohe Steuern und wissen nicht, was eine Anlageimmobilie daran ändern würde.",
      "Ihr Erspartes liegt auf dem Konto und arbeitet nicht für Sie.",
      "Sie wissen nicht, welche Bank internationales Einkommen überhaupt finanziert.",
      "Exposés nennen Bruttorenditen - was netto übrig bleibt, bleibt unklar.",
      "Notar, Grunderwerbsteuer und ein Kaufvertrag auf Deutsch wirken undurchsichtig.",
      "Sie suchen allein und sehen nur, was auf den Portalen steht.",
    ],
    after: [
      "Sie sehen vor dem Kauf, was die AfA-Abschreibung bei Ihrem Einkommen bewirkt.",
      "Sie haben eine klare Strategie für Ziele, Zeithorizont, Budget und Risiko.",
      "Sie sprechen mit Banken, die Erfahrung mit Expats haben.",
      "Jede Rendite wird netto ausgewiesen, nach Nebenkosten und Verwaltung.",
      "Wir bereiten den Notartermin vor und erklären jeden Schritt verständlich.",
      "Sie erhalten Zugang zu Objekten am und abseits des freien Marktes.",
    ],
  },

  gallery: {
    eyebrow: "Einblicke",
    heading: "So sehen sanierte",
    headingAccent: "Objekte bei uns aus.",
    intro: "Aufnahmen aus Wohnungen nach der Sanierung - neue Böden, neue Bäder, neue Küchen.",
    photos: [
      { src: "/assets/property-kitchen.jpg", alt: "Neue Einbauküche mit Holzboden nach der Sanierung", caption: "Küche" },
      { src: "/assets/property-hallway.jpg", alt: "Flur mit Fischgrätparkett und sichtbaren Holzbalken", caption: "Flur" },
      { src: "/assets/property-shower.jpg", alt: "Neues Duschbad mit Glasabtrennung", caption: "Duschbad" },
      { src: "/assets/property-attic-bath.jpg", alt: "Bad unter der Dachschräge mit Glasdusche", caption: "Bad im Dachgeschoss" },
    ],
  },

  testimonials: {
    eyebrow: "Kundenstimmen",
    heading: "Was Käufer nach dem",
    headingAccent: "Notartermin sagen.",
    intro: "Echte Käufer. Echte Objekte. Echte Notartermine.",
    items: [
      {
        initial: "D",
        name: "Debarshi",
        heading: "Großes Verständnis und Transparenz",
        quote:
          "Ich möchte mich hiermit bei Sandeep und seinem Team für alles bedanken. Sie haben für uns den gesamten Prozess reibungslos gestaltet - von der Objektauswahl über die Besichtigung, die Finanzierung bis zum Notartermin und allen weiteren behördlichen Schritten. Das Beste daran ist ihre Transparenz und ihr Verständnis. Sandeep ist einer der wenigen, denen das Wohl der Kunden wichtiger ist als der eigene Gewinn. Alle Achtung vor seiner Arbeit. Ich wünsche ihm weiterhin viel Erfolg - und auf viele weitere gemeinsame Wohnungen.",
        imageAlt:
          "Kundin und Kunde mit einem Berater von Sandeep Real Estate vor einem Bürogebäude in Düsseldorf",
        photo: "/assets/testimonial-debarshi.jpg",
        photoWidth: 1200,
        photoHeight: 1600,
        photoPosition: "center 38%",
      },
      {
        initial: "K",
        name: "Khushpreet",
        heading: "Starke Unterstützung durch das ganze Team",
        quote:
          "Schon ab dem ersten Gespräch fühlte sich der gesamte Prozess strukturiert und ruhig an. Sandeep lieferte den strategischen Überblick, während Gagan und das Team für Rückfragen, Unterlagen und Koordination jederzeit erreichbar waren. Jeder Schritt wurde klar erklärt, die Kommunikation war schnell und zuverlässig. Es fühlte sich wirklich wie ein gut organisiertes Team an, das in meinem besten Interesse zusammenarbeitet.",
        imageAlt:
          "Kunde mit Vertragsunterlagen in der Hand, gemeinsam mit einem Berater vor dem Gebäudeeingang",
        photo: "/assets/testimonial-khushpreet.jpg",
        photoWidth: 900,
        photoHeight: 1600,
        photoPosition: "center 30%",
      },
      {
        initial: "R",
        name: "Rajesh & Meena",
        heading: "Professionelles Team mit Blick fürs Detail",
        quote:
          "Am meisten beeindruckt hat mich, wie gut alles im Hintergrund organisiert war. Gagan und das Team haben sich um sämtliche Koordination, Unterlagen und Fragen sehr professionell und geduldig gekümmert, während Sandeep sich auf das große Ganze und die Strategie konzentrierte. Nichts wirkte chaotisch oder unklar. Man merkt, dass diesem Team Transparenz, Vorbereitung und langfristiger Erfolg der Kunden wichtig sind.",
        imageAlt:
          "Kundenpaar mit einem Berater von Sandeep Real Estate vor einem Bürogebäude in Düsseldorf",
        photo: "/assets/testimonial-rajesh-meena.jpg",
        photoWidth: 1200,
        photoHeight: 1600,
        photoPosition: "center 38%",
      },
      {
        initial: "A",
        name: "Arun & Nilam",
        heading: "Professionell, transparent und sehr geduldig",
        quote:
          "Der gesamte Prozess wirkte von Anfang an sehr professionell. Jede Frage wurde geduldig beantwortet, auch die einfachen. Ich habe mich zu keinem Zeitpunkt verurteilt oder gedrängt gefühlt. Alles war transparent, von den Zahlen bis zu den Risiken. Man spürt wirklich, dass hier langfristige Beziehungen mehr zählen als schnelle Abschlüsse.",
        imageAlt:
          "Kundenpaar mit Vertragsunterlagen auf der Treppe vor einem Gebäude, mit einem Berater",
        photo: "/assets/testimonial-arun-nilam.jpg",
        photoWidth: 1200,
        photoHeight: 1600,
        photoPosition: "center 32%",
      },
      {
        initial: "B",
        name: "Berkem",
        heading: "Fühlt sich an wie ein Partner, nicht wie ein Makler",
        quote:
          "Das hier fühlte sich nicht an wie ein Gespräch mit einem Makler, sondern eher wie mit einem Partner, dem meine finanzielle Zukunft tatsächlich am Herzen liegt. Die Beratung war ehrlich, realistisch und auf meine Situation zugeschnitten. Ich kann das jedem nur empfehlen, der in Deutschland richtig investieren möchte - gerade als Ausländer.",
        imageAlt:
          "Kunde im Gespräch mit einem Berater von Sandeep Real Estate",
        photo: "/assets/testimonial-berkem.jpg",
        photoWidth: 1080,
        photoHeight: 1350,
        photoPosition: "center 26%",
      },
    ],
  },

  contact: {
    eyebrow: "Nächster Schritt",
    watermark: "STRATEGIE",
    heading: "Dreißig Minuten,",
    headingAccent: "unverbindlich.",
    body: "Wir schauen uns Ihr Einkommen, Ihr Eigenkapital an und was sich damit realistisch umsetzen lässt.",
    photoAlt: "Sandeep im Anzug vor einem Bürogebäude",
    firstNameLabel: "Vorname",
    firstNamePlaceholder: "Alex",
    lastNameLabel: "Nachname",
    lastNamePlaceholder: "Meyer",
    emailLabel: "E-Mail",
    emailPlaceholder: "sie@unternehmen.de",
    phoneLabel: "Telefon",
    phonePlaceholder: "+49 151 23456789",
    goalLabel: "Ziel",
    goalOptions: [
      { value: "rental-income", label: "Mieteinnahmen" },
      { value: "capital-growth", label: "Wertzuwachs" },
      { value: "own-use", label: "Eigennutzung" },
    ],
    submitLabel: "Beratungsgespräch anfragen",
    submitPendingLabel: "Wird gesendet …",
    successTitle: "Anfrage erhalten",
    successBody: "Vielen Dank. Wir melden uns in Kürze bei Ihnen, um einen Termin zu vereinbaren.",
    errorTitle: "Da ist etwas schiefgelaufen",
    errorBody: "Bitte versuchen Sie es erneut oder schreiben Sie uns direkt an info@sa-real.de.",
    fieldErrors: {
      required: "Pflichtfeld",
      invalid_email: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
      invalid_phone: "Bitte geben Sie eine gültige Telefonnummer ein",
      invalid_goal: "Bitte wählen Sie eine Option aus",
      generic: "Bitte überprüfen Sie Ihre Angaben",
    },
  },
} satisfies HomeContent;
