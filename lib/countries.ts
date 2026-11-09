/**
 * Country dial codes for the e-book form's phone picker. Germany first and
 * preselected; then the countries Sandeep's expat buyers most often come
 * from, then the rest of the EU neighbours. Add a row to offer a country -
 * and enable it in Bird's "Verify destinations", or codes to it fail.
 */
export type DialCountry = { iso: string; dial: string; flag: string; name: { de: string; en: string } };

export const DIAL_COUNTRIES: DialCountry[] = [
  { iso: "DE", dial: "+49", flag: "🇩🇪", name: { de: "Deutschland", en: "Germany" } },
  { iso: "AT", dial: "+43", flag: "🇦🇹", name: { de: "Österreich", en: "Austria" } },
  { iso: "CH", dial: "+41", flag: "🇨🇭", name: { de: "Schweiz", en: "Switzerland" } },
  { iso: "IN", dial: "+91", flag: "🇮🇳", name: { de: "Indien", en: "India" } },
  { iso: "PK", dial: "+92", flag: "🇵🇰", name: { de: "Pakistan", en: "Pakistan" } },
  { iso: "BD", dial: "+880", flag: "🇧🇩", name: { de: "Bangladesch", en: "Bangladesh" } },
  { iso: "LK", dial: "+94", flag: "🇱🇰", name: { de: "Sri Lanka", en: "Sri Lanka" } },
  { iso: "NP", dial: "+977", flag: "🇳🇵", name: { de: "Nepal", en: "Nepal" } },
  { iso: "TR", dial: "+90", flag: "🇹🇷", name: { de: "Türkei", en: "Turkey" } },
  { iso: "EG", dial: "+20", flag: "🇪🇬", name: { de: "Ägypten", en: "Egypt" } },
  { iso: "NG", dial: "+234", flag: "🇳🇬", name: { de: "Nigeria", en: "Nigeria" } },
  { iso: "AE", dial: "+971", flag: "🇦🇪", name: { de: "VAE", en: "UAE" } },
  { iso: "CN", dial: "+86", flag: "🇨🇳", name: { de: "China", en: "China" } },
  { iso: "VN", dial: "+84", flag: "🇻🇳", name: { de: "Vietnam", en: "Vietnam" } },
  { iso: "PH", dial: "+63", flag: "🇵🇭", name: { de: "Philippinen", en: "Philippines" } },
  { iso: "ID", dial: "+62", flag: "🇮🇩", name: { de: "Indonesien", en: "Indonesia" } },
  { iso: "BR", dial: "+55", flag: "🇧🇷", name: { de: "Brasilien", en: "Brazil" } },
  { iso: "UA", dial: "+380", flag: "🇺🇦", name: { de: "Ukraine", en: "Ukraine" } },
  { iso: "RU", dial: "+7", flag: "🇷🇺", name: { de: "Russland", en: "Russia" } },
  { iso: "PL", dial: "+48", flag: "🇵🇱", name: { de: "Polen", en: "Poland" } },
  { iso: "RO", dial: "+40", flag: "🇷🇴", name: { de: "Rumänien", en: "Romania" } },
  { iso: "NL", dial: "+31", flag: "🇳🇱", name: { de: "Niederlande", en: "Netherlands" } },
  { iso: "BE", dial: "+32", flag: "🇧🇪", name: { de: "Belgien", en: "Belgium" } },
  { iso: "FR", dial: "+33", flag: "🇫🇷", name: { de: "Frankreich", en: "France" } },
  { iso: "IT", dial: "+39", flag: "🇮🇹", name: { de: "Italien", en: "Italy" } },
  { iso: "ES", dial: "+34", flag: "🇪🇸", name: { de: "Spanien", en: "Spain" } },
  { iso: "GB", dial: "+44", flag: "🇬🇧", name: { de: "Vereinigtes Königreich", en: "United Kingdom" } },
  { iso: "US", dial: "+1", flag: "🇺🇸", name: { de: "USA / Kanada", en: "USA / Canada" } },
];

/**
 * Picked dial code + typed number -> E.164. A number typed with its own "+"
 * wins over the picker; otherwise one national trunk "0" is dropped
 * ("0151 2345678" with +49 -> "+491512345678"). Italy keeps its leading 0,
 * which is part of the number there.
 */
export function toE164(dial: string, typed: string): string {
  const raw = typed.trim();
  if (raw.startsWith("+")) return `+${raw.replace(/\D/g, "")}`;
  if (raw.startsWith("00")) return `+${raw.slice(2).replace(/\D/g, "")}`;
  let digits = raw.replace(/\D/g, "");
  if (dial !== "+39") digits = digits.replace(/^0/, "");
  return `${dial}${digits}`;
}
