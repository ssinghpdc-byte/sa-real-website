"use client";

/**
 * The navigation for phones and tablets.
 *
 * Until now there was none: `chrome.css` hides `.sre-navmenu` below 1024px, so
 * everything except the logo, the language switcher and the booking button
 * simply vanished - on the width most visitors actually arrive at, since
 * roughly all of them come from Instagram.
 *
 * It is a `<details>` element, so the open/closed state is the browser's and
 * the menu works with JavaScript disabled or still loading. The only thing
 * client-side code adds is closing the panel after a tap: an in-page anchor
 * like `#how` scrolls without a navigation, so without this the panel would
 * stay open on top of the section the visitor just asked to see.
 */

import Link from "next/link";
import { useRef, type CSSProperties } from "react";

const summaryStyle: CSSProperties = {
  listStyle: "none",
  cursor: "pointer",
  width: 40,
  height: 40,
  display: "grid",
  placeItems: "center",
  borderRadius: "999px",
  border: "1px solid var(--hairline,#d9d9dd)",
  fontSize: 16,
  lineHeight: 1,
  color: "var(--ink,#212121)",
};

const panelStyle: CSSProperties = {
  position: "absolute",
  top: "calc(100% + 12px)",
  right: 0,
  zIndex: 30,
  width: "min(320px, calc(100vw - 2 * var(--gutter)))",
  background: "#ffffff",
  border: "1px solid var(--hairline,#d9d9dd)",
  borderRadius: 16,
  overflow: "hidden",
  boxShadow: "var(--shadow-overlay)",
};

const itemStyle: CSSProperties = {
  display: "block",
  padding: "14px 18px",
  color: "var(--ink,#212121)",
  textDecoration: "none",
  fontSize: 16,
  borderTop: "1px solid var(--card-border,#f2f2f2)",
};

export type MobileNavItem = { label: string; href: string; note?: string };

export function MobileNav({ items, label }: { items: MobileNavItem[]; label: string }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  return (
    <details ref={detailsRef} className="sre-navmobile" style={{ position: "relative", marginLeft: "auto" }}>
      <summary aria-label={label} style={summaryStyle}>
        ☰
      </summary>
      <nav
        aria-label={label}
        style={panelStyle}
        onClick={() => {
          if (detailsRef.current) detailsRef.current.open = false;
        }}
      >
        {items.map((item, i) => (
          <Link
            key={item.href + i}
            href={item.href}
            style={{ ...itemStyle, borderTop: i === 0 ? "none" : itemStyle.borderTop }}
          >
            {item.label}
            {item.note && (
              <span style={{ color: "var(--slate,#75758a)", fontSize: 13, marginLeft: 8 }}>{item.note}</span>
            )}
          </Link>
        ))}
      </nav>
    </details>
  );
}
