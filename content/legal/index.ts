import type { Lang } from "@/lib/i18n";
import type { LegalContent } from "./types";
import { de } from "./de";
import { en } from "./en";

export type { LegalContent, LegalDocument, LegalSection } from "./types";
export { DraftNotice } from "./DraftNotice";
export { LegalPage } from "./LegalPage";

const legalContent: Record<Lang, LegalContent> = { de, en };

export function getLegalContent(lang: Lang): LegalContent {
  return legalContent[lang];
}
