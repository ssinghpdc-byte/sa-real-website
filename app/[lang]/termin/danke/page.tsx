import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLang, type Lang } from "@/lib/i18n";
import { EXTERNAL_LINK_PROPS, INSTAGRAM_URL } from "@/lib/links";
import { LineIcon, PrimaryCta, ICON_CHECK_CIRCLE } from "@/components/sections/parts";
import { TrackSchedule } from "./TrackSchedule";
import "@/components/sections/landing.css";
import "@/components/webinar/webinar.css";
import "./termin.css";

/**
 * Where Calendly sends someone after booking a strategy call:
 * `/{lang}/termin/danke`, or `/termin/danke` to land in the visitor's
 * language. Set it in Calendly under the event type → Booking page options →
 * "Redirect to an external site".
 *
 * With "Pass event details to your redirected page" switched on, Calendly
 * appends `invitee_first_name`, `event_start_time` and `assigned_to`; the page
 * then greets by name and shows the booked time. Without them it still reads
 * correctly. The invitee's email, which Calendly also appends, is never shown
 * or stored.
 *
 * Fires Meta's "Schedule" event (consent permitting). Copy inline, as on the
 * other thank-you pages.
 */

const SELF_DISCLOSURE_URL = "https://forms.sa-real.de";
const TIME_ZONE = "Europe/Berlin";

const COPY: Record<
  Lang,
  {
    title: string;
    heading: string;
    headingAccent: string;
    intro: string;
    whenLabel: string;
    withHost: string;
    noDetails: string;
    reschedule: string;
    prepareTitle: string;
    prepare: string[];
    formTitle: string;
    formBody: string;
    formCta: string;
    instagramLead: string;
    instagramCta: string;
  }
> = {
  de: {
    title: "Ihr Strategiegespräch ist gebucht",
    heading: "Danke{name}!",
    headingAccent: "Ihr Strategiegespräch ist gebucht.",
    intro: "Die Bestätigung und die Kalendereinladung finden Sie in Ihrem Postfach. Das Gespräch dauert rund 30 Minuten, ist kostenlos und unverbindlich.",
    whenLabel: "Ihr Termin",
    withHost: "mit {host}",
    noDetails: "Datum, Uhrzeit und Einwahldaten stehen in Ihrer Bestätigungs-E-Mail von Calendly.",
    reschedule: "Sie müssen den Termin verschieben? Nutzen Sie den Link in Ihrer Bestätigungs-E-Mail.",
    prepareTitle: "So holen Sie das Meiste aus dem Gespräch",
    prepare: [
      "Ihr monatliches Nettoeinkommen und ungefähr, wie viel Eigenkapital Sie einsetzen könnten.",
      "Ihr Aufenthaltsstatus, zum Beispiel Blue Card oder Niederlassungserlaubnis, und seit wann Sie in Deutschland sind.",
      "Was Sie erreichen möchten: Steuerlast senken, fürs Alter vorsorgen oder ein Portfolio aufbauen.",
      "Ihre Fragen. Schreiben Sie sie auf, wir gehen sie gemeinsam durch.",
    ],
    formTitle: "Sparen Sie Zeit: Selbstauskunft vorab ausfüllen",
    formBody: "Liegen uns Ihre Angaben vor dem Gespräch vor, sprechen wir direkt über konkrete Zahlen, statt erst Daten zu sammeln. Dauert etwa 10 Minuten.",
    formCta: "Selbstauskunft ausfüllen",
    instagramLead: "Bis dahin: Auf Instagram erklärt Sandeep, wie Immobilien in Deutschland funktionieren.",
    instagramCta: "Sandeep auf Instagram folgen",
  },
  en: {
    title: "Your strategy call is booked",
    heading: "Thank you{name}!",
    headingAccent: "Your strategy call is booked.",
    intro: "You'll find the confirmation and the calendar invite in your inbox. The call takes about 30 minutes, is free and comes with no obligation.",
    whenLabel: "Your appointment",
    withHost: "with {host}",
    noDetails: "The date, time and dial-in details are in your confirmation email from Calendly.",
    reschedule: "Need to move the call? Use the link in your confirmation email.",
    prepareTitle: "How to get the most out of the call",
    prepare: [
      "Your net monthly income and roughly how much equity you could invest.",
      "Your residence status, for example Blue Card or permanent residence, and how long you have been in Germany.",
      "What you want to achieve: lower your tax bill, build a pension or grow a portfolio.",
      "Your questions. Write them down and we'll go through them together.",
    ],
    formTitle: "Save time: fill in your self-disclosure first",
    formBody: "With your details in front of us before the call, we can talk about concrete numbers straight away instead of collecting data. Takes about 10 minutes.",
    formCta: "Fill in the self-disclosure",
    instagramLead: "Until then: on Instagram Sandeep explains how property in Germany works.",
    instagramCta: "Follow Sandeep on Instagram",
  },
};

