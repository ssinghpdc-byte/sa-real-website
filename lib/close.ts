/**
 * Server-only client for the Close CRM calls the website makes: find a lead
 * by email, create a lead, add a note. Mirrors the Make scenario that turns a
 * Calendly booking into a Close lead (status NEU, one contact with a home
 * email and a mobile phone, `utm_source` set), so website leads arrive in
 * Close in the same shape.
 *
 * Auth is HTTP Basic with the API key as the username and an empty password.
 * `CLOSE_API_KEY` is read from `process.env` only; never import this file from
 * a Client Component.
 *
 * Landmines from work-sa/CLAUDE.md that shaped this file:
 * - Custom fields are written as `{"custom": {"<Field Name>": value}}`; a flat
 *   `cf_<id>` key returns 200 and sets nothing.
 * - `PUT /lead/<id>/` with `custom` REPLACES the whole custom dict. So an
 *   existing lead is never updated from here - it gets a note instead.
 */

import "server-only";

const CLOSE_API = "https://api.close.com/api/v1";

/** Lead status "NEU" - the status the Calendly -> Close scenario uses too. */
export const CLOSE_STATUS_NEU = "stat_wbrFXbu8caD1ZqCrLRy4zuqWI8f7MKOhtxgV8ugMG4x";

export type CloseResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; status: number; body: unknown };

async function closeFetch<T>(path: string, init: { method: "GET" | "POST" | "PUT"; body?: unknown }): Promise<CloseResult<T>> {
  const key = process.env.CLOSE_API_KEY;
  if (!key) return { ok: false, status: 0, body: { message: "CLOSE_API_KEY is not set" } };

  try {
    const res = await fetch(`${CLOSE_API}${path}`, {
      method: init.method,
      headers: {
        authorization: `Basic ${Buffer.from(`${key}:`).toString("base64")}`,
        accept: "application/json",
        ...(init.body ? { "content-type": "application/json" } : {}),
      },
      body: init.body ? JSON.stringify(init.body) : undefined,
      cache: "no-store",
    });
    const body = await res.json().catch(() => null);
    return res.ok ? { ok: true, data: body as T } : { ok: false, status: res.status, body };
  } catch (err) {
    return { ok: false, status: 0, body: { message: err instanceof Error ? err.message : String(err) } };
  }
}

/** The id of the first lead with a contact using this email, or null. */
export async function findLeadIdByEmail(email: string): Promise<CloseResult<string | null>> {
  // zod has already validated the address; quotes are stripped so it cannot
  // break out of the quoted search term.
  const query = encodeURIComponent(`email_address:"${email.replace(/"/g, "")}"`);
  const res = await closeFetch<{ data: { id: string }[] }>(`/lead/?query=${query}&_fields=id&_limit=1`, { method: "GET" });
  if (!res.ok) return res;
  return { ok: true, data: res.data.data[0]?.id ?? null };
}

export async function createLead(input: {
  name: string;
  email: string;
  /** Optional: WebinarJam registrations may come without one. */
  phone?: string;
  /** By field NAME, e.g. { utm_source: "instagram", "Letzter Lead-Magnet": "E-Book" }. */
  custom: Record<string, string>;
}): Promise<CloseResult<string>> {
  const res = await closeFetch<{ id: string }>("/lead/", {
    method: "POST",
    body: {
      name: input.name,
      status_id: CLOSE_STATUS_NEU,
      contacts: [
        {
          name: input.name,
          emails: [{ type: "home", email: input.email }],
          ...(input.phone ? { phones: [{ type: "mobile", phone: input.phone }] } : {}),
        },
      ],
      custom: input.custom,
    },
  });
  return res.ok ? { ok: true, data: res.data.id } : res;
}

export async function addLeadNote(leadId: string, note: string): Promise<CloseResult> {
  const res = await closeFetch("/activity/note/", { method: "POST", body: { lead_id: leadId, note } });
  return res.ok ? { ok: true, data: undefined } : res;
}

/** A lead as Close returns it. Custom fields read back as flat "custom.cf_<id>" keys. */
export async function getLead(leadId: string): Promise<CloseResult<Record<string, unknown>>> {
  return closeFetch<Record<string, unknown>>(`/lead/${encodeURIComponent(leadId)}/`, { method: "GET" });
}

/**
 * Sets single custom fields by id WITHOUT touching the others, using Close's
 * dotted `"custom.cf_<id>": value` update. (Sending `{"custom": {...}}`
 * would replace the whole dict - see the header.) The caller should read the
 * lead back to confirm, since a wrong key shape returns 200 and sets nothing.
 */
export async function setLeadCustomFields(leadId: string, fields: Record<string, string>): Promise<CloseResult> {
  const body = Object.fromEntries(Object.entries(fields).map(([id, v]) => [`custom.${id}`, v]));
  const res = await closeFetch(`/lead/${encodeURIComponent(leadId)}/`, { method: "PUT", body });
  return res.ok ? { ok: true, data: undefined } : res;
}
