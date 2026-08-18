import type { LegalContent } from "./types";

/**
 * English legal pages, ported from the four documents Sandeep Real Estate
 * already publishes on the old sa-real.de: `impressum.pdf`,
 * `privacy policy.pdf`, `terms of service.pdf`, `cookie policy.pdf` (supplied
 * 2026-08-18, "Last updated: February 2026"). These replaced the AI drafts that
 * previously stood here, which is why the draft-notice banner is gone.
 *
 * The wording is theirs. Three kinds of edit were unavoidable, because copying
 * the old site's text onto this one would have stated things about this site
 * that are not true:
 *
 *  1. Hosting. The old site runs on STRATO; this one runs on Vercel, in
 *     Frankfurt. Section 2 names Vercel and keeps STRATO as what it still is
 *     here — the domain's DNS provider.
 *  2. The tools that touch a form on *this* site are Brevo (double opt-in
 *     confirmation and storage of the lead) and Vercel BotID (bot detection),
 *     not Typeform. Typeform and Monday.com stay under "Recipients", because
 *     the business does still use them once an inquiry has arrived.
 *  3. There is no cookie banner on this site, so the cookie policy no longer
 *     says there is one — it explains instead that only essential cookies are
 *     set and that the one third-party embed is behind a click-to-load gate.
 *
 * Everything else is verbatim. Anything a lawyer still needs to look at is
 * listed in README.md, not marked inline.
 */

const LAST_UPDATED = "Last updated: August 2026";

