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

  /** "Nürnberg" — used by the nav dropdown and the city filter. */
  city: Record<Lang, string>;
  /** "Nürnberg · Südstadt" — the district line above a card title. */
  district: Record<Lang, string>;
  /**
   * Optional locality label, e.g. "Nürnberg-Südstadt", carried so a waitlist
   * signup arrives in Brevo tagged with something a human recognises rather
   * than only the `slug`. Falls back to `district` when absent.
   *
   * Never the street and house number. This file is compiled into the
   * JavaScript the visitor downloads, so anything here is public whether or not
   * the UI renders it - and the exact address of a building that is still
   * selling off-market is not ours to publish.
   */
  address?: string;
  title: Record<Lang, string>;

  /** Bands, never exact values. Rendered verbatim. */
  priceBand: string;
  sizeBand: string;
  yieldBand: string;
  /**
   * First-year deductible refurbishment cost (Erhaltungsaufwand), as a band.
   * Optional: only refurbishment deals have one. Whatever renders it must also
   * carry the "deduction, not a refund" caveat — read as cash it overstates
   * the benefit by roughly the inverse of the marginal rate.
   */
  taxBand?: string;

  /** Path under /public, or null to render the design's placeholder frame. */
  image: string | null;
  imageAlt: Record<Lang, string>;
  /** Caption for the hero image in the enlarged view; falls back to `imageAlt`. */
  imageCaption?: Record<Lang, string>;

  /**
   * Secondary photography for the deal page's photo grid. Per-deal data, so it
   * lives here rather than in `content/deal/*.ts` — swapping the deal is then a
   * single-file edit. `caption` is rendered over the tile; keep it honest about
   * what the image actually is (a render, a Musterbild) rather than implying it
   * is the unit being sold.
   */
  photos?: {
    src: string;
    alt: Record<Lang, string>;
    caption: Record<Lang, string>;
  }[];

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
    slug: "nuernberg-suedstadt",
    // Closed 2026-10-29: every unit is sold or reserved. The page stays up as a
    // reference and renders its sold state (no waitlist, no reservation CTA).
    status: "sold",
    dealOfTheWeek: true,
    city: { de: "Nürnberg", en: "Nuremberg" },
    district: { de: "Nürnberg · Südstadt", en: "Nuremberg · Südstadt" },
    // Street deliberately omitted - the exact address stays off the public site
    // and out of the client bundle. `district` is what a signup is tagged with.
    title: {
      de: "Wohnhaus von 1958, 17 Einheiten",
      en: "1958 building, 17 units",
    },
    // Bands over the ten units still available (WE1, 2, 4, 5, 6, 7, 9, 10, 11,
    // 13). The seven reserved units are the seven smallest in the building, so
    // the size band starts higher than the building's own range.
    priceBand: "€215k – €450k",
    sizeBand: "60 – 82 m²",
    // Gross yield (Bruttorendite) — that is what the exposés state. 4.4% on the
    // tenanted units, 5.2 – 5.3% on the refurbished WG units.
    yieldBand: "4.4 – 5.3%",
    // Erhaltungsaufwand in year one across the available refurbished units
    // (€46,200 – €53,500). The building as a whole starts at €28,500, but those
    // smaller units are all reserved.
    taxBand: "€46k – €54k",
    image: "/assets/deal-nuernberg-facade.jpg",
    imageAlt: {
      de: "Visualisierung der Fassade, Wohnhaus in der Nürnberger Südstadt",
      en: "Visualisation of the facade, apartment building in Nuremberg Südstadt",
    },
    imageCaption: { de: "Fassade · Visualisierung", en: "Facade · visualisation" },
    photos: [
      {
        src: "/assets/deal-nuernberg-kitchen.jpg",
        alt: {
          de: "Einbauküche und Arbeitsplatz nach der Sanierung",
          en: "Fitted kitchen and workspace after refurbishment",
        },
        caption: { de: "Küche · Musterbild", en: "Kitchen · sample image" },
      },
      {
        src: "/assets/deal-nuernberg-bathroom.jpg",
        alt: {
          de: "Neues Badezimmer mit Walk-in-Dusche nach der Sanierung",
          en: "New bathroom with walk-in shower after refurbishment",
        },
        caption: { de: "Bad · Musterbild", en: "Bathroom · sample image" },
      },
      {
        src: "/assets/deal-nuernberg-bedroom-balcony.jpg",
        alt: {
          de: "Zimmer mit Balkonzugang und Arbeitsplatz nach der Sanierung",
          en: "Room with balcony access and desk after refurbishment",
        },
        caption: { de: "Zimmer · Musterbild", en: "Room · sample image" },
      },
      {
        src: "/assets/deal-nuernberg-bedroom.jpg",
        alt: {
          de: "Möbliertes Zimmer mit Einbauschrank nach der Sanierung",
          en: "Furnished room with fitted wardrobe after refurbishment",
        },
        caption: { de: "Zimmer · Musterbild", en: "Room · sample image" },
      },
    ],
    // No `releaseAt`: this building is already selling — seven of the 17 units
    // are reserved — so there is nothing to count down to. The deal page reads
    // the absence as "reservation open" and renders the open card instead of a
    // countdown. Set this again for the next deal that has a real release date
    // ahead of it.
  },
  // Only the deal that actually has a page lives here. The design mock listed
  // three, but there is one deal page, so the other two rendered in the nav
  // dropdown as separate entries that all resolved to this same deal — three
  // links promising three properties and delivering one. Add a second entry
  // here only once there is somewhere distinct for it to lead.
];

/**
 * Deals the nav dropdown lists. Sold deals stay in it, labelled as sold, so
 * the dropdown never renders empty while there is no open deal.
 */
export function navDeals(): Deal[] {
  return [...DEALS.filter((d) => d.status !== "sold"), ...DEALS.filter((d) => d.status === "sold")].slice(0, 6);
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
