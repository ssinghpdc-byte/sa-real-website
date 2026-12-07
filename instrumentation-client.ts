import { initBotId } from "botid/client/core";

/**
 * Declares which routes Vercel BotID protects. Next.js 15.3+ runs this file on
 * the client automatically; it is the companion to `withBotId()` in
 * next.config.ts. Both halves are required — with only one, `checkBotId()` in
 * the route handlers never receives a classification.
 *
 * Only the lead-capture routes are listed. Everything else on this site is
 * static and has nothing to abuse.
 */
initBotId({
  protect: [
    { path: "/api/consultation", method: "POST" },
    { path: "/api/waitlist", method: "POST" },
    { path: "/api/ebook", method: "POST" },
    { path: "/api/ebook/code", method: "POST" },
    // Every route whose handler calls isBotRequest() must be listed: without
    // the client token checkBotId() calls the request a bot and the handler
    // 403s. /api/webinar was missing, so every webinar sign-up failed at the
    // code-check step with the generic error (found 2026-12-07).
    { path: "/api/webinar", method: "POST" },
  ],
});