export const en = {
  impressum: {
    metaTitle: "Impressum",
    metaDescription: "Legal notice pursuant to Section 5 DDG for Sandeep Real Estate.",
    title: "Impressum",
    sections: [
      {
        heading: "Information pursuant to Section 5 DDG",
        list: [
          "Simranjeet Singh",
          "Sole Proprietorship",
          "Reginharstr. 22",
          "51429 Bergisch Gladbach",
          "Germany",
        ],
      },
      {
        heading: "Contact",
        list: ["Email: info@sa-real.de", "Phone: +49 178 6265463"],
      },
      {
        heading: "Competent Supervisory Authority",
        list: ["Rhein-Erft-Kreis, Der Landrat", "Willy-Brandt-Platz 1", "50126 Bergheim"],
      },
      {
        heading: "EU Dispute Resolution",
        paragraphs: [
          "The European Commission provides a platform for online dispute resolution (ODR): https://ec.europa.eu/consumers/odr/",
          "We are not obligated and not willing to participate in dispute resolution proceedings before a consumer arbitration board.",
        ],
      },
      {
        heading: "Note on the figures shown on this website",
        paragraphs: [
          "All figures are examples and do not constitute guaranteed returns. Real estate investments involve risks and require individual assessment. This website does not provide tax, legal, or investment advice.",
        ],
      },
    ],
  },

  datenschutz: {
    metaTitle: "Privacy Policy",
    metaDescription:
      "How Sandeep Real Estate processes personal data on this website: hosting, forms, appointment booking, your rights under the GDPR.",
    title: "Privacy Policy",
    intro: [LAST_UPDATED],
    sections: [
      {
        heading: "1. Privacy at a Glance",
        paragraphs: [
          "The following information provides a simple overview of what happens to your personal data when you visit this website. Personal data is any data that can be used to personally identify you. For detailed information on data protection, please refer to the full privacy policy below.",
        ],
        subsections: [
          {
            heading: "Data Collection on This Website",
            paragraphs: [
              "Who is responsible for data collection on this website? Data processing on this website is carried out by the website operator. You can find their contact details in the \"Responsible Entity\" section of this privacy policy.",
              "How do we collect your data? Your data is collected when you provide it to us, for example through the forms on this website, appointment bookings (e.g. via Calendly), or when you contact us (email, phone, WhatsApp). Other data is collected automatically or with your consent when you visit the website through our IT systems. This is primarily technical data (e.g. internet browser, operating system, or time of page access). This data is collected automatically as soon as you enter this website.",
              "What do we use your data for? Some data is collected to ensure error-free operation of the website. Other data is processed to handle inquiries, coordinate appointments, and carry out pre-contractual measures in the context of our brokerage activities.",
              "What rights do you have regarding your data? You have the right to receive information about the origin, recipient, and purpose of your stored personal data at any time and free of charge. You also have the right to request the correction or deletion of this data. If you have given consent to data processing, you can revoke this consent at any time for the future. You also have the right to request the restriction of processing of your personal data under certain circumstances. Furthermore, you have the right to lodge a complaint with the competent supervisory authority.",
            ],
          },
          {
            heading: "Analytics Tools and Third-Party Tools",
            paragraphs: [
              "We currently do not use any analytics or tracking tools (e.g. Google Analytics, Meta Pixel) to evaluate your user behavior. If analytics or marketing tools are used in the future, this privacy policy will be updated accordingly and consent will be obtained if necessary.",
            ],
          },
        ],
      },
      {
        heading: "2. Hosting",
        paragraphs: [
          "This website is hosted externally. The personal data collected on this website is stored on the servers of the host. This may include IP addresses, website access data, and meta and communication data.",
          "External hosting is carried out for the purpose of fulfilling contracts with our potential and existing customers (Art. 6(1)(b) GDPR) and in the interest of secure, fast, and efficient provision of our online services by a professional provider (Art. 6(1)(f) GDPR). If consent has been obtained, processing is carried out exclusively on the basis of Art. 6(1)(a) GDPR and Section 25(1) TDDDG, insofar as the consent covers the storage of cookies or access to information on the user's device. Consent can be revoked at any time.",
          "We use the following host for this website: Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. The pages are served from Vercel's Frankfurt region; because Vercel Inc. is based in the USA, a transfer of data to a country outside the EU/EEA cannot be ruled out. Such transfers are covered by Vercel's data processing addendum, including the EU standard contractual clauses. A copy of these safeguards can be requested from us.",
          "The domain sa-real.de is administered via STRATO AG, Otto-Ostrowski-Strasse 7, 10249 Berlin, Germany.",
          "Where necessary, we have concluded a data processing agreement (DPA) with the providers or ensure that processing is carried out in compliance with data protection regulations.",
        ],
      },
      {
        heading: "3. General Information and Required Disclosures",
        paragraphs: [
          "The operators of these pages take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with statutory data protection regulations and this privacy policy.",
          "Please note that data transmission over the Internet (e.g. communication by email or WhatsApp) may have security vulnerabilities. Complete protection of data against access by third parties is not possible.",
        ],
        subsections: [
          {
            heading: "Responsible Entity",
            paragraphs: ["The entity responsible for data processing on this website is:"],
            list: [
              "Simranjeet Singh",
              "Reginharstr. 22",
              "51429 Bergisch Gladbach",
              "Germany",
              "Phone: +49 178 6265463",
              "Email: info@sa-real.de",
            ],
          },
          {
            heading: "Storage Duration",
            paragraphs: [
              "Unless a more specific storage period has been stated within this privacy policy, your personal data will remain with us until the purpose for data processing no longer applies. If you assert a legitimate request for deletion or revoke consent to data processing, your data will be deleted unless we have other legally permissible reasons for storing it (e.g. statutory retention periods). In the latter case, deletion will take place once those reasons no longer apply.",
            ],
          },
          {
            heading: "Legal Bases for Data Processing",
            paragraphs: [
              "If you have consented to data processing, we process your personal data on the basis of Art. 6(1)(a) GDPR. If your data is required for contract fulfillment or for pre-contractual measures, we process your data on the basis of Art. 6(1)(b) GDPR. If processing is necessary to fulfill a legal obligation, it is carried out on the basis of Art. 6(1)(c) GDPR. Processing may also be based on our legitimate interest pursuant to Art. 6(1)(f) GDPR.",
            ],
          },
          {
            heading: "Recipients of Personal Data",
            paragraphs: [
              "In the course of our business activities, it may be necessary to transmit personal data to external entities, such as: service providers for email delivery, appointment and inquiry management (e.g. Brevo, Calendly, Typeform, Monday.com); communication service providers (e.g. WhatsApp); contractual partners in real estate brokerage (e.g. sellers, developers, notaries, banks), insofar as this is necessary for pre-contractual measures or contract fulfillment.",
              "When data processors are used, data is shared on the basis of a corresponding agreement.",
            ],
          },
          {
            heading: "Your Rights",
            paragraphs: [
              "Revocation of consent: Many data processing operations are only possible with your express consent. You can revoke consent you have already given at any time. The legality of data processing carried out prior to revocation remains unaffected.",
              "Right to object (Art. 21 GDPR): If data processing is based on Art. 6(1)(f) GDPR, you have the right to object to the processing of your personal data at any time for reasons arising from your particular situation. If you object, we will no longer process your affected personal data unless we can demonstrate compelling legitimate grounds.",
              "Right to lodge a complaint: In the event of violations of the GDPR, you have the right to lodge a complaint with a supervisory authority.",
              "Right to data portability: You have the right to have data that we process automatically on the basis of your consent or in fulfillment of a contract handed over in a commonly used, machine-readable format.",
              "Right to access, correction, and deletion: You have the right to access, correct, or delete your personal data stored by us at any time.",
              "Right to restriction of processing: You have the right to request the restriction of processing of your personal data, provided the legal requirements are met.",
            ],
          },
          {
            heading: "SSL/TLS Encryption",
            paragraphs: [
              "This site uses SSL or TLS encryption for security reasons and to protect the transmission of confidential content.",
            ],
          },
        ],
      },
      {
        heading: "4. Data Collection on This Website",
        subsections: [
          {
            heading: "Cookies",
            paragraphs: [
              "Our website uses cookies. Cookies are small data packets that do no harm to your device. We currently use only technically necessary cookies that are required for the operation of the website - on this site, a cookie that remembers the language you chose. If cookies are used that are not technically necessary, we will obtain your consent beforehand (Art. 6(1)(a) GDPR and Section 25(1) TDDDG). You can set your browser to inform you about the setting of cookies and only allow cookies on a case-by-case basis. Further detail is in our Cookie Policy.",
            ],
          },
          {
            heading: "Forms on This Website (Waiting List and Consultation Request)",
            paragraphs: [
              "If you use one of the forms on this website, we process the data you enter - first and last name, email address, phone number, the equity range you select, and the property the form relates to - in order to answer your inquiry and, in the case of the waiting list, to send you information about the property concerned.",
              "The waiting list works on a double opt-in basis: after submitting the form you receive an email with a confirmation link, and you are only added to the list once you click it. This confirmation email is sent by Brevo (Sendinblue GmbH, Köhlstrasse 10, 50827 Cologne, Germany), which also stores the contact data on our behalf under a data processing agreement.",
              "To protect the forms against automated abuse we use Vercel BotID, a bot detection service of our host Vercel Inc. It evaluates technical characteristics of the request (e.g. browser signals) and does not use this data to profile you.",
              "Legal basis: Art. 6(1)(b) GDPR (pre-contractual measures) and, for the waiting list emails, Art. 6(1)(a) GDPR (your consent, given by confirming the link). You can withdraw that consent at any time by using the unsubscribe link in any email or by writing to info@sa-real.de.",
            ],
          },
          {
            heading: "Contact via Email or Phone",
            paragraphs: [
              "If you contact us by email or phone, your inquiry and all resulting personal data will be stored and processed by us for the purpose of handling your request. Legal basis: Art. 6(1)(b) GDPR (pre-contractual measures) or Art. 6(1)(f) GDPR (legitimate interest in efficient communication).",
            ],
          },
          {
            heading: "Communication via WhatsApp",
            paragraphs: [
              "We use WhatsApp (WhatsApp Business) for communication with interested parties and customers. Provider: WhatsApp Ireland Limited, 4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Ireland. Communication may involve metadata (e.g. sender, recipient, time). Further details can be found in WhatsApp's privacy policy. Legal basis: Art. 6(1)(f) GDPR (legitimate interest in fast communication) or Art. 6(1)(a) GDPR, if consent is required.",
            ],
          },
        ],
      },
      {
        heading: "5. Third-Party Tools",
        subsections: [
          {
            heading: "Brevo (Email and Waiting List)",
            paragraphs: [
              "We use Brevo to send the waiting list confirmation and subsequent property emails, and to store the associated contact data. Processed data includes name, email address, phone number, and the information you entered in the form. Provider: Sendinblue GmbH, Köhlstrasse 10, 50827 Cologne, Germany. Legal basis: Art. 6(1)(a) GDPR (consent) and Art. 6(1)(b) GDPR (pre-contractual measures).",
            ],
          },
          {
            heading: "Calendly (Appointment Booking)",
            paragraphs: [
              "We use Calendly for scheduling appointments. Personal data such as name, email address, and appointment preferences are processed. Booking takes place on Calendly's own pages; this website only links to them. Legal basis: Art. 6(1)(b) GDPR (pre-contractual measures).",
            ],
          },
          {
            heading: "Monday.com (CRM / Inquiry Management)",
            paragraphs: [
              "We use Monday.com for internal organization and management of inquiries, appointments, and customer processes. Contact details and conversation content you provide may be processed. Legal basis: Art. 6(1)(b) GDPR (pre-contractual measures) and Art. 6(1)(f) GDPR (efficient internal organization).",
            ],
          },
          {
            heading: "Instagram Embed (Click to Load)",
            paragraphs: [
              "One page of this website can display a video hosted on Instagram. The embed is not loaded automatically: nothing is requested from Instagram, and no data reaches Meta, until you actively click to load it. Clicking establishes a connection to Meta Platforms Ireland Ltd., 4 Grand Canal Square, Dublin 2, Ireland, which receives your IP address and can set cookies. Legal basis: Art. 6(1)(a) GDPR and Section 25(1) TDDDG - the click is the consent, and it applies to that single page view.",
            ],
          },
        ],
      },
      {
        heading: "6. Social Media",
        paragraphs: [
          "If we link to social media profiles on this website (e.g. Instagram), no data is automatically transferred to the platforms by simply linking. Only when you click the link do you leave our website and the privacy policies of the respective platform operator apply.",
        ],
      },
      {
        heading: "7. Changes to This Privacy Policy",
        paragraphs: [
          "We reserve the right to adapt this privacy policy if the legal situation or our tools change (e.g. use of tracking technologies or additional newsletter tools). The current version can always be found on this website.",
        ],
      },
    ],
  },

  agb: {
    metaTitle: "Terms of Service",
    metaDescription:
      "The terms governing use of the Sandeep Real Estate website and our consulting services.",
    title: "Terms of Service",
    intro: [LAST_UPDATED],
    sections: [
      {
        heading: "1. Acceptance of Terms",
        paragraphs: [
          "By accessing and using the Sandeep Real Estate website (sa-real.de) and our services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website or services.",
        ],
      },
      {
        heading: "2. About Our Services",
        paragraphs: [
          "Sandeep Real Estate provides real estate consulting and investment advisory services focused on the German property market. Our services include property sourcing, investment strategy consulting, tax optimization guidance, and portfolio management support. We act as consultants and advisors. We are not a licensed brokerage, and we do not act as your legal or tax advisor. All investment decisions remain your responsibility.",
        ],
      },
      {
        heading: "3. No Guarantee of Returns",
        paragraphs: [
          "All figures, projections, and examples presented on our website or in our materials are for illustrative purposes only. Past performance does not guarantee future results. Real estate investments carry inherent risks, including the potential loss of capital. Property values can go down as well as up. Rental income is not guaranteed and may vary. You should conduct your own due diligence and seek independent financial, legal, and tax advice before making any investment decision.",
        ],
      },
      {
        heading: "4. User Responsibilities",
        paragraphs: ["When using our website and services, you agree to:"],
        list: [
          "provide accurate and truthful information in all forms and communications;",
          "not use our services for any unlawful purpose;",
          "not attempt to gain unauthorized access to our systems;",
          "not reproduce, distribute, or modify any content from our website without written permission.",
        ],
      },
      {
        heading: "5. Consultations and Bookings",
        paragraphs: [
          "Booking a consultation through our website (via Calendly or other scheduling tools) does not create a binding contractual obligation on either party. Consultations are offered free of charge unless otherwise stated. We reserve the right to decline or reschedule consultations at our discretion.",
        ],
      },
      {
        heading: "6. Waiting List",
        paragraphs: [
          "Joining the waiting list for a property is free of charge and non-binding. It does not reserve a unit, does not create any claim to a particular property, and can be ended at any time using the unsubscribe link in any email we send you. Units are allocated in the order inquiries arrive, and we may withdraw a property from sale at any time.",
        ],
      },
      {
        heading: "7. Intellectual Property",
        paragraphs: [
          "All content on this website, including text, images, logos, graphics, videos, and design elements, is the property of Sandeep Real Estate or its licensors and is protected by applicable copyright and trademark laws. You may not copy, reproduce, distribute, or create derivative works from any content without our prior written consent.",
        ],
      },
      {
        heading: "8. Third-Party Links and Services",
        paragraphs: [
          "Our website may contain links to third-party websites or services (such as Calendly, WhatsApp, or social media platforms). We are not responsible for the content, privacy practices, or availability of these external services. Your use of third-party services is subject to their respective terms and conditions.",
        ],
      },
      {
        heading: "9. Limitation of Liability",
        paragraphs: [
          "To the fullest extent permitted by law, Sandeep Real Estate shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or services. This includes, but is not limited to, damages for loss of profits, data, or other intangible losses. Our total liability for any claim shall not exceed the amount you have paid to us for the specific service giving rise to the claim.",
        ],
      },
      {
        heading: "10. Privacy",
        paragraphs: [
          "Your use of our services is also governed by our Privacy Policy, which describes how we collect, use, and protect your personal data. Please review our Privacy Policy for full details.",
        ],
      },
      {
        heading: "11. Changes to These Terms",
        paragraphs: [
          "We may update these Terms of Service from time to time. Changes will be posted on this page with an updated revision date. Your continued use of our website after any changes constitutes your acceptance of the revised terms.",
        ],
      },
      {
        heading: "12. Governing Law",
        paragraphs: [
          "These terms are governed by and construed in accordance with the laws of Germany. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Germany.",
        ],
      },
      {
        heading: "13. Contact",
        paragraphs: [
          "If you have any questions about these Terms of Service, please contact us at: Sandeep Real Estate, Email: info@sa-real.de, Phone: +49 178 6265463.",
        ],
      },
    ],
  },

  cookies: {
    metaTitle: "Cookie Policy",
    metaDescription:
      "Which cookies this website sets, why they are necessary, and how to manage them.",
    title: "Cookie Policy",
    intro: [LAST_UPDATED],
    sections: [
      {
        heading: "1. What Are Cookies",
        paragraphs: [
          "Cookies are small text files that are stored on your device (computer, tablet, or smartphone) when you visit a website. They are widely used to make websites work more efficiently and to provide information to site operators.",
        ],
      },
      {
        heading: "2. How We Use Cookies",
        paragraphs: [
          "We use only technically necessary cookies that are required for the proper operation of this website. They do not collect any personal data for marketing or analytics purposes, and we do not use analytics cookies, marketing cookies, or third-party tracking cookies. If this changes in the future, we will update this policy and request your consent before setting any non-essential cookie.",
        ],
      },
      {
        heading: "3. Cookies This Website Sets",
        paragraphs: [
          "There is one: a cookie named sre_lang, set only if you explicitly switch language, which stores your choice (\"de\" or \"en\") for one year so that the site opens in that language next time. It contains nothing else.",
          "Our bot protection (Vercel BotID) and our host may also set short-lived technical cookies or tokens where these are necessary to deliver the site and to protect the forms against automated abuse.",
        ],
      },
      {
        heading: "4. Third-Party Services",
        paragraphs: [
          "One page of this website can display a video hosted on Instagram. It is behind a click-to-load gate: until you click it, no request is sent to Instagram and no cookie can be set. If you do click it, Meta Platforms Ireland Ltd. receives your IP address and may set its own cookies, subject to Meta's own privacy and cookie policies, over which we have no control.",
          "Appointment booking takes place on Calendly's own pages, which this website only links to. Any cookies Calendly sets are governed by Calendly's cookie policy, not this one.",
        ],
      },
      {
        heading: "5. Managing Cookies",
        paragraphs: ["You can control and manage cookies through your browser settings. Most browsers allow you to:"],
        list: [
          "view what cookies are stored and delete them individually;",
          "block third-party cookies;",
          "block cookies from specific sites;",
          "block all cookies;",
          "delete all cookies when you close the browser.",
        ],
      },
      {
        heading: "6. Consent",
        paragraphs: [
          "Because this website sets no cookies that require consent, no cookie banner is shown. The only point at which consent is needed is the Instagram embed described above, and there the click to load it is the consent - given per page view, and never presumed in advance.",
        ],
      },
      {
        heading: "7. Legal Basis",
        paragraphs: [
          "Essential cookies are set on the basis of our legitimate interest in providing a functional website (Art. 6(1)(f) GDPR and Section 25(2) TDDDG). For any non-essential cookies, we rely on your consent (Art. 6(1)(a) GDPR and Section 25(1) TDDDG). You may withdraw your consent at any time.",
        ],
      },
      {
        heading: "8. Changes to This Policy",
        paragraphs: [
          "We may update this Cookie Policy from time to time to reflect changes in the cookies we use or for other operational, legal, or regulatory reasons. Please revisit this page regularly to stay informed about our use of cookies.",
        ],
      },
      {
        heading: "9. Contact",
        paragraphs: [
          "If you have any questions about our use of cookies, please contact us at: Sandeep Real Estate, Email: info@sa-real.de, Phone: +49 178 6265463.",
        ],
      },
    ],
  },
} satisfies LegalContent;
