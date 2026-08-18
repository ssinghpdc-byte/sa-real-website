/**
 * Deal of the Week waitlist form → Brevo double opt-in.
 *
 * Request  (application/json):
 *   {
 *     firstName: string, lastName: string, email: string, phone: string,
 *     equityBand: "under-50k" | "50k-100k" | "100k-200k" | "over-200k",
 *     dealId: string,     // a slug from content/deals.ts — the mock's hidden `deal_id`
 *     lang: "de" | "en",
 *     website?: string    // honeypot — must stay empty
 *   }
 *
 * Response:
 *   200 { ok: true }
 *   400 { ok: false, errors: { <field>: FormErrorCode } }   // dealId gets "invalid_deal"
 *   403 { ok: false, errors: { _form: "bot_detected" } }
 *   429 { ok: false, errors: { _form: "rate_limited" } }
 *
 * Same "always 200 once past validation/spam" contract as /api/consultation —
 * see that file's header and `lib/forms.ts#logLeadFallback`.
 *
 * The Brevo attribute is literally named `DEAL_ID` (not `deal_id` or
 * `dealSlug`) per the plan: a future backoffice resolves waitlist entries
 * back to a property through this exact field name.
 */

import { NextResponse } from "next/server";
import { sendDoiContact } from "@/lib/brevo";
import { dealBySlug } from "@/content/deals";
import {
  EQUITY_BAND_LABELS,
  clientKey,
  honeypotTripped,
  isBotRequest,
  isRateLimited,
  logLeadFallback,
  parseWaitlist,
} from "@/lib/forms";

export const runtime = "nodejs";

/** Street address if we have one, else the district — never the slug alone. */
function dealLabel(slug: string): string {
  const deal = dealBySlug(slug);
  if (!deal) return slug;
  return deal.address ?? deal.district.de;
}

export async function POST(request: Request) {
  if (await isBotRequest()) {
    return NextResponse.json({ ok: false, errors: { _form: "bot_detected" } }, { status: 403 });
  }

  const key = clientKey(request, "waitlist");
  if (isRateLimited(key)) {
    return NextResponse.json({ ok: false, errors: { _form: "rate_limited" } }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { _form: "required" } }, { status: 400 });
  }

  const parsed = parseWaitlist(body);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, errors: parsed.errors }, { status: 400 });
  }
  const data = parsed.data;

  if (honeypotTripped(data.website)) {
    return NextResponse.json({ ok: true });
  }

  const listId = Number(process.env.BREVO_LIST_ID_WAITLIST);
  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID_WAITLIST);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

  const result = await sendDoiContact({
    email: data.email,
    listId,
    templateId,
    // `/danke`, not `/deal-of-the-week?joined=1`: nothing reads that query
    // param, so confirming the email dropped the visitor back onto an empty
    // form with no acknowledgement that it had worked.
    redirectionUrl: `${siteUrl}/${data.lang}/danke`,
    attributes: {
      // VORNAME / NACHNAME, not FIRSTNAME / LASTNAME: this Brevo account's
      // name attributes are German-named and are the ones mapped to Brevo's
      // canonical `firstname` / `lastname` field keys. Creating FIRSTNAME and
      // LASTNAME would have made unlinked duplicate text attributes sitting
      // beside the real ones.
      VORNAME: data.firstName,
      NACHNAME: data.lastName,
      SMS: data.phone,
      EQUITY_BAND: EQUITY_BAND_LABELS[data.equityBand],
      SOURCE: "Website — Warteliste",
      // DEAL_ID is the machine key a future backoffice matches on; DEAL is the
      // human-readable one so the contact is recognisable in Brevo's UI.
      DEAL_ID: data.dealId,
      DEAL: dealLabel(data.dealId),
    },
  });

  if (!result.ok) {
    logLeadFallback({
      route: "waitlist",
      lang: data.lang,
      payload: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        equityBand: data.equityBand,
        dealId: data.dealId,
      },
      brevoStatus: result.status,
      brevoBody: result.brevoBody,
    });
  }

  return NextResponse.json({ ok: true });
}
