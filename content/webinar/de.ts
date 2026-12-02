import { de as home } from "@/content/home/de";
import type { WebinarContent } from "./types";

/**
 * German copy for /webinar, Sie-form like Home. A translation of the English
 * briefing texts (2026-12-02); the webinar itself is held in English, which
 * the page says. Same rules as `en.ts`: no prices, no return or tax promises,
 * every figure with a source or date.
 */
export const de = {
  meta: {
    title: "Das 40-%-Problem: kostenloses Live-Webinar für Expats",
    description:
      "Kostenloses Live-Webinar mit Sandeep: wie internationale Fachkräfte in Deutschland das Steuerrecht nutzen, um Schritt für Schritt ein Immobilienportfolio aufzubauen. Auf Englisch.",
  },
  cta: "Kostenlosen Platz sichern",

  hero: {
    badge: "Kostenloses Live-Webinar",
    heading: "",
    headingAccent: "Das 40-%-Problem:",
    headingTail: "Wie Expats ihre Steuerlast in deutsche Immobilien verwandeln",
    subheading:
      "Sie verdienen gut, zahlen Miete und geben rund 40 % Ihres Gehalts ans Finanzamt ab. In 90 Minuten erfahren Sie, wie internationale Fachkräfte in Deutschland das Steuerrecht nutzen, um Schritt für Schritt ein Immobilienportfolio aufzubauen.",
    chips: ["Live online, 90 Min. + Fragerunde", "Auf Englisch", "Kostenlos"],
    countdownLabel: "Das Webinar startet in",
    proof: "200+ Investoren · 8 eigene Immobilien · 7+ Jahre Erfahrung",
    portraitAlt: home.hero.portraitAlt,
    stampTitle: "Ihr Gastgeber: Sandeep",
    stampSubtitle: "Gründer, Sandeep Real Estate",
  },

  countdown: {
    days: "Tage",
    hours: "Std.",
    minutes: "Min.",
    seconds: "Sek.",
    live: "Das Webinar läuft gerade.",
    over: "Dieses Webinar ist vorbei. Tragen Sie sich ein, dann informieren wir Sie über den nächsten Termin.",
  },

  pains: {
    eyebrow: "Das Problem",
    heading: "Kommt Ihnen das",
    headingAccent: "bekannt vor?",
    intro: "So geht es den meisten internationalen Fachkräften, mit denen wir sprechen.",
    items: [
      {
        heading: "Hohe Steuern, nichts dafür",
        body: "Sie zahlen in Deutschland einen hohen Steuersatz, aber nichts, was Ihnen gehört, wächst davon.",
      },
      {
        heading: "Miete für fremdes Vermögen",
        body: "Sie zahlen jeden Monat Miete, und die baut das Vermögen Ihres Vermieters auf, nicht Ihres.",
      },
      {
        heading: "Eine Blackbox",
        body: "Sie möchten eine Immobilie kaufen, aber ein fremdes Steuersystem, ein deutscher Vertrag und die Banken wirken wie eine Blackbox.",
      },
      {
        heading: "Die besten Wohnungen bleiben unsichtbar",
        body: "Die besten Wohnungen scheinen nie bei ImmoScout anzukommen.",
      },
    ],
    closing:
      "Das ist für Sie, wenn Sie in Deutschland leben und arbeiten, ein stabiles Einkommen haben und mit Immobilien Vermögen aufbauen möchten, auch wenn Sie hier noch nie eine Immobilie gekauft haben.",
    notFor: "Das ist nicht für Sie, wenn Sie nach einem Schnell-reich-werden-Modell suchen.",
  },

  agenda: {
    eyebrow: "Das lernen Sie",
    heading: "In diesem Webinar",
    headingAccent: "lernen Sie",
    intro: "90 Minuten live mit Sandeep, danach eine Live-Fragerunde.",
    items: [
      {
        heading: "Warum Deutschland",
        body: "Das Mieterland Nr. 1 in der EU und die Wohnungslücke, die nicht verschwindet.",
      },
      {
        heading: "Die 6 größten Fehler von Expats",
        body: "Angefangen damit, zuerst das eigene Zuhause zu kaufen.",
      },
      {
        heading: "Echte Zahlen",
        body: "Eine Wohnung, drei Strategien, und was jede für Ihren Cashflow und Ihre Steuern bedeutet.",
      },
      {
        heading: "Wie Vermieter ihre Steuerlast legal senken",
        body: "Zinsen, Abschreibung und Sanierung.",
      },
      {
        heading: "Der Weg Schritt für Schritt",
        body: "Vom ersten Gespräch bis zum Notar, auf Englisch.",
      },
    ],
    includedTitle: "Inklusive",
    included: ["Live-Fragerunde mit Sandeep", "Aufzeichnung für angemeldete Teilnehmer", "Zugangslink per E-Mail vor dem Start"],
  },

  whyGermany: {
    eyebrow: "Warum Deutschland",
    heading: "Warum",
    headingAccent: "Deutschland?",
    bandWords: ["Mieter.", "Mangel.", "Zeit."],
    stats: [
      {
        value: "53,5 %",
        label: "der Menschen in Deutschland wohnen zur Miete: der höchste Anteil in der EU",
        sublabel: "Quelle: Eurostat / Destatis",
      },
      {
        value: "206.600",
        label: "Wohnungen wurden 2025 gebaut, gebraucht werden über 400.000 pro Jahr",
        sublabel: "Stand 2025",
      },
      {
        value: "10 Jahre",
        label: "Halten Sie eine vermietete Immobilie so lange, ist der Veräußerungsgewinn steuerfrei",
        sublabel: "Nach aktueller Rechtslage",
      },
    ],
  },

  speaker: {
    eyebrow: "Ihr Gastgeber",
    name: "Sandeep",
    role: "Gründer von Sandeep Real Estate",
    bio: [
      "Sandeep ist in Deutschland geboren und aufgewachsen. 2017 startete er in der Finanzberatung, 2020 kaufte er seine erste Immobilie.",
      "Heute besitzt er 8 Immobilien in Deutschland und hat mehr als 200 internationalen Fachkräften geholfen, ihre eigene zu kaufen.",
      "Seine Mission: 10.000 Expats helfen, ihre Steuerlast in Immobilien zu verwandeln.",
    ],
    photoAlt: "Sandeep Singh im Anzug vor einem Bürogebäude",
    yearsValue: "7+",
    yearsLabel: "Jahre Erfahrung",
  },

  faq: {
    eyebrow: "FAQ",
    heading: "Sie haben Fragen?",
    headingAccent: "Hier sind die Antworten.",
    items: [
      {
        q: "Ist das Webinar wirklich kostenlos?",
        a: "Ja. Es kostet nichts, und Sie gehen keine Verpflichtung ein.",
      },
      {
        q: "Brauche ich Deutschkenntnisse?",
        a: "Nein. Das Webinar, unser Team und unsere Notare arbeiten auf Englisch.",
      },
      {
        q: "Ich habe nicht viel Eigenkapital. Ist das trotzdem relevant?",
        a: "Ja. Wir zeigen, welche Finanzierungsmöglichkeiten es gibt und welche Voraussetzungen gelten.",
      },
      {
        q: "Gibt es eine Aufzeichnung?",
        a: "Angemeldete Teilnehmer erhalten für begrenzte Zeit eine Aufzeichnung.",
      },
      {
        q: "Ist das Steuer- oder Anlageberatung?",
        a: "Nein. Das Webinar erklärt allgemeine Prinzipien. Ihre persönliche Situation besprechen wir in einem Einzelgespräch.",
      },
      {
        q: "Wofür brauchen Sie meine Telefonnummer?",
        a: "Wir bestätigen Ihre Anmeldung mit einem kurzen Code per WhatsApp oder SMS, damit sich niemand mit Ihren Daten anmeldet. Außerdem können wir uns melden, falls sich am Termin etwas ändert.",
      },
    ],
  },

  final: {
    eyebrow: "Platz sichern",
    heading: "Ihre Steuern sind schon bezahlt.",
    headingAccent: "Die Frage ist, ob sie etwas für Sie aufbauen.",
    intro: "90 Minuten live mit Sandeep, plus Fragerunde. Auf Englisch und kostenlos.",
    whenLabel: "Wann",
    whereLabel: "Wo",
    whereValue: "Live online, Link per E-Mail",
    priceLabel: "Preis",
    priceValue: "Kostenlos",
    disclaimer:
      "Dieses Webinar bietet allgemeine Informationen zu Immobilien in Deutschland und stellt keine Steuer-, Rechts- oder Anlageberatung dar. Individuelle Ergebnisse hängen von den persönlichen Umständen ab.",
  },

  form: {
    ...home.ebook.form,
    title: "Ihr kostenloser Platz",
    intro: "Tragen Sie sich ein, dann schicken wir Ihnen die Bestätigung und den Zugangslink per E-Mail.",
    codeSubmit: "Bestätigen und anmelden",
    privacy: "Wir schreiben Ihnen per E-Mail zu diesem Webinar: Bestätigung, Erinnerungen und Aufzeichnung. Mehr in der",
    submit: "Kostenlos anmelden",
  },

  thanks: {
    title: "Anmeldung bestätigt",
    heading: "Sie sind dabei!",
    headingAccent: "Ihr Platz im Webinar ist gesichert.",
    intro: "Schauen Sie in Ihr Postfach: Ihre Bestätigung ist unterwegs. Tragen Sie sich den Termin am besten gleich ein.",
    whenLabel: "Termin",
    calendarGoogle: "In Google Kalender eintragen",
    calendarIcs: "Outlook / Apple Kalender (.ics)",
    nextTitle: "So geht es weiter",
    next: [
      "Vor dem Start schicken wir Ihnen den Zugangslink und eine Erinnerung per E-Mail.",
      "Notieren Sie sich Ihre Fragen. Sandeep beantwortet sie live in der Fragerunde.",
      "Sie können nicht live dabei sein? Angemeldete Teilnehmer erhalten für begrenzte Zeit eine Aufzeichnung.",
    ],
    ctaLead: "Sie möchten nicht bis zum Webinar warten?",
    cta: home.cta,
  },
} satisfies WebinarContent;
