import type { LegalContent } from "./types";

/**
 * German legal pages - the translation of `en.ts`, which is itself the port of
 * the four documents Sandeep Real Estate already publishes (impressum.pdf,
 * privacy policy.pdf, terms of service.pdf, cookie policy.pdf, supplied
 * 2026-08-18). The company's own pages exist in English only; these pages are
 * German because the site is, and because a site aimed at a German audience is
 * expected to carry a German Impressum and Datenschutzerklärung.
 *
 * Consequence worth knowing: this German text is a translation done here, not a
 * document a lawyer has signed off in German. The substance follows `en.ts`
 * exactly - if you change one, change the other, or the two locales will state
 * different things about the same processing.
 */

const STAND = "Stand: November 2026";

export const de = {
  impressum: {
    metaTitle: "Impressum",
    metaDescription: "Impressum und Angaben gemäß § 5 DDG für Sandeep Real Estate.",
    title: "Impressum",
    sections: [
      {
        heading: "Angaben gemäß § 5 DDG",
        list: [
          "Simranjeet Singh",
          "Einzelunternehmen",
          "Reginharstr. 22",
          "51429 Bergisch Gladbach",
          "Deutschland",
        ],
      },
      {
        heading: "Kontakt",
        list: ["E-Mail: info@sa-real.de", "Telefon: +49 178 6265463"],
      },
      {
        heading: "Zuständige Aufsichtsbehörde",
        list: ["Rhein-Erft-Kreis, Der Landrat", "Willy-Brandt-Platz 1", "50126 Bergheim"],
      },
      {
        heading: "EU-Streitschlichtung",
        paragraphs: [
          "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/",
          "Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
        ],
      },
      {
        heading: "Hinweis zu den Zahlen auf dieser Website",
        paragraphs: [
          "Alle Zahlen sind Beispiele und stellen keine garantierten Renditen dar. Immobilieninvestments sind mit Risiken verbunden und erfordern eine individuelle Prüfung. Diese Website erbringt keine Steuer-, Rechts- oder Anlageberatung.",
        ],
      },
    ],
  },

  datenschutz: {
    metaTitle: "Datenschutzerklärung",
    metaDescription:
      "Wie Sandeep Real Estate personenbezogene Daten auf dieser Website verarbeitet: Hosting, Formulare, Terminbuchung, Ihre Rechte nach der DSGVO.",
    title: "Datenschutzerklärung",
    intro: [STAND],
    sections: [
      {
        heading: "1. Datenschutz auf einen Blick",
        paragraphs: [
          "Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Datenschutz entnehmen Sie der vollständigen Datenschutzerklärung unterhalb.",
        ],
        subsections: [
          {
            heading: "Datenerfassung auf dieser Website",
            paragraphs: [
              "Wer ist verantwortlich für die Datenerfassung auf dieser Website? Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten finden Sie in dieser Datenschutzerklärung im Abschnitt „Verantwortliche Stelle“.",
              "Wie erfassen wir Ihre Daten? Ihre Daten werden erhoben, indem Sie uns diese mitteilen - etwa über die Formulare auf dieser Website, über eine Terminbuchung (z. B. per Calendly) oder wenn Sie uns kontaktieren (E-Mail, Telefon, WhatsApp). Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.",
              "Wofür nutzen wir Ihre Daten? Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten verarbeiten wir, um Anfragen zu bearbeiten, Termine abzustimmen und vorvertragliche Maßnahmen im Rahmen unserer Vermittlungstätigkeit durchzuführen.",
              "Welche Rechte haben Sie bezüglich Ihrer Daten? Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem das Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.",
            ],
          },
          {
            heading: "Analyse-Tools und Tools von Drittanbietern",
            paragraphs: [
              "Analyse-Tools wie Google Analytics setzen wir nicht ein. Nur wenn Sie im Cookie-Banner einwilligen, nutzen wir das Meta-Pixel, um den Erfolg unserer Werbeanzeigen auf Facebook und Instagram zu messen. Ohne Ihre Einwilligung wird es nicht geladen. Details finden Sie unten unter „Meta-Pixel“.",
            ],
          },
        ],
      },
      {
        heading: "2. Hosting",
        paragraphs: [
          "Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert. Hierbei kann es sich unter anderem um IP-Adressen, Zugriffsdaten der Website sowie Meta- und Kommunikationsdaten handeln.",
          "Das externe Hosting erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO). Sofern eine Einwilligung abgefragt wurde, erfolgt die Verarbeitung ausschließlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG, soweit die Einwilligung die Speicherung von Cookies oder den Zugriff auf Informationen im Endgerät umfasst. Die Einwilligung ist jederzeit widerrufbar.",
          "Wir nutzen für diese Website folgenden Hoster: Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Die Seiten werden aus der Frankfurter Region von Vercel ausgeliefert; da Vercel Inc. ihren Sitz in den USA hat, ist eine Datenübermittlung in ein Land außerhalb der EU/des EWR nicht auszuschließen. Solche Übermittlungen sind durch das Data Processing Addendum von Vercel einschließlich der EU-Standardvertragsklauseln abgedeckt. Eine Kopie dieser Garantien kann bei uns angefragt werden.",
          "Die Domain sa-real.de wird über die STRATO AG, Otto-Ostrowski-Straße 7, 10249 Berlin, Deutschland, verwaltet.",
          "Soweit erforderlich, haben wir mit den Anbietern einen Vertrag über die Auftragsverarbeitung (AVV) geschlossen oder stellen sicher, dass die Verarbeitung datenschutzkonform erfolgt.",
        ],
      },
      {
        heading: "3. Allgemeine Hinweise und Pflichtinformationen",
        paragraphs: [
          "Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.",
          "Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail oder WhatsApp) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.",
        ],
        subsections: [
          {
            heading: "Verantwortliche Stelle",
            paragraphs: [
              "Verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:",
            ],
            list: [
              "Simranjeet Singh",
              "Reginharstr. 22",
              "51429 Bergisch Gladbach",
              "Deutschland",
              "Telefon: +49 178 6265463",
              "E-Mail: info@sa-real.de",
            ],
          },
          {
            heading: "Speicherdauer",
            paragraphs: [
              "Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung haben (z. B. gesetzliche Aufbewahrungsfristen). Im letztgenannten Fall erfolgt die Löschung, nachdem diese Gründe entfallen sind.",
            ],
          },
          {
            heading: "Rechtsgrundlagen der Datenverarbeitung",
            paragraphs: [
              "Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, verarbeiten wir sie auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO. Ist die Verarbeitung zur Erfüllung einer rechtlichen Verpflichtung erforderlich, erfolgt sie auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO. Die Verarbeitung kann ferner auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen.",
            ],
          },
          {
            heading: "Empfänger von personenbezogenen Daten",
            paragraphs: [
              "Im Rahmen unserer Geschäftstätigkeit kann es erforderlich sein, personenbezogene Daten an externe Stellen weiterzugeben, etwa an: Dienstleister für E-Mail-Versand, Termin- und Anfragenverwaltung (z. B. Brevo, Calendly, Typeform, Monday.com); Anbieter von Kommunikationsdiensten (z. B. WhatsApp); Vertragspartner der Immobilienvermittlung (z. B. Verkäufer, Bauträger, Notare, Banken), soweit dies für vorvertragliche Maßnahmen oder die Vertragserfüllung erforderlich ist.",
              "Beim Einsatz von Auftragsverarbeitern erfolgt die Weitergabe auf Grundlage einer entsprechenden Vereinbarung.",
            ],
          },
          {
            heading: "Ihre Rechte",
            paragraphs: [
              "Widerruf Ihrer Einwilligung: Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Eine bereits erteilte Einwilligung können Sie jederzeit widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt unberührt.",
              "Widerspruchsrecht (Art. 21 DSGVO): Erfolgt die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO, haben Sie jederzeit das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, gegen die Verarbeitung Ihrer personenbezogenen Daten Widerspruch einzulegen. Legen Sie Widerspruch ein, verarbeiten wir Ihre betroffenen personenbezogenen Daten nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen.",
              "Beschwerderecht: Im Falle von Verstößen gegen die DSGVO steht Ihnen ein Beschwerderecht bei einer Aufsichtsbehörde zu.",
              "Recht auf Datenübertragbarkeit: Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.",
              "Auskunft, Berichtigung und Löschung: Sie haben jederzeit das Recht auf Auskunft über, Berichtigung oder Löschung Ihrer bei uns gespeicherten personenbezogenen Daten.",
              "Recht auf Einschränkung der Verarbeitung: Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen, sofern die gesetzlichen Voraussetzungen erfüllt sind.",
            ],
          },
          {
            heading: "SSL-/TLS-Verschlüsselung",
            paragraphs: [
              "Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL- bzw. TLS-Verschlüsselung.",
            ],
          },
        ],
      },
      {
        heading: "4. Datenerfassung auf dieser Website",
        subsections: [
          {
            heading: "Cookies",
            paragraphs: [
              "Unsere Website verwendet Cookies. Cookies sind kleine Datenpakete und richten auf Ihrem Endgerät keinen Schaden an. Technisch notwendig ist auf dieser Website ein Cookie, das die von Ihnen gewählte Sprache speichert. Nicht notwendige Cookies, nämlich die des Meta-Pixels, werden nur gesetzt, wenn Sie im Cookie-Banner eingewilligt haben (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden und Cookies nur im Einzelfall erlauben. Näheres finden Sie in unserer Cookie-Richtlinie.",
            ],
          },
          {
            heading: "Formulare auf dieser Website (Warteliste und Beratungsanfrage)",
            paragraphs: [
              "Wenn Sie eines der Formulare auf dieser Website nutzen, verarbeiten wir die von Ihnen eingegebenen Daten - Vor- und Nachname, E-Mail-Adresse, Telefonnummer, die gewählte Eigenkapital-Spanne sowie das Objekt, auf das sich das Formular bezieht -, um Ihre Anfrage zu beantworten und Ihnen im Fall der Warteliste Informationen zum betreffenden Objekt zu senden.",
              "Die Warteliste arbeitet im Double-Opt-in-Verfahren: Nach dem Absenden erhalten Sie eine E-Mail mit einem Bestätigungslink; erst mit dem Klick darauf werden Sie in die Liste aufgenommen. Diese Bestätigungs-E-Mail wird über Brevo versendet (Sendinblue GmbH, Köhlstraße 10, 50827 Köln), das die Kontaktdaten auch in unserem Auftrag auf Grundlage eines Auftragsverarbeitungsvertrags speichert.",
              "Zum Schutz der Formulare vor automatisiertem Missbrauch nutzen wir Vercel BotID, einen Bot-Erkennungsdienst unseres Hosters Vercel Inc. Dabei werden technische Merkmale der Anfrage ausgewertet (z. B. Browser-Signale); eine Profilbildung findet nicht statt.",
              "Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) und für die Warteliste-E-Mails Art. 6 Abs. 1 lit. a DSGVO (Ihre Einwilligung, erteilt durch die Bestätigung des Links). Sie können diese Einwilligung jederzeit über den Abmeldelink in jeder E-Mail oder per Nachricht an info@sa-real.de widerrufen.",
            ],
          },
          {
            heading: "Anfrage per E-Mail oder Telefon",
            paragraphs: [
              "Wenn Sie uns per E-Mail oder Telefon kontaktieren, wird Ihre Anfrage inklusive aller daraus hervorgehenden personenbezogenen Daten zum Zwecke der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) oder Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an effizienter Kommunikation).",
            ],
          },
          {
            heading: "Kommunikation über WhatsApp",
            paragraphs: [
              "Wir nutzen WhatsApp (WhatsApp Business) zur Kommunikation mit Interessenten und Kunden. Anbieter: WhatsApp Ireland Limited, 4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Irland. Bei der Kommunikation können Metadaten anfallen (z. B. Absender, Empfänger, Zeitpunkt). Weitere Einzelheiten finden Sie in der Datenschutzerklärung von WhatsApp. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an schneller Kommunikation) oder Art. 6 Abs. 1 lit. a DSGVO, sofern eine Einwilligung erforderlich ist.",
            ],
          },
        ],
      },
      {
        heading: "5. Tools von Drittanbietern",
        subsections: [
          {
            heading: "Brevo (E-Mail und Warteliste)",
            paragraphs: [
              "Wir nutzen Brevo, um die Bestätigung der Warteliste und anschließende Objekt-E-Mails zu versenden und die zugehörigen Kontaktdaten zu speichern. Verarbeitet werden Name, E-Mail-Adresse, Telefonnummer sowie die von Ihnen im Formular gemachten Angaben. Anbieter: Sendinblue GmbH, Köhlstraße 10, 50827 Köln. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Einwilligung) und Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen).",
            ],
          },
          {
            heading: "Calendly (Terminbuchung)",
            paragraphs: [
              "Wir nutzen Calendly zur Terminvereinbarung. Verarbeitet werden personenbezogene Daten wie Name, E-Mail-Adresse und Terminwünsche. Die Buchung findet auf den Seiten von Calendly statt; diese Website verlinkt lediglich darauf. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen).",
            ],
          },
          {
            heading: "Monday.com (CRM / Anfragenverwaltung)",
            paragraphs: [
              "Wir nutzen Monday.com zur internen Organisation und Verwaltung von Anfragen, Terminen und Kundenprozessen. Dabei können von Ihnen angegebene Kontaktdaten und Gesprächsinhalte verarbeitet werden. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) und Art. 6 Abs. 1 lit. f DSGVO (effiziente interne Organisation).",
            ],
          },
          {
            heading: "Instagram-Einbettung (Laden per Klick)",
            paragraphs: [
              "Auf einer Seite dieser Website kann ein bei Instagram gehostetes Video angezeigt werden. Die Einbettung wird nicht automatisch geladen: Solange Sie sie nicht aktiv anklicken, wird nichts von Instagram abgerufen und es gelangen keine Daten an Meta. Mit dem Klick wird eine Verbindung zu Meta Platforms Ireland Ltd., 4 Grand Canal Square, Dublin 2, Irland, hergestellt; Meta erhält dabei Ihre IP-Adresse und kann Cookies setzen. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG - der Klick ist die Einwilligung und gilt für diesen einen Seitenaufruf.",
            ],
          },
          {
            heading: "Meta-Pixel (nur mit Einwilligung)",
            paragraphs: [
              "Wenn Sie im Cookie-Banner auf „Akzeptieren“ klicken, nutzen wir das Meta-Pixel der Meta Platforms Ireland Ltd., 4 Grand Canal Square, Dublin 2, Irland. Damit messen wir, welche unserer Anzeigen auf Facebook und Instagram zu Besuchen und Anfragen führen (z. B. die Anforderung des E-Books), und können Besuchern dieser Website später passende Anzeigen zeigen (Remarketing). Dabei werden Cookies (z. B. _fbp) gesetzt und Daten wie Ihre IP-Adresse, Browserinformationen, die aufgerufenen Seiten und solche Ereignisse an Meta übermittelt. Sind Sie bei Facebook oder Instagram angemeldet, kann Meta die Daten Ihrem Konto zuordnen. Fordern Sie über das Formular das E-Book an, melden wir dieses Ereignis zusätzlich direkt von unserem Server an Meta (Meta Conversions API), damit es auch bei aktivem Werbeblocker gezählt wird. Dabei übermitteln wir Ihren Namen, Ihre E-Mail-Adresse und Telefonnummer ausschließlich als Hashwert (SHA-256) sowie IP-Adresse und Browserkennung; Meta nutzt das nur, um das Ereignis einem Konto zuzuordnen. Auch das geschieht nur mit Ihrer Einwilligung.",
              "Für die Erhebung und Übermittlung an Meta sind wir gemeinsam mit Meta verantwortlich (Art. 26 DSGVO); die Vereinbarung dazu ist der Meta-Nachtrag für gemeinsam Verantwortliche. Für die weitere Verarbeitung ist Meta allein verantwortlich. Meta kann Daten auch in die USA übermitteln; Meta ist nach dem EU-US Data Privacy Framework zertifiziert. Weitere Informationen: https://www.facebook.com/privacy/policy/.",
              "Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Ohne Einwilligung wird das Pixel nicht geladen. Sie können Ihre Einwilligung jederzeit über den Link „Cookie-Einstellungen“ unten auf jeder Seite widerrufen; die Pixel-Cookies werden dann gelöscht.",
            ],
          },
        ],
      },
      {
        heading: "6. Soziale Medien",
        paragraphs: [
          "Sofern wir auf dieser Website auf Social-Media-Profile verlinken (z. B. Instagram), werden durch die reine Verlinkung keine Daten automatisch an die Plattformen übertragen. Erst wenn Sie den Link anklicken, verlassen Sie unsere Website und es gelten die Datenschutzbestimmungen des jeweiligen Plattformbetreibers.",
        ],
      },
      {
        heading: "7. Änderungen dieser Datenschutzerklärung",
        paragraphs: [
          "Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn sich die Rechtslage oder unsere Tools ändern (z. B. Einsatz von Tracking-Technologien oder weiterer Newsletter-Tools). Die jeweils aktuelle Version finden Sie stets auf dieser Website.",
        ],
      },
    ],
  },

  agb: {
    metaTitle: "Nutzungsbedingungen",
    metaDescription:
      "Die Bedingungen für die Nutzung der Website von Sandeep Real Estate und unserer Beratungsleistungen.",
    title: "Nutzungsbedingungen",
    intro: [STAND],
    sections: [
      {
        heading: "1. Geltung der Bedingungen",
        paragraphs: [
          "Mit dem Zugriff auf die Website von Sandeep Real Estate (sa-real.de) und der Nutzung unserer Leistungen erklären Sie sich mit diesen Nutzungsbedingungen einverstanden. Wenn Sie einzelnen Bestimmungen nicht zustimmen, bitten wir Sie, unsere Website und unsere Leistungen nicht zu nutzen.",
        ],
      },
      {
        heading: "2. Unsere Leistungen",
        paragraphs: [
          "Sandeep Real Estate erbringt Beratungsleistungen zu Immobilien und Immobilieninvestments mit Fokus auf den deutschen Markt. Dazu gehören die Objektbeschaffung, die Beratung zur Investmentstrategie, Hinweise zur steuerlichen Optimierung sowie die Begleitung beim Portfolioaufbau. Wir handeln als Berater und Vermittler. Wir sind kein zugelassenes Maklerunternehmen und werden nicht als Ihr Rechts- oder Steuerberater tätig. Alle Investitionsentscheidungen liegen in Ihrer Verantwortung.",
        ],
      },
      {
        heading: "3. Keine Renditegarantie",
        paragraphs: [
          "Alle Zahlen, Prognosen und Beispiele auf unserer Website oder in unseren Unterlagen dienen ausschließlich der Veranschaulichung. Vergangene Entwicklungen sind kein Indikator für künftige Ergebnisse. Immobilieninvestments sind mit Risiken verbunden, einschließlich des möglichen Verlusts von Kapital. Immobilienwerte können sowohl steigen als auch fallen. Mieteinnahmen sind nicht garantiert und können schwanken. Sie sollten eine eigene Prüfung vornehmen und vor jeder Investitionsentscheidung unabhängigen finanziellen, rechtlichen und steuerlichen Rat einholen.",
        ],
      },
      {
        heading: "4. Ihre Pflichten als Nutzer",
        paragraphs: ["Bei der Nutzung unserer Website und unserer Leistungen verpflichten Sie sich:"],
        list: [
          "in allen Formularen und in der Kommunikation zutreffende und wahrheitsgemäße Angaben zu machen;",
          "unsere Leistungen nicht für rechtswidrige Zwecke zu nutzen;",
          "nicht zu versuchen, sich unbefugt Zugang zu unseren Systemen zu verschaffen;",
          "Inhalte dieser Website ohne schriftliche Erlaubnis nicht zu vervielfältigen, zu verbreiten oder zu verändern.",
        ],
      },
      {
        heading: "5. Beratungsgespräche und Terminbuchungen",
        paragraphs: [
          "Die Buchung eines Beratungsgesprächs über unsere Website (per Calendly oder anderen Buchungstools) begründet für keine der beiden Seiten eine vertragliche Verpflichtung. Beratungsgespräche sind kostenlos, sofern nichts anderes angegeben ist. Wir behalten uns vor, Termine abzulehnen oder zu verlegen.",
        ],
      },
      {
        heading: "6. Warteliste",
        paragraphs: [
          "Die Anmeldung zur Warteliste für ein Objekt ist kostenlos und unverbindlich. Sie stellt keine Reservierung dar, begründet keinen Anspruch auf eine bestimmte Einheit und kann jederzeit über den Abmeldelink in jeder E-Mail beendet werden. Einheiten werden in der Reihenfolge der Anfragen vergeben; wir können ein Objekt jederzeit vom Markt nehmen.",
        ],
      },
      {
        heading: "7. Urheberrecht",
        paragraphs: [
          "Alle Inhalte dieser Website - Texte, Bilder, Logos, Grafiken, Videos und Gestaltungselemente - sind Eigentum von Sandeep Real Estate oder der jeweiligen Lizenzgeber und durch das Urheber- und Markenrecht geschützt. Ohne unsere vorherige schriftliche Zustimmung dürfen Inhalte nicht kopiert, vervielfältigt, verbreitet oder bearbeitet werden.",
        ],
      },
      {
        heading: "8. Links und Leistungen Dritter",
        paragraphs: [
          "Unsere Website kann Links zu Websites oder Diensten Dritter enthalten (etwa Calendly, WhatsApp oder Social-Media-Plattformen). Für Inhalte, Datenschutzpraktiken und Verfügbarkeit dieser externen Angebote sind wir nicht verantwortlich. Für Ihre Nutzung solcher Dienste gelten die jeweiligen Bedingungen der Anbieter.",
        ],
      },
      {
        heading: "9. Haftungsbeschränkung",
        paragraphs: [
          "Soweit gesetzlich zulässig, haftet Sandeep Real Estate nicht für indirekte, zufällige, besondere oder Folgeschäden, die aus der Nutzung unserer Website oder Leistungen entstehen. Dies umfasst insbesondere entgangenen Gewinn, Datenverlust oder sonstige immaterielle Schäden. Unsere Gesamthaftung für einen Anspruch übersteigt nicht den Betrag, den Sie uns für die betreffende Leistung gezahlt haben. Die Haftung für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit sowie bei Vorsatz und grober Fahrlässigkeit bleibt unberührt.",
        ],
      },
      {
        heading: "10. Datenschutz",
        paragraphs: [
          "Für die Nutzung unserer Leistungen gilt zusätzlich unsere Datenschutzerklärung, die beschreibt, wie wir personenbezogene Daten erheben, nutzen und schützen. Bitte lesen Sie diese für alle Einzelheiten.",
        ],
      },
      {
        heading: "11. Änderungen dieser Bedingungen",
        paragraphs: [
          "Wir können diese Nutzungsbedingungen von Zeit zu Zeit anpassen. Änderungen werden auf dieser Seite mit aktualisiertem Stand veröffentlicht. Die weitere Nutzung unserer Website nach einer Änderung gilt als Zustimmung zu den geänderten Bedingungen.",
        ],
      },
      {
        heading: "12. Anwendbares Recht",
        paragraphs: [
          "Es gilt das Recht der Bundesrepublik Deutschland. Für Streitigkeiten aus diesen Bedingungen sind ausschließlich die Gerichte in Deutschland zuständig.",
        ],
      },
      {
        heading: "13. Kontakt",
        paragraphs: [
          "Bei Fragen zu diesen Nutzungsbedingungen erreichen Sie uns unter: Sandeep Real Estate, E-Mail: info@sa-real.de, Telefon: +49 178 6265463.",
        ],
      },
    ],
  },

  cookies: {
    metaTitle: "Cookie-Richtlinie",
    metaDescription:
      "Welche Cookies diese Website setzt, warum sie notwendig sind und wie Sie sie verwalten.",
    title: "Cookie-Richtlinie",
    intro: [STAND],
    sections: [
      {
        heading: "1. Was Cookies sind",
        paragraphs: [
          "Cookies sind kleine Textdateien, die beim Besuch einer Website auf Ihrem Endgerät (Computer, Tablet oder Smartphone) gespeichert werden. Sie werden weit verbreitet eingesetzt, damit Websites effizienter funktionieren und um Betreibern Informationen bereitzustellen.",
        ],
      },
      {
        heading: "2. Wie wir Cookies einsetzen",
        paragraphs: [
          "Wir setzen technisch notwendige Cookies ein, die für den ordnungsgemäßen Betrieb dieser Website erforderlich sind. Marketing-Cookies (das Meta-Pixel) setzen wir nur, wenn Sie im Cookie-Banner eingewilligt haben. Analyse-Cookies verwenden wir nicht.",
        ],
      },
      {
        heading: "3. Welche Cookies diese Website setzt",
        paragraphs: [
          "Es ist genau eines: ein Cookie mit dem Namen sre_lang, das nur gesetzt wird, wenn Sie die Sprache ausdrücklich wechseln, und Ihre Wahl („de“ oder „en“) für ein Jahr speichert, damit die Seite beim nächsten Besuch in dieser Sprache öffnet. Es enthält nichts weiter.",
          "Ihre Entscheidung im Cookie-Banner speichern wir im lokalen Speicher Ihres Browsers (Eintrag sre_consent_v1, Wert „granted“ oder „denied“), damit der Banner nicht bei jedem Seitenaufruf erneut erscheint. Auch das ist technisch notwendig.",
          "Nur mit Ihrer Einwilligung: die Cookies des Meta-Pixels, insbesondere _fbp (Meta, Speicherdauer bis zu 90 Tage) und, wenn Sie über eine Facebook- oder Instagram-Anzeige kommen, _fbc (Meta, bis zu 90 Tage). Sie dienen der Messung und Ausspielung von Werbung.",
          "Unser Bot-Schutz (Vercel BotID) und unser Hoster können darüber hinaus kurzlebige technische Cookies oder Tokens setzen, soweit diese für die Bereitstellung der Seite und den Schutz der Formulare vor automatisiertem Missbrauch erforderlich sind.",
        ],
      },
      {
        heading: "4. Dienste Dritter",
        paragraphs: [
          "Auf einer Seite dieser Website kann ein bei Instagram gehostetes Video angezeigt werden. Es liegt hinter einer Klick-Sperre: Solange Sie nicht klicken, wird keine Anfrage an Instagram gesendet und es kann kein Cookie gesetzt werden. Klicken Sie, erhält Meta Platforms Ireland Ltd. Ihre IP-Adresse und kann eigene Cookies setzen; dafür gelten die Datenschutz- und Cookie-Bestimmungen von Meta, auf die wir keinen Einfluss haben.",
          "Die Terminbuchung findet auf den Seiten von Calendly statt, auf die diese Website lediglich verlinkt. Für Cookies von Calendly gilt die Cookie-Richtlinie von Calendly, nicht diese.",
        ],
      },
      {
        heading: "5. Cookies verwalten",
        paragraphs: [
          "Sie können Cookies über die Einstellungen Ihres Browsers steuern und verwalten. Die meisten Browser erlauben es Ihnen:",
        ],
        list: [
          "gespeicherte Cookies anzuzeigen und einzeln zu löschen;",
          "Cookies von Dritten zu blockieren;",
          "Cookies bestimmter Seiten zu blockieren;",
          "alle Cookies zu blockieren;",
          "beim Schließen des Browsers alle Cookies zu löschen.",
        ],
      },
      {
        heading: "6. Einwilligung",
        paragraphs: [
          "Beim ersten Besuch fragt ein Cookie-Banner, ob Sie dem Meta-Pixel zustimmen. „Akzeptieren“ und „Ablehnen“ sind gleichwertig; bis Sie zustimmen, wird nichts geladen. Ihre Wahl können Sie jederzeit über den Link „Cookie-Einstellungen“ unten auf jeder Seite ändern oder widerrufen. Für die Instagram-Einbettung gilt weiterhin: Der Klick zum Laden ist die Einwilligung, erteilt für den jeweiligen Seitenaufruf.",
        ],
      },
      {
        heading: "7. Rechtsgrundlage",
        paragraphs: [
          "Technisch notwendige Cookies werden auf Grundlage unseres berechtigten Interesses an einer funktionsfähigen Website gesetzt (Art. 6 Abs. 1 lit. f DSGVO und § 25 Abs. 2 TDDDG). Für nicht notwendige Cookies stützen wir uns auf Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Sie können Ihre Einwilligung jederzeit widerrufen.",
        ],
      },
      {
        heading: "8. Änderungen dieser Richtlinie",
        paragraphs: [
          "Wir können diese Cookie-Richtlinie von Zeit zu Zeit anpassen, um Änderungen der von uns eingesetzten Cookies oder betriebliche, rechtliche bzw. regulatorische Gründe abzubilden. Bitte besuchen Sie diese Seite regelmäßig, um über unseren Einsatz von Cookies informiert zu bleiben.",
        ],
      },
      {
        heading: "9. Kontakt",
        paragraphs: [
          "Bei Fragen zu unserem Einsatz von Cookies erreichen Sie uns unter: Sandeep Real Estate, E-Mail: info@sa-real.de, Telefon: +49 178 6265463.",
        ],
      },
    ],
  },
} satisfies LegalContent;
