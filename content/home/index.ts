import type { Lang } from "@/lib/i18n";
import type { HomeContent } from "./types";
import { de } from "./de";
import { en } from "./en";

const HOME: Record<Lang, HomeContent> = { de, en };

export function homeContent(lang: Lang): HomeContent {
  return HOME[lang];
}

export type { HomeContent, StatItem } from "./types";
