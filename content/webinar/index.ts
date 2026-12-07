import type { Lang } from "@/lib/i18n";
import type { WebinarContent } from "./types";
import { de } from "./de";
import { en } from "./en";

export type { WebinarContent } from "./types";
export { WEBINAR_EVENT, webinarDate, webinarDateShort, webinarDateNumeric, webinarTime, calendarStamp } from "./event";

export function webinarContent(lang: Lang): WebinarContent {
  return lang === "en" ? en : de;
}
