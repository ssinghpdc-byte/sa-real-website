"use client";

/**
 * Ported from the Claude Design project "Sandeep Real Estate Design System"
 * (736a4f38-a3bb-4d16-988c-9c0afb2ccfa0), source: components/forms/Input.jsx
 *
 * Enforced contract (from that project's _adherence.oxlintrc.json — no
 * .prompt.md was fetchable in this environment, see report):
 * - Declared props only: label, placeholder, type, error, helpText, value,
 *   onChange, onDark, id (plus key/ref/className/style/children).
 *
 * Design-system law: rectangular fields with a thin rule (radius-xs, the
 * softest in the scale). Focus/error border colors come from tokens only.
 */

import type { ChangeEventHandler, CSSProperties, HTMLInputTypeAttribute } from "react";
import { useState } from "react";

export type InputProps = {
  label?: string;
  placeholder?: string;
  type?: HTMLInputTypeAttribute;
  error?: string;
  helpText?: string;
  value?: string | number;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onDark?: boolean;
  id?: string;
};

export function Input({
  label,
  placeholder,
  type = "text",
  error,
  helpText,
  value,
  onChange,
  onDark = false,
  id,
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const inputId = id || label?.replace(/\s+/g, "-").toLowerCase();

  const borderColor = error
    ? "var(--state-error)"
    : focused
      ? "var(--focus-field)"
      : onDark
        ? "var(--border-on-dark)"
        : "var(--border-default)";

  const wrapperStyle: CSSProperties = { display: "flex", flexDirection: "column", gap: "6px", fontFamily: "var(--font-body)" };

  const labelStyle: CSSProperties = {
    fontSize: "var(--text-caption)",
    fontWeight: "var(--weight-regular)",
    color: onDark ? "var(--text-on-dark-muted)" : "var(--text-secondary)",
  };

  const inputStyle: CSSProperties = {
    padding: "12px 16px",
    fontSize: "var(--text-body)",
    fontFamily: "var(--font-body)",
    lineHeight: "var(--leading-body)",
    // Rectangular fields with a thin rule — the softest radius in the scale.
    border: `1px solid ${borderColor}`,
    borderRadius: "var(--radius-xs)",
    background: onDark ? "transparent" : "var(--surface-canvas)",
    color: onDark ? "var(--text-on-dark)" : "var(--text-primary)",
    outline: "none",
    transition: "border-color var(--duration-fast) var(--ease-standard)",
  };

  const helperStyle: CSSProperties = {
    fontSize: "var(--text-micro)",
    color: error ? "var(--state-error)" : onDark ? "var(--text-on-dark-muted)" : "var(--text-muted)",
  };

  return (
    <div style={wrapperStyle}>
      {label && (
        <label htmlFor={inputId} style={labelStyle}>
          {label}
        </label>
      )}

      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={inputStyle}
      />

      {(error || helpText) && <span style={helperStyle}>{error || helpText}</span>}
    </div>
  );
}
