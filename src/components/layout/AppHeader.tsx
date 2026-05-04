import type { ReactNode } from "react";

type Props = {
  title: string;
  left?: ReactNode;
  right?: ReactNode;
  /** Extra row under title row (search bar etc.) */
  bottom?: ReactNode;
};

export function AppHeader({ title, left, right, bottom }: Props) {
  return (
    <header
      style={{
        background: "var(--color-primary)",
        color: "#fff",
        paddingBottom: bottom ? 12 : 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 14px",
          gap: 12,
        }}
      >
        <div style={{ width: 40, display: "flex", justifyContent: "flex-start" }}>
          {left}
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 18,
            fontWeight: 700,
            flex: 1,
            textAlign: "center",
          }}
        >
          {title}
        </h1>
        <div
          style={{
            width: 72,
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            alignItems: "center",
          }}
        >
          {right}
        </div>
      </div>
      {bottom}
    </header>
  );
}
