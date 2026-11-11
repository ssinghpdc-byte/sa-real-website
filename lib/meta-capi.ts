import "server-only";

import { createHash } from "node:crypto";

import { META_PIXEL_ID } from "@/lib/meta-config";

/**
 * Meta Conversions API: the server-side twin of a browser pixel event. Both
 * carry the same `event_id`, so Meta counts the conversion once even when it
 * arrives twice, and still counts it when an ad blocker ate the browser one.
 *
 * Sent only when the visitor accepted marketing cookies in the banner (the
 * form passes that flag along); sending hashed contact data to Meta without
 * that consent would not be lawful. No-op while `META_CAPI_ACCESS_TOKEN` is
 * unset. Never throws: a tracking failure must not cost a lead.
 */

const GRAPH_VERSION = "v22.0";

/** What the form sends alongside the lead (see `metaSchema` in lib/forms.ts). */
export type MetaClientContext = {
  consent: boolean;
  eventId: string;
  fbp?: string;
  fbc?: string;
  url?: string;
};

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

export async function sendCapiEvent(input: {
  eventName: string;
  meta: MetaClientContext | undefined;
  request: Request;
  email: string;
  /** E.164, e.g. +4917612345678. */
  phone?: string;
  firstName?: string;
  lastName?: string;
}): Promise<void> {
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  const { meta, request } = input;
  if (!token || !meta?.consent) return;

  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    undefined;

  const userData: Record<string, unknown> = {
    em: [sha256(input.email.trim().toLowerCase())],
    client_user_agent: request.headers.get("user-agent") ?? undefined,
    client_ip_address: ip,
    fbp: meta.fbp,
    fbc: meta.fbc,
  };
  if (input.phone) userData.ph = [sha256(input.phone.replace(/\D/g, ""))];
  if (input.firstName) userData.fn = [sha256(input.firstName.trim().toLowerCase())];
  if (input.lastName) userData.ln = [sha256(input.lastName.trim().toLowerCase())];

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: input.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: meta.eventId,
        action_source: "website",
        event_source_url: meta.url,
        user_data: userData,
      },
    ],
  };
  // Lets an event show up under "Test events" in Events Manager while testing.
  if (process.env.META_CAPI_TEST_EVENT_CODE) body.test_event_code = process.env.META_CAPI_TEST_EVENT_CODE;

  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    );
    if (!res.ok) console.error("[meta-capi]", input.eventName, res.status, await res.text().catch(() => ""));
  } catch (error) {
    console.error("[meta-capi]", input.eventName, error);
  }
}
