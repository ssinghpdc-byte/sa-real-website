"use client";

/**
 * Ported from the Claude Design project "Sandeep Real Estate Design System"
 * (736a4f38-a3bb-4d16-988c-9c0afb2ccfa0), source: components/forms/Button.jsx
 *
 * Enforced contract (from that project's _adherence.oxlintrc.json — no
 * .prompt.md was fetchable in this environment, see report):
 * - Declared props only: variant, size, onDark, disabled, iconRight,
 *   children, onClick, type (plus key/ref/className/style/children).
 * - variant must be one of 'primary' | 'secondary' | 'outline'.
 * - size must be one of 'sm' | 'md' | 'lg'.
 * - type must be one of 'button' | 'submit'.
 *
 * Design-system law: pill CTA inverts on dark bands (near-black on light,
 * white on dark). "secondary" is text-only, underlined, no filled surface —
 * never add a shadow or extra weight to simulate emphasis.
 */

import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import { useState } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonType = "button" | "submit";

export type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  onDark?: boolean;
  disabled?: boolean;
  iconRight?: ReactNode;
  children?: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: ButtonType;
};

export function Button({
  variant = "primary",
  size = "md",
  onDark = false,
  disabled = false,
  iconRight = null,
  children,
  onClick,
  type = "button",
}: ButtonProps) {
  const [hovered, setHovered] = useState(false);

  const sizes: Record<ButtonSize, CSSProperties> = {
    sm: { padding: "8px 18px", fontSize: "var(--text-button)" },
    md: { padding: "12px 24px", fontSize: "var(--text-button)" },
    lg: { padding: "16px 32px", fontSize: "var(--text-body)" },
  };

  // Pill CTA inverts on dark bands: near-black on light, white on dark.
  const solidBg = onDark ? "var(--canvas)" : "var(--brand-primary)";
  const solidFg = onDark ? "var(--near-black)" : "var(--text-inverse)";
  const solidHover = onDark ? "var(--canvas-hover-on-dark)" : "var(--brand-primary-hover)";

  const variants: Record<ButtonVariant, CSSProperties> = {
    primary: {
      background: hovered && !disabled ? solidHover : solidBg,
      color: solidFg,
      border: "1px solid transparent",
      borderRadius: "var(--radius-pill)",
    },
    // Text-only companion action — underlined, no filled surface.
    secondary: {
      background: "transparent",
      color: onDark ? "var(--text-on-dark)" : "var(--text-primary)",
      border: "1px solid transparent",
      borderRadius: "var(--radius-xs)",
      padding: "8px 0",
      textDecoration: "underline",
      textUnderlineOffset: "4px",
      textDecorationColor: hovered ? "currentColor" : onDark ? "var(--text-on-dark-faint)" : "var(--hairline)",
    },
    // Outlined pill for filters and lightweight taxonomy controls.
    outline: {
      background: hovered && !disabled ? (onDark ? "var(--surface-on-dark-subtle)" : "var(--surface-stone)") : "transparent",
      color: onDark ? "var(--text-on-dark)" : "var(--brand-primary)",
      border: `1px solid ${onDark ? "var(--border-on-dark)" : "var(--border-strong)"}`,
      borderRadius: "var(--radius-xl)",
      padding: "6px 12px",
    },
  };

  const v = variants[variant];
  const style: CSSProperties = {
    ...sizes[size],
    ...v,
    fontFamily: "var(--font-body)",
    fontWeight: "var(--weight-medium)",
    lineHeight: "var(--leading-button)",
    letterSpacing: "var(--tracking-normal)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1,
    transition: "background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={style}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
      {iconRight}
    </button>
  );
}
