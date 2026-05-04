import type { ReactNode } from "react";

export default function WorkerLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 0.6,
          textTransform: "uppercase",
          textAlign: "center",
          padding: "8px 12px",
          background: "#2c3e50",
          color: "#ecf0f1",
        }}
      >
        Worker portal
      </div>
      {children}
    </div>
  );
}
