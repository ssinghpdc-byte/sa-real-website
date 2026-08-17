import type { Lang } from "@/lib/i18n";
import { de } from "./de";
import { en } from "./en";
import type { DealPageContent } from "./types";

export type { DealPageContent } from "./types";

const CONTENT: Record<Lang, DealPageContent> = { de, en };

export function dealPageContent(lang: Lang): DealPageContent {
  return CONTENT[lang];
}
