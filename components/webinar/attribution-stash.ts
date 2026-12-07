/**
 * Inline script for /webinar/danke (see WebinarAttribution.tsx). A plain
 * module, not "use client": the Server Component needs the string itself, and
 * an export from a client module would arrive as a client reference.
 */

export const STASH_KEY = "wj_reg";

export const ATTRIBUTION_STASH_SCRIPT = `(function(){try{var q=location.search;if(!q||q.length<2)return;sessionStorage.setItem(${JSON.stringify(
  STASH_KEY,
)},q);history.replaceState(history.state,"",location.pathname+location.hash);}catch(e){}})();`;
