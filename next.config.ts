import { withBotId } from "botid/next/config";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // All imagery is local to /public — no remotePatterns needed.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

/**
 * `withBotId` installs the proxy routes BotID needs in order to classify a
 * request. It pairs with `instrumentation-client.ts`, which declares which
 * routes are protected — without that file `checkBotId()` never sees a
 * classification, and the two form routes would silently fall through
 * unprotected.
 */
export default withBotId(nextConfig);
