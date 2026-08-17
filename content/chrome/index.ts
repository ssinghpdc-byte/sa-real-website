import type { Lang } from "@/lib/i18n";
import type { ChromeContent } from "./types";
import { de } from "./de";
import { en } from "./en";

const CHROME: Record<Lang, ChromeContent> = { de, en };

export function chromeContent(lang: Lang): ChromeContent {
  return CHROME[lang];
}

export type { ChromeContent } from "./types";
