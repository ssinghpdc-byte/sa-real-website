/**
 * The webinar's facts: the one place to change the date, time or language.
 * Every date on /webinar, its countdown, the thank-you page, the calendar
 * file and the Close note are derived from these values.
 *
 * Instants carry an explicit offset (Berlin is +01:00 in winter, +02:00 in
 * summer), never a bare date: the countdown compares against the visitor's
 * clock, wherever they are.
 *
 * PLACEHOLDER (2026-12-02): date not fixed yet. Set to next Monday, 19:00
 * Berlin time, one hour.
 */
export const WEBINAR_EVENT = {
  startsAt: "2026-12-07T19:00:00+01:00",
  endsAt: "2026-12-07T20:00:00+01:00",
  /** Shown on the page and used for the Close "Registrierungs-Lead-Magnet". */
  title: "Immobilien statt Steuern",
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

/** "19:00 - 20:00 Uhr (Berlin)" / "7:00 - 8:00 pm (Berlin time)". */
export function webinarTime(lang: "de" | "en"): string {
  const fmt = new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: lang === "en",
    timeZone: TIME_ZONE,
  });
  const from = fmt.format(new Date(WEBINAR_EVENT.startsAt));
  const to = fmt.format(new Date(WEBINAR_EVENT.endsAt));
  return lang === "de" ? `${from} - ${to} Uhr (Berlin)` : `${from} - ${to} (Berlin time)`;
}

/** UTC stamp for calendar files and Google Calendar links: 20261207T180000Z. */
export function calendarStamp(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
