/**
 * English legal copy — a translation of `de.ts` for convenience only.
 *
 * ⚠️ AI-DRAFTED, NOT LEGAL ADVICE. Same caveat as `de.ts`: not reviewed by a
 * lawyer, and every `[[TODO: …]]` marks a fact this assistant does not have.
 * German law governs an Impressum/Datenschutzerklärung/AGB for a German
 * business, so the German version is the legally operative one — each
 * document below carries a `translationNote` saying so, rendered on the page.
 */
import type { LegalContent } from "./types";

const translationNote =
  "This page is an English translation provided for convenience. In case of any discrepancy, the German version (Impressum / Datenschutzerklärung / AGB) is legally binding and prevails.";

export const en = {
  draftNotice:
    "Note: this text was drafted by an AI assistant (Claude) and has not yet been reviewed by a lawyer. It is a starting point only and must not be published without legal review.",

  impressum: {
    metaTitle: "Legal Notice (Impressum)",
    metaDescription:
      "Provider identification under §5 of the German Digital Services Act (DDG) for sa-real.de.",
    title: "Legal Notice (Impressum)",
    translationNote,
    sections: [
      {
        heading: "Information pursuant to §5 DDG",
        paragraphs: [
          "Sandeep Real Estate",
          "Owner / Managing Director: Sandeep Singh",
          "[[TODO: legal form, e.g. sole proprietorship, GmbH, UG (haftungsbeschränkt) — also determines whether a commercial register number below applies at all]]",
        ],
      },
      {
        heading: "Address",
        paragraphs: [
          "[[TODO: street and house number]]",
          "[[TODO: postal code]] Munich, Germany",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Phone: [[TODO: phone number for the legal notice]]",
          "Email: info@sa-real.de",
        ],
      },
      {
        heading: "Commercial register",
        paragraphs: [
          "[[TODO: if registered in the commercial register, state the register court and number, e.g. \"Amtsgericht München, HRB XXXXXX\". If there is no register entry (e.g. a sole proprietorship without merchant status), remove this section.]]",
        ],
      },
      {
        heading: "VAT identification number",
        paragraphs: [
          "VAT ID pursuant to §27a of the German VAT Act (UStG): [[TODO: VAT ID]]",
        ],
      },
      {
        heading: "Professional/regulatory information (real estate broker/consultant)",
        paragraphs: [
          "If Sandeep Real Estate acts as a real estate broker within the meaning of §34c of the German Trade Regulation Act (GewO), the following details are legally required and still need to be added:",
        ],
        list: [
          "[[TODO: competent licensing authority (typically the local trade/regulatory office or Chamber of Commerce at the company's seat)]]",
          "[[TODO: licence/file number under §34c GewO]]",
          "[[TODO: if instead acting purely as an advisor/introducer without a broker licence — clarify and adjust this section accordingly]]",
        ],
      },
      {
        heading: "Responsible for content pursuant to §18(2) MStV",
        paragraphs: [
          "Sandeep Singh",
          "Address as above ([[TODO: street/house number, postal code, Munich]])",
        ],
      },
      {
        heading: "Data protection officer",
        paragraphs: [
          "[[TODO: if a data protection officer has been appointed under Art. 37 GDPR / §38 BDSG, list their contact details here. If there is no obligation to appoint one, remove this section and refer to the contact details under \"Controller\" in the privacy policy instead.]]",
        ],
      },
      {
        heading: "EU dispute resolution",
        paragraphs: [
          "The European Commission provides a platform for online dispute resolution (ODR), available at https://ec.europa.eu/consumers/odr/.",
          "[[TODO: state whether participation in dispute resolution proceedings before a consumer arbitration board takes place (voluntary, unless legally required) — Sandeep to decide.]]",
        ],
      },
      {
        heading: "Liability for content and links",
        paragraphs: [
          "As a service provider, we are responsible for our own content on these pages under general law in accordance with §7(1) DDG. Under §§8 to 10 DDG, however, we as a service provider are not obliged to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.",
          "Our offering may contain links to external third-party websites over whose content we have no control. The respective provider is always responsible for the content of linked pages.",
        ],
      },
    ],
  },

  datenschutz: {
    metaTitle: "Privacy Policy",
    metaDescription:
      "How sa-real.de processes personal data — Brevo, the Instagram embed, hosting on Vercel, and your rights under the GDPR.",
    title: "Privacy Policy",
    translationNote,
    intro: [
      "Protecting your personal data matters to us. This privacy policy explains which data we process when you visit this website and use our forms, for what purpose, and what rights you have.",
    ],
    sections: [
      {
        heading: "1. Controller",
        paragraphs: [
          "The controller within the meaning of the General Data Protection Regulation (GDPR) is:",
          "Sandeep Real Estate, Sandeep Singh, [[TODO: street and house number]], [[TODO: postal code]] Munich, Germany",
          "Email: info@sa-real.de",
          "[[TODO: phone number]]",
        ],
      },
      {
        heading: "2. General information on data processing",
        paragraphs: [
          "We process personal data of our users only to the extent necessary to provide a functioning website and our content and services, or where a legal permission or your consent exists.",
          "Applicable legal bases in particular are: Art. 6(1)(a) GDPR (consent, e.g. for the waitlist), Art. 6(1)(b) GDPR (pre-contractual steps, e.g. a consultation request) and Art. 6(1)(f) GDPR (legitimate interest, e.g. server logs to ensure operation).",
        ],
      },
      {
        heading: "3. Hosting",
        paragraphs: [
          "This website is hosted by Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA.",
          "Every time this website is accessed, Vercel automatically collects server log data transmitted by your browser as part of technical operation (including IP address, date and time of the request, page requested, referrer URL, browser type and operating system). This processing serves to ensure secure and stable operation of the website (Art. 6(1)(f) GDPR).",
          "Because Vercel Inc. is based in the USA, data may be transferred to a country outside the EU/EEA. The transfer is based on [[TODO: confirm/add the specific transfer mechanism — e.g. the EU-US Data Privacy Framework, if Vercel is certified under it, and/or EU Standard Contractual Clauses under Vercel's Data Processing Addendum]]. A copy of the safeguards can be requested from us.",
          "[[TODO: check whether a specific server/edge region was chosen for the Vercel deployment and refine this paragraph accordingly.]]",
        ],
      },
      {
        heading: "4. Cookies",
        paragraphs: [
          "This website currently uses exactly one cookie: sre_lang. It stores your chosen language (German/English) so you don't have to choose again on a repeat visit.",
          "This cookie is technically necessary for the basic function of language switching and falls under the exception in §25(2) no. 2 TDDDG (the successor to the former §15(3) TMG, i.e. \"strictly necessary cookies\"). No consent via a cookie banner is required for it; the legal basis is Art. 6(1)(f) GDPR (legitimate interest in a functioning, multilingual website).",
          "No marketing, tracking, or analytics cookies are currently set.",
        ],
      },
      {
        heading: "5. Contact form / consultation request",
        paragraphs: [
          "When you request a consultation via the contact form, we process the data you enter (including name, email address, phone number, your request or investment goal) solely to process your request and for possible follow-up contact.",
          "The legal basis is Art. 6(1)(b) GDPR where the request serves to initiate a consulting or brokerage agreement, or otherwise Art. 6(1)(f) GDPR (legitimate interest in responding to inquiries).",
          "We store this data for as long as necessary to process your request and delete it afterwards, unless statutory retention obligations require otherwise. [[TODO: define a concrete retention period, e.g. \"6 months after last contact, unless a contract is concluded\".]]",
        ],
      },
      {
        heading: "6. Waitlist (Deal of the Week) and newsletter — Brevo",
        paragraphs: [
          "For the waitlist on individual deals and for sending emails, we use the email marketing provider Brevo (Sendinblue GmbH, Köpenicker Straße 126, 10179 Berlin, Germany) as a processor within the meaning of Art. 28 GDPR.",
          "When you sign up for a waitlist, we send a confirmation email (double opt-in): your signup only becomes active once you click the confirmation link contained in that email. This ensures nobody can sign up with your email address without your knowledge, and documents your consent.",
          "Data processed includes email address, first/last name, optionally a phone number, and content-related details from the respective form (e.g. your rough equity band or the property you're interested in).",
          "The legal basis is your consent, Art. 6(1)(a) GDPR. You may withdraw this consent at any time with future effect, e.g. via the unsubscribe link in every email or by messaging info@sa-real.de.",
          "Please note: Brevo technically records whether and when an email was opened (tracking pixel) and replaces links in the email with its own tracking links to measure clicks. This measurement serves to evaluate the effectiveness of our communication and runs for as long as the consent above exists; it ends upon withdrawal/unsubscription.",
          "Because Brevo/Sendinblue is headquartered in France and processes data within the EU [[TODO: confirm against Brevo's current data processing agreement/data-center location — Brevo states it offers EU hosting, which should be confirmed here]], no third-country transfer is generally required; should this nonetheless occur in an individual case, it takes place on the basis of EU Standard Contractual Clauses.",
          "Further information on data protection at Brevo is available at https://www.brevo.com/legal/privacypolicy/.",
        ],
      },
      {
        heading: "7. Instagram reel embed",
        paragraphs: [
          "The homepage may include an embedded Instagram reel. To prevent a connection to Meta's servers — and the resulting transfer of data such as your IP address to Meta — from being established merely by loading the page, this embed is technically hidden behind a click-to-load gate.",
          "As long as you do not actively click the placeholder, no contact with Instagram/Meta is established and no cookies from Meta are set. Only once you click do we load the content; from that point on, Meta Platforms Ireland Limited, 4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Ireland (or, for users outside the EEA, Meta Platforms, Inc., USA) may collect technical data such as your IP address and set its own cookies.",
          "The legal basis for loading the content after your click is your consent, Art. 6(1)(a) GDPR. We have no influence over the scope and further use of the data by Meta. Information on data processing by Meta can be found in Meta's data policy: https://www.facebook.com/privacy/policy/.",
        ],
      },
      {
        heading: "8. Analytics/statistics tools",
        paragraphs: [
          "As of the publication of this privacy policy, no web analytics or statistics tools (e.g. Google Analytics, Plausible, Vercel Analytics) are in use on this website.",
          "[[TODO: add analytics details if/when deployed — including provider, data processed, legal basis (consent vs. legitimate interest), retention period, and update the cookies section above accordingly once a tool is integrated.]]",
        ],
      },
      {
        heading: "9. Your rights as a data subject",
        paragraphs: [
          "You have the following rights against us under the GDPR, provided the respective legal requirements are met:",
        ],
        list: [
          "Access to the personal data we process about you (Art. 15 GDPR)",
          "Rectification of inaccurate data (Art. 16 GDPR)",
          "Erasure of your data (Art. 17 GDPR)",
          "Restriction of processing (Art. 18 GDPR)",
          "Data portability (Art. 20 GDPR)",
          "Objection to processing based on Art. 6(1)(f) GDPR (Art. 21 GDPR)",
          "Withdrawal of consent already given, with future effect (Art. 7(3) GDPR)",
          "Lodging a complaint with a data protection supervisory authority (Art. 77 GDPR) — typically the Bavarian State Office for Data Protection Supervision (BayLDA), Promenade 27, 91522 Ansbach, if Sandeep Real Estate is seated in Bavaria [[TODO: confirm once the company's registered seat is finalized]]",
        ],
      },
      {
        heading: "10. Data security",
        paragraphs: [
          "We use appropriate technical and organizational measures to protect your data against accidental or intentional manipulation, loss, destruction, or unauthorized access, including encrypted transmission (TLS/SSL).",
        ],
      },
      {
        heading: "11. Currency and changes to this privacy policy",
        paragraphs: [
          "This privacy policy is currently valid. As the website evolves and new services are integrated (e.g. an analytics tool), it may become necessary to update this policy.",
          "[[TODO: add the effective/last-updated date]]",
        ],
      },
    ],
  },

  agb: {
    metaTitle: "Terms and Conditions",
    metaDescription: "General Terms and Conditions (AGB) of Sandeep Real Estate.",
    title: "General Terms and Conditions (AGB)",
    translationNote,
    intro: [
      "⚠️ These terms are an incomplete skeleton. They contain no commercial terms (fees, commission rate, cancellation periods, etc.) — these are marked [[TODO]] and must be completed by Sandeep Real Estate and then reviewed by a lawyer before this page goes live.",
    ],
    sections: [
      {
        heading: "1. Scope",
        paragraphs: [
          "These General Terms and Conditions (\"Terms\") apply to the use of the website sa-real.de and to all agreements initiated or concluded through it between Sandeep Real Estate (\"we\", \"us\") and its users or clients (\"you\").",
          "[[TODO: clarify whether the offering targets consumers only (§13 BGB), businesses only (§14 BGB), or both — this particularly affects section 6 (right of withdrawal).]]",
        ],
      },
      {
        heading: "2. Nature of the service",
        paragraphs: [
          "[[TODO: clarify which type of contractual relationship is initiated via the website — in particular whether this is a brokerage activity (introducing/arranging purchase opportunities for a commission, a broker agreement under §§652 ff. BGB) and/or a pure advisory service (e.g. investment consulting without brokerage). Both models carry different disclosure obligations, commission rules (§§656a–656d BGB for residential property broker agreements) and model notices, and must not be conflated here.]]",
          "The website provides non-binding information on investment properties and the option to schedule a non-binding consultation or join the waitlist for a given deal. Any property purchase is concluded exclusively via a separate notarized purchase agreement between you and the respective seller; we are not a party to that agreement.",
        ],
      },
      {
        heading: "3. No tax, legal, or investment advice",
        paragraphs: [
          "All figures, example calculations, yield indications and scenarios shown on this website are examples and do not constitute guaranteed returns. Real estate investments carry risk and require individual review. This website does not provide tax, legal, or investment advice.",
          "For a binding tax, legal, or financial assessment of your individual situation, we recommend consulting a tax advisor, attorney, or independent financial advisor.",
        ],
      },
      {
        heading: "4. Formation of a consultation appointment",
        paragraphs: [
          "Requesting a consultation via the contact form constitutes a non-binding offer on your part. A consultation appointment is only formed upon our confirmation.",
          "[[TODO: define whether and when consulting services are fee-based, what commission applies on success, and how appointment cancellation/rescheduling is handled.]]",
        ],
      },
      {
        heading: "5. Obligations when using the website",
        paragraphs: [
          "You agree to provide truthful information when using the forms and not to misuse the website (e.g. no automated bulk requests, no attempt to circumvent security mechanisms).",
        ],
      },
      {
        heading: "6. Right of withdrawal for consumers",
        paragraphs: [
          "Insofar as you, as a consumer (§13 BGB), conclude a distance contract with us for a paid service (e.g. a fee-based consultation), you are generally entitled to a statutory right of withdrawal under §§355, 356 BGB.",
          "[[TODO: add a complete, legally compliant withdrawal notice together with a model withdrawal form, once it is established whether and which services are offered for a fee and outside of business premises or at a distance. Special rules/exceptions may apply for pure brokerage activity (e.g. §312g(2) BGB) — have a lawyer review this rather than drafting it in-house.]]",
        ],
      },
      {
        heading: "7. Liability",
        paragraphs: [
          "We are liable without limitation for intent and gross negligence, and in accordance with the Product Liability Act. We are always liable without limitation for damage arising from injury to life, body, or health.",
          "In the case of slightly negligent breach of a material contractual obligation (cardinal obligation), liability is limited to the foreseeable damage typical for this type of contract; liability for slight negligence is otherwise excluded.",
          "[[TODO: have a lawyer finalize and review the liability clause — in particular alignment with any professional indemnity insurance, if a broker's licence under §34c GewO is held.]]",
        ],
      },
      {
        heading: "8. Data protection",
        paragraphs: [
          "For information on how we process your personal data, please see our Privacy Policy.",
        ],
      },
      {
        heading: "9. Changes to these Terms",
        paragraphs: [
          "We reserve the right to amend these Terms with effect for the future where required for legal or operational reasons. You will be informed of material changes in an appropriate manner.",
        ],
      },
      {
        heading: "10. Final provisions",
        paragraphs: [
          "These Terms are governed by the law of the Federal Republic of Germany, excluding the UN Convention on Contracts for the International Sale of Goods. Where the customer is a consumer, this choice of law applies only insofar as it does not deprive the consumer of protection granted by mandatory provisions of the law of their habitual residence.",
          "[[TODO: determine the place of jurisdiction — where the customer is a consumer, a jurisdiction clause is only permissible to a limited extent (§38 ZPO) in any event; have a lawyer confirm whether and which clause is permissible here at all.]]",
        ],
      },
    ],
  },
} satisfies LegalContent;
