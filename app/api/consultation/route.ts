/**
 * Home page `#contact` form → Brevo double opt-in.
 *
 * Request  (application/json):
 *   {
 *     firstName: string, lastName: string, email: string, phone: string,
 *     goal: "rental-income" | "capital-growth" | "own-use",
 *     lang: "de" | "en",
 *     website?: string   // honeypot — must stay empty
 *   }
 *
 * Response:
 *   200 { ok: true }                                — accepted (see note below)
 *   400 { ok: false, errors: { <field>: FormErrorCode } }
 *   403 { ok: false, errors: { _form: "bot_detected" } }
 *   429 { ok: false, errors: { _form: "rate_limited" } }
 *
 * IMPORTANT: a 200 means "we durably logged/attempted the lead", not "Brevo
 * confirmed it". If the Brevo API call fails after validation passes, this
 * still returns 200 — see `logLeadFallback` in lib/forms.ts. Only
 * validation failures, bot detection and rate limiting produce a non-200.
 *
 * See `plans/sa-website-nextjs-vercel-port.md` → "Forms → Brevo".
 */

import { checkBotId } from "botid/server";
import { NextResponse } from "next/server";
import { sendDoiContact } from "@/lib/brevo";
import {
  clientKey,
  honeypotTripped,
  isRateLimited,
  logLeadFallback,
  parseConsultation,
} from "@/lib/forms";

export const runtime = "nodejs";

const GOAL_ATTRIBUTE: Record<string, string> = {
  "rental-income": "Rental income",
  "capital-growth": "Capital growth",
  "own-use": "Own use",
};

export async function POST(request: Request) {
  const verification = await checkBotId();
  if (verification.isBot) {
    return NextResponse.json({ ok: false, errors: { _form: "bot_detected" } }, { status: 403 });
  }

  const key = clientKey(request, "consultation");
  if (isRateLimited(key)) {
    return NextResponse.json({ ok: false, errors: { _form: "rate_limited" } }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { _form: "required" } }, { status: 400 });
  }

  const parsed = parseConsultation(body);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, errors: parsed.errors }, { status: 400 });
  }
  const data = parsed.data;

  if (honeypotTripped(data.website)) {
    // Pretend success — don't tip off the bot that it was caught.
    return NextResponse.json({ ok: true });
  }

  const listId = Number(process.env.BREVO_LIST_ID_CONSULTATION);
  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID_CONSULTATION);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

  const result = await sendDoiContact({
    email: data.email,
    listId,
    templateId,
    redirectionUrl: `${siteUrl}/${data.lang}/danke`,
    attributes: {
      FIRSTNAME: data.firstName,
      LASTNAME: data.lastName,
      SMS: data.phone,
      GOAL: GOAL_ATTRIBUTE[data.goal] ?? data.goal,
    },
  });

  if (!result.ok) {
    logLeadFallback({
      route: "consultation",
      lang: data.lang,
      payload: { firstName: data.firstName, lastName: data.lastName, email: data.email, phone: data.phone, goal: data.goal },
      brevoStatus: result.status,
      brevoBody: result.brevoBody,
    });
  }

  // Always success-shaped once validation + spam checks pass — see file header.
  return NextResponse.json({ ok: true });
}
