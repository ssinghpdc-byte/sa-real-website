/**
 * Outbound links that are not pages of this site.
 *
 * Kept in one place because the booking link appears on every call-to-action
 * across both pages and both locales — when Calendly's slug changes, this is
 * the only edit.
 */

/** Gagan's Calendly introduction meeting — every "book a call" CTA lands here. */
export const BOOKING_URL = "https://calendly.com/g-singh-sa-real/introduction-meeting";

/** The mailbox offered as the fallback when a form submission fails. */
export const CONTACT_EMAIL = "info@sa-real.de";

/**
 * Props every external link needs. `rel="noopener"` is not optional: without
 * it the opened tab can reach back through `window.opener`.
 */
export const EXTERNAL_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
