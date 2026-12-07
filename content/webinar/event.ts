/**
 * The webinar's facts: the one place to change the date, time or language.
 * Every date on /webinar, its countdown, the thank-you page, the calendar
 * file and the Close note are derived from these values.
 *
 * Instants carry an explicit offset (Berlin is +01:00 in winter, +02:00 in
 * summer), never a bare date: the countdown compares against the visitor's
 * clock, wherever they are.
 *
 * Friday 11 December 2026, 11:00 Berlin time, as scheduled in WebinarJam
 * (confirmed 2026-12-07; the 2026-12-02 briefing had said Sunday 13 December).
 * About 90 minutes plus live Q&A, in English; the slot is two hours to cover
 * the Q&A. Keep this in step with the WebinarJam schedule.
 */
export const WEBINAR_EVENT = {
  startsAt: "2026-12-11T11:00:00+01:00",
  endsAt: "2026-12-11T13:00:00+01:00",
  /** Working title (final title still to be approved by Sandeep). */
  title: "The 40 % Problem",
} as const;

const TIME_ZONE = "Europe/Berlin";

/** "Montag, 7. Dezember 2026" / "Monday, 7 December 2026", in Berlin time. */
export function webinarDate(lang: "de" | "en"): string {
  return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(new Date(WEBINAR_EVENT.startsAt));
}

/** "Mo., 7. Dez." / "Mon 7 Dec" - for the one-line header. */
export function webinarDateShort(lang: "de" | "en"): string {
  return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: TIME_ZONE,
  }).format(new Date(WEBINAR_EVENT.startsAt));
}

/** "11.12.2026" - the date as Close's lead source shows it ("Webinar 11.12.2026"). */
export function webinarDateNumeric(): string {
  return new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: TIME_ZONE }).format(
    new Date(WEBINAR_EVENT.startsAt),
  );
}

/** "11:00 - 13:00 Uhr MEZ" / "11:00 am - 1:00 pm CET" (CEST/MESZ in summer). */
export function webinarTime(lang: "de" | "en"): string {
  const locale = lang === "de" ? "de-DE" : "en-GB";
  const fmt = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    hour12: lang === "en",
    timeZone: TIME_ZONE,
  });
  const start = new Date(WEBINAR_EVENT.startsAt);
  const from = fmt.format(start);
  const to = fmt.format(new Date(WEBINAR_EVENT.endsAt));
  const zone =
    new Intl.DateTimeFormat(locale, { timeZone: TIME_ZONE, timeZoneName: "short" })
      .formatToParts(start)
      .find((p) => p.type === "timeZoneName")?.value ?? "";
  return lang === "de" ? `${from} - ${to} Uhr ${zone}` : `${from} - ${to} ${zone}`;
}

/** UTC stamp for calendar files and Google Calendar links: 20261207T180000Z. */
export function calendarStamp(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
