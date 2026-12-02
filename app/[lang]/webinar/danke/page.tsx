import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLang } from "@/lib/i18n";
import { BOOKING_URL } from "@/lib/links";
import { WEBINAR_EVENT, calendarStamp, webinarContent, webinarDate, webinarTime } from "@/content/webinar";
import { LineIcon, PrimaryCta, ICON_CHECK_CIRCLE } from "@/components/sections/parts";
import "@/components/sections/landing.css";
import "@/components/webinar/webinar.css";

/**
 * Where the webinar registration lands: confirmation, the date with
 * "add to calendar" links, what happens next, and the strategy-call CTA.
 */
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = webinarContent(isLang(lang) ? lang : "de");
  return { title: t.thanks.title, robots: { index: false, follow: false } };
}

function calendarLinks(title: string, details: string) {
  const start = calendarStamp(WEBINAR_EVENT.startsAt);
  const end = calendarStamp(WEBINAR_EVENT.endsAt);
  const google =
    "https://calendar.google.com/calendar/render?" +
    new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${start}/${end}`, details }).toString();
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sandeep Real Estate//Webinar//DE",
    "BEGIN:VEVENT",
    `UID:webinar-${start}@sa-real.de`,
    `DTSTAMP:${start}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${details}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return { google, ics: `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}` };
}

export default async function WebinarThanksPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = webinarContent(lang);
  const title = `Webinar: ${WEBINAR_EVENT.title} - Sandeep Real Estate`;
  const cal = calendarLinks(title, t.thanks.intro);

  return (
    <main className="lp-sec lp-wash lp-thanks">
      <div className="lp-wrap">
        <div className="lp-head">
          <h1>
            {t.thanks.heading} <span className="lp-accent">{t.thanks.headingAccent}</span>
          </h1>
          <p className="lp-head__intro">{t.thanks.intro}</p>
        </div>

        <div className="lp-card wb-thanks-card">
          <dl className="wb-facts">
            <div>
              <dt>{t.thanks.whenLabel}</dt>
              <dd>
                {webinarDate(lang)}
                <br />
                {webinarTime(lang)}
              </dd>
            </div>
          </dl>
          <div className="wb-cal">
            <a href={cal.google} target="_blank" rel="noopener noreferrer">
              {t.thanks.calendarGoogle}
            </a>
            <a href={cal.ics} download="webinar-sandeep-real-estate.ics">
              {t.thanks.calendarIcs}
            </a>
          </div>
        </div>

        <div className="wb-next">
          <h2>{t.thanks.nextTitle}</h2>
          <ul className="lp-checks">
            {t.thanks.next.map((step) => (
              <li key={step}>
                <LineIcon d={ICON_CHECK_CIRCLE} size={24} />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="lp-closing">{t.thanks.ctaLead}</p>
        <div className="lp-cta-row">
          <PrimaryCta href={BOOKING_URL}>{t.thanks.cta}</PrimaryCta>
        </div>
      </div>
    </main>
  );
}