type Search = Record<string, string | string[] | undefined>;

/** A short, plain name from Calendly's query, or nothing. */
function cleanName(value: string | string[] | undefined): string | null {
  const v = (Array.isArray(value) ? value[0] : value)?.trim();
  if (!v || v.length > 60 || !/^[\p{L}\p{M}' .-]+$/u.test(v)) return null;
  return v;
}

/** "Monday, 7 December 2026 · 10:00 - 10:30 CET", in Berlin time, or nothing. */
function formatSlot(lang: Lang, startRaw: string | string[] | undefined, endRaw: string | string[] | undefined) {
  const start = new Date(String(Array.isArray(startRaw) ? startRaw[0] : startRaw ?? ""));
  if (Number.isNaN(start.getTime())) return null;
  const end = new Date(String(Array.isArray(endRaw) ? endRaw[0] : endRaw ?? ""));
  const locale = lang === "de" ? "de-DE" : "en-GB";
  const date = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: TIME_ZONE }).format(start);
  const time = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", hour12: lang === "en", timeZone: TIME_ZONE });
  const zone =
    new Intl.DateTimeFormat(locale, { timeZone: TIME_ZONE, timeZoneName: "short" }).formatToParts(start).find((p) => p.type === "timeZoneName")
      ?.value ?? "";
  const range = Number.isNaN(end.getTime()) ? time.format(start) : `${time.format(start)} - ${time.format(end)}`;
  return { date, time: lang === "de" ? `${range} Uhr ${zone}` : `${range} ${zone}` };
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const copy = isLang(lang) ? COPY[lang] : COPY.de;
  return {
    title: copy.title,
    description: copy.headingAccent,
    // A post-booking page has no business in search results.
    robots: { index: false, follow: false },
  };
}

export default async function BookingThanksPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Search>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const copy = COPY[lang];
  const query = await searchParams;

  const firstName = cleanName(query.invitee_first_name) ?? cleanName(query.invitee_full_name)?.split(" ")[0] ?? null;
  const host = cleanName(query.assigned_to);
  const slot = formatSlot(lang, query.event_start_time, query.event_end_time);

  return (
    <main className="lp-sec lp-wash lp-thanks">
      <TrackSchedule />
      <div className="lp-wrap">
        <div className="lp-head">
          <h1>
            {copy.heading.replace("{name}", firstName ? `, ${firstName}` : "")}{" "}
            <span className="lp-accent">{copy.headingAccent}</span>
          </h1>
          <p className="lp-head__intro">{copy.intro}</p>
        </div>

        <div className="lp-card wb-thanks-card">
          {slot ? (
            <dl className="wb-facts">
              <div>
                <dt>{copy.whenLabel}</dt>
                <dd>
                  {slot.date}
                  <br />
                  {slot.time}
                  {host ? (
                    <>
                      <br />
                      {copy.withHost.replace("{host}", host)}
                    </>
                  ) : null}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="tm-note">{copy.noDetails}</p>
          )}
          <p className="tm-small">{copy.reschedule}</p>
        </div>

        <div className="wb-next">
          <h2>{copy.prepareTitle}</h2>
          <ul className="lp-checks">
            {copy.prepare.map((item) => (
              <li key={item}>
                <LineIcon d={ICON_CHECK_CIRCLE} size={24} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lp-card tm-form">
          <h2>{copy.formTitle}</h2>
          <p>{copy.formBody}</p>
          <PrimaryCta href={SELF_DISCLOSURE_URL}>{copy.formCta}</PrimaryCta>
        </div>

        <p className="tm-insta">
          {copy.instagramLead}{" "}
          <a href={INSTAGRAM_URL} {...EXTERNAL_LINK_PROPS}>
            {copy.instagramCta}
          </a>
        </p>
      </div>
    </main>
  );
}
