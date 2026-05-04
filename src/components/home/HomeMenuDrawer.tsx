"use client";

import Link from "next/link";
import { CalendarDays, Home, UserCircle } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function HomeMenuDrawer({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
    >
      <button
        type="button"
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.45)",
          border: "none",
          cursor: "pointer",
        }}
        aria-label="Close menu"
      />
      <nav
        className="home-menu-panel"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          width: "min(300px, 88vw)",
          background: "#fff",
          boxShadow: "4px 0 24px rgba(0,0,0,0.12)",
          padding: "20px 0",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            padding: "0 20px 16px",
            borderBottom: "1px solid #eee",
            color: "var(--color-text)",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 18 }}>Menu</div>
          <div style={{ fontSize: 12, color: "var(--color-muted)", marginTop: 4 }}>
            Customer
          </div>
        </div>
        <Link
          href="/home"
          onClick={onClose}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "16px 20px",
            color: "var(--color-text)",
            fontWeight: 600,
            fontSize: 16,
          }}
        >
          <Home size={22} color="var(--color-primary)" />
          Home
        </Link>
        <Link
          href="/home/profile"
          onClick={onClose}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "16px 20px",
            color: "var(--color-text)",
            fontWeight: 600,
            fontSize: 16,
          }}
        >
          <UserCircle size={22} color="var(--color-primary)" />
          My profile
        </Link>
        <Link
          href="/home/appointments"
          onClick={onClose}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "16px 20px",
            color: "var(--color-text)",
            fontWeight: 600,
            fontSize: 16,
          }}
        >
          <CalendarDays size={22} color="var(--color-primary)" />
          My appointments
        </Link>
      </nav>
    </div>
  );
}
