"use client";

import { Home, Plus } from "lucide-react";
import Link from "next/link";

type Props = {
  href?: string;
};

export function BottomNavFab({ href = "/home" }: Props) {
  return (
    <nav
      style={{
        position: "fixed",
        left: "50%",
        transform: "translateX(-50%)",
        bottom: 0,
        width: "min(100%, var(--max-mobile))",
        background: "var(--color-primary)",
        padding: "10px 0 14px",
        zIndex: 20,
      }}
    >
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Link
          href={href}
          aria-label="Home or add job"
          style={{
            width: 58,
            height: 58,
            borderRadius: "50%",
            background: "var(--color-fab)",
            border: "2px solid #fff",
            boxShadow: "var(--shadow-btn)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            marginTop: -34,
            position: "relative",
          }}
        >
          <span style={{ position: "relative", display: "inline-flex" }}>
            <Home size={26} strokeWidth={2.2} />
            <Plus
              size={12}
              strokeWidth={3}
              style={{ position: "absolute", right: -2, bottom: -2 }}
            />
          </span>
        </Link>
      </div>
    </nav>
  );
}
