"use client";

import type { InputHTMLAttributes } from "react";

type Props = {
  label: string;
  /** Use design token blue labels */
  labelColor?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function UnderlinedInput({
  label,
  labelColor = "var(--color-label)",
  style,
  ...rest
}: Props) {
  return (
    <label
      style={{
        display: "block",
        width: "100%",
        marginBottom: 18,
      }}
    >
      <span
        style={{
          display: "block",
          fontSize: 13,
          fontWeight: 600,
          color: labelColor,
          marginBottom: 4,
        }}
      >
        {label}
      </span>
      <input
        {...rest}
        style={{
          width: "100%",
          border: "none",
          borderBottom: "2px solid var(--color-primary-alt)",
          padding: "8px 0",
          fontSize: 16,
          outline: "none",
          background: "transparent",
          color: "var(--color-text)",
          ...style,
        }}
      />
    </label>
  );
}
