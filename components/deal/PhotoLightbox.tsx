"use client";

/**
 * Click-to-enlarge for the deal page's photography.
 *
 * Built on the native `<dialog>` element rather than a hand-rolled overlay: it
 * gives the top layer, the backdrop, Esc-to-close, focus trapping and
 * return-focus-to-trigger for free, all of which a `position: fixed` div would
 * have to reimplement (usually badly). The only thing added on top is
 * left/right arrow navigation and a click-outside-to-close.
 *
 * Each trigger owns its own dialog but receives the *whole* photo list, so the
 * viewer can page through every image regardless of which tile they opened -
 * including the hero, which is index 0. Two triggers therefore hold two
 * dialogs; only one can ever be open, since `showModal()` is what opens them
 * and a click cannot land on the closed one.
 *
 * The enlarged image is deliberately requested at a larger size than the tile
 * (`sizes="100vw"`), which is the whole point of the feature: the source files
 * are 1370px wide, and a 280px-tall tile only ever downloaded a fraction of
 * that.
 */

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type LightboxPhoto = {
  src: string;
  alt: string;
  caption?: string;
};

export type LightboxCopy = {
  /** Accessible name of the trigger, e.g. "Bild vergrößern". */
  open: string;
  close: string;
  previous: string;
  next: string;
  /** "{current} von {total}" - both placeholders are replaced. */
  counter: string;
};

const triggerStyle: CSSProperties = {
  appearance: "none",
  background: "none",
  border: 0,
  padding: 0,
  margin: 0,
  font: "inherit",
  color: "inherit",
  display: "block",
  width: "100%",
  height: "100%",
  cursor: "zoom-in",
  textAlign: "inherit",
};

const controlStyle: CSSProperties = {
  appearance: "none",
  background: "rgb(255 255 255 / 0.12)",
  border: "1px solid rgb(255 255 255 / 0.28)",
  color: "#fff",
  borderRadius: "999px",
  width: "44px",
  height: "44px",
  display: "grid",
  placeItems: "center",
  cursor: "pointer",
  fontSize: "18px",
  lineHeight: 1,
  flex: "0 0 auto",
};

const captionStyle: CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-mono-label)",
  letterSpacing: "var(--tracking-overline)",
  textTransform: "uppercase",
  color: "rgb(255 255 255 / 0.72)",
};

export function PhotoLightbox({
  photos,
  startIndex,
  copy,
  children,
}: {
  photos: LightboxPhoto[];
  /** Which photo the dialog opens on when this trigger is clicked. */
  startIndex: number;
  copy: LightboxCopy;
  /** The tile as it appears in the page - image, caption overlay and all. */
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(startIndex);
  const [open, setOpen] = useState(false);

  const step = useCallback(
    (delta: number) => setIndex((i) => (i + delta + photos.length) % photos.length),
    [photos.length],
  );

  // Arrow keys are bound on the document rather than the dialog: while a modal
  // dialog is open it owns the keyboard, and focus may sit on any of the three
  // controls inside it, so a handler on one element would miss the others.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, step]);

  function show() {
    setIndex(startIndex);
    setOpen(true);
    dialogRef.current?.showModal();
  }

  const photo = photos[index];

  return (
    <>
      <button type="button" onClick={show} aria-label={copy.open} style={triggerStyle}>
        {children}
      </button>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={copy.open}
        onClose={() => setOpen(false)}
        // Clicking the backdrop lands on the dialog element itself, never on
        // its contents - so this closes on outside clicks without swallowing
        // clicks on the image or the controls.
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        {open && photo && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              maxWidth: "min(1400px, 94vw)",
              maxHeight: "92vh",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
              <span style={captionStyle}>
                {copy.counter.replace("{current}", String(index + 1)).replace("{total}", String(photos.length))}
              </span>
              <button type="button" onClick={() => dialogRef.current?.close()} aria-label={copy.close} style={controlStyle}>
                ✕
              </button>
            </div>

            <div className="sre-lightbox-row" style={{ display: "flex", alignItems: "center", gap: "16px", minHeight: 0 }}>
              {photos.length > 1 && (
                <button type="button" onClick={() => step(-1)} aria-label={copy.previous} style={controlStyle}>
                  ‹
                </button>
              )}

              <Image
                src={photo.src}
                alt={photo.alt}
                width={1370}
                height={913}
                sizes="100vw"
                style={{
                  width: "auto",
                  height: "auto",
                  maxWidth: "100%",
                  maxHeight: "78vh",
                  objectFit: "contain",
                  borderRadius: "var(--radius-sm)",
                }}
              />

              {photos.length > 1 && (
                <button type="button" onClick={() => step(1)} aria-label={copy.next} style={controlStyle}>
                  ›
                </button>
              )}
            </div>

            {photo.caption && <span style={captionStyle}>{photo.caption}</span>}
          </div>
        )}
      </dialog>
    </>
  );
}
