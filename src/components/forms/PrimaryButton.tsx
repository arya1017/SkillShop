"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "solid" | "soft" | "outline";
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function PrimaryButton({
  children,
  variant = "solid",
  style,
  ...rest
}: Props) {
  const base: React.CSSProperties = {
    width: "100%",
    borderRadius: "var(--radius-sm)",
    padding: "14px 16px",
    fontWeight: 700,
    fontSize: 15,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    border: "1px solid rgba(0,0,0,0.35)",
    boxShadow: "var(--shadow-btn)",
    transition: "transform 0.12s ease, filter 0.12s ease",
  };
  const variants: Record<NonNullable<Props["variant"]>, React.CSSProperties> = {
    solid: {
      background: "var(--color-label)",
      color: "#fff",
    },
    soft: {
      background: "#6ba8e6",
      color: "#fff",
    },
    outline: {
      background: "transparent",
      color: "var(--color-accent-magenta)",
      border: "none",
      boxShadow: "none",
      textTransform: "none",
      fontSize: 17,
    },
  };
  return (
    <button
      type="button"
      {...rest}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseDown={(e) => {
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
      }}
      onMouseUp={(e) => {
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
      }}
    >
      {children}
    </button>
  );
}
