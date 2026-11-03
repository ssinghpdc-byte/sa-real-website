"use client";

import { useEffect } from "react";

/**
 * Starts the PDF download once, when the page was opened from the e-book form
 * (`?download=1`). Opened any other way - the Brevo confirmation link, a
 * reload, a shared URL - it does nothing, and the page's own download link
 * is still there.
 */
export function AutoDownload({ file, filename }: { file: string; filename: string }) {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("download") !== "1") return;

    const a = document.createElement("a");
    a.href = file;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();

    // Drop the flag so a reload or a shared link does not download again.
    url.searchParams.delete("download");
    window.history.replaceState(null, "", url.pathname + url.search);
  }, [file, filename]);

  return null;
}
