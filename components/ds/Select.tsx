"use client";

/**
 * Ported from the Claude Design project "Sandeep Real Estate Design System"
 * (736a4f38-a3bb-4d16-988c-9c0afb2ccfa0), source: components/forms/Select.jsx
 *
 * No .prompt.md or .d.ts sibling was fetchable in this environment (see
 * report); this project's _adherence.oxlintrc.json enforces a contract for
 * the sibling <SelectOption> ({ label, value }) but has no rule for <Select>
 * itself, so the prop shape below is taken directly from the source .jsx.
 *
 * Design-system law: same field treatment as Input — radius-xs, thin rule,
 * focus color from --focus-field only.
 */

import type { ChangeEventHandler, CSSProperties } from "react";
import { useState } from "react";

export type SelectOption =
  | string
  | number
  | {
      value: string | number;
      label?: string;
    };

export type SelectProps = {
  label?: string;
  options?: SelectOption[];
  value?: string | number;
  onChange?: ChangeEventHandler<HTMLSelectElement>;
  onDark?: boolean;
  id?: string;
};

export function Select({ label, options = [], value, onChange, onDark = false, id }: SelectProps) {
  const [focused, setFocused] = useState(false);
  const selectId = id || label?.replace(/\s+/g, "-").toLowerCase();

  const wrapperStyle: CSSProperties = { display: "flex", flexDirection: "column", gap: "6px", fontFamily: "var(--font-body)" };

  const labelStyle: CSSProperties = {
    fontSize: "var(--text-caption)",
    fontWeight: "var(--weight-regular)",
    color: onDark ? "var(--text-on-dark-muted)" : "var(--text-secondary)",
  };

  const selectStyle: CSSProperties = {
    padding: "12px 16px",
    fontSize: "var(--text-body)",
    fontFamily: "var(--font-body)",
    border: `1px solid ${focused ? "var(--focus-field)" : onDark ? "var(--border-on-dark)" : "var(--border-default)"}`,
    borderRadius: "var(--radius-xs)",
    background: onDark ? "transparent" : "var(--surface-canvas)",
    color: onDark ? "var(--text-on-dark)" : "var(--text-primary)",
    outline: "none",
    transition: "border-color var(--duration-fast) var(--ease-standard)",
  };

  return (
    <div style={wrapperStyle}>
      {label && (
        <label htmlFor={selectId} style={labelStyle}>
          {label}
        </label>
      )}

      <select
        id={selectId}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={selectStyle}
      >
        {options.map((opt) => {
          const optValue = typeof opt === "object" ? opt.value : opt;
          const optLabel = typeof opt === "object" ? (opt.label ?? opt.value) : opt;
          return (
            <option key={optValue} value={optValue}>
              {optLabel}
            </option>
          );
        })}
      </select>
    </div>
  );
}
