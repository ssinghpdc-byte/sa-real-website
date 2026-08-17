/**
 * The deal inventory shown on the public site.
 *
 * This replaces the design mock's `localStorage["sre_deals_v1"]` read: the
 * backoffice screens are out of scope, so the nav dropdown, the Home deal band
 * and the Deal of the Week page all read this file. Editing this file is the
 * whole publishing workflow.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * BANDS ONLY. Never put an exact price, rent, yield or unit figure in here.
 * ─────────────────────────────────────────────────────────────────────────────
 * Content files are compiled into the JavaScript the visitor downloads, so an
 * exact number in this file is public in the network tab no matter what the UI
 * chooses to render. Exact figures belong in the Erstgespräch — that withheld
 * detail is the conversion driver, and the campaign model forbids publishing
 * them on the website outside phase 3 anyway.
 */

import type { Lang } from "@/lib/i18n";

/** Where a deal sits in the 5-phase campaign model. */
export type DealStatus = "coming-soon" | "waitlist" | "preview" | "live" | "sold";

export type Deal = {
  /** URL segment; also the `deal_id` sent to Brevo with a waitlist signup. */
  slug: string;
  status: DealStatus;
  /** True for the single deal surfaced at /deal-of-the-week. */
  dealOfTheWeek?: boolean;

  /** "Leipzig" — used by the nav dropdown and the city filter. */
  city: Record<Lang, string>;
  /** "Leipzig · Südvorstadt" — the district line above a card title. */
  district: Record<Lang, string>;
  title: Record<Lang, string>;

  /** Bands, never exact values. Rendered verbatim. */
  priceBand: string;
  sizeBand: string;
  yieldBand: string;

  /** Path under /public, or null to render the design's placeholder frame. */
  image: string | null;
  imageAlt: Record<Lang, string>;

  /**
   * ISO 8601 instant the release countdown runs to, with an explicit offset.
   * Server-supplied on purpose: the mock computed `Date.now() + 6d 4h` in
   * componentDidMount, which renders differently on server and client.
   */
  releaseAt?: string;
  /** ISO date the unit was sold — flips the rail headline to "sold this week". */
  soldOn?: string;
};

export const DEALS: Deal[] = [
  {
    slug: "leipzig-suedvorstadt-altbau",
    status: "waitlist",
    dealOfTheWeek: true,
    city: { de: "Leipzig", en: "Leipzig" },
    district: { de: "Leipzig · Südvorstadt", en: "Leipzig · Südvorstadt" },
    title: {
      de: "Sanierter Altbau, 12 Einheiten",
      en: "Renovated Altbau, 12 units",
    },
    priceBand: "€200k – €300k",
    sizeBand: "52 – 78 m²",
    yieldBand: "4 – 5%",
    image: "/assets/property-balcony.jpg",
    imageAlt: {
      de: "Sanierte Wohnung in Leipzig-Südvorstadt",
      en: "Renovated apartment in Leipzig Südvorstadt",
    },
    releaseAt: "2026-08-24T18:00:00+02:00",
  },
  {
    slug: "berlin-neukoelln-neubau",
    status: "live",
    city: { de: "Berlin", en: "Berlin" },
    district: { de: "Berlin · Neukölln", en: "Berlin · Neukölln" },
    title: {
      de: "Neubau-Apartmenthaus",
      en: "New-build studio block",
    },
    priceBand: "€300k – €400k",
    sizeBand: "64 – 82 m²",
    yieldBand: "3,5 – 4%",
    image: "/assets/property-bathroom.jpg",
    imageAlt: {
      de: "Saniertes Badezimmer",
      en: "Renovated bathroom",
    },
  },
  {
    slug: "koeln-ehrenfeld-eckhaus",
    status: "preview",
    city: { de: "Köln", en: "Köln" },
    district: { de: "Köln · Ehrenfeld", en: "Köln · Ehrenfeld" },
    title: {
      de: "Eckhaus, 6 Einheiten",
      en: "Corner house, 6 units",
    },
    priceBand: "€300k – €350k",
    sizeBand: "58 – 74 m²",
    yieldBand: "4 – 4,5%",
    image: null,
    imageAlt: {
      de: "Foto folgt",
      en: "Photography to follow",
    },
  },
];

/** Deals the nav dropdown lists — anything a visitor can act on today. */
export function navDeals(): Deal[] {
  return DEALS.filter((d) => d.status !== "sold").slice(0, 6);
}

/** The one deal /deal-of-the-week renders. */
export function dealOfTheWeek(): Deal {
  const deal = DEALS.find((d) => d.dealOfTheWeek);
  if (!deal) throw new Error("content/deals.ts: no deal is marked dealOfTheWeek");
  return deal;
}

export function dealBySlug(slug: string): Deal | undefined {
  return DEALS.find((d) => d.slug === slug);
}
