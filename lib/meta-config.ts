/**
 * Meta Pixel ID, shared by the browser pixel (`lib/meta-pixel.ts`) and the
 * server-side Conversions API (`lib/meta-capi.ts`). Public by design: it
 * ships in every page that runs the pixel. The CAPI access token is secret
 * and lives only in `META_CAPI_ACCESS_TOKEN`.
 */
export const META_PIXEL_ID = "1885915455918906";
