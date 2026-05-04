import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Light grey page bg vs white sheet */
  variant?: "page" | "sheet";
};

export function MobileShell({
  children,
  className = "",
  style,
  variant = "page",
}: Props) {
  const bg = variant === "sheet" ? "var(--color-white)" : "var(--color-page)";
  return (
    <div
      className={`mobile-shell page-fade ${className}`.trim()}
      style={{
        minHeight: "100dvh",
        maxWidth: "var(--max-mobile)",
        margin: "0 auto",
        background: bg,
        position: "relative",
        boxShadow: "0 0 0 1px rgba(0,0,0,0.04)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
