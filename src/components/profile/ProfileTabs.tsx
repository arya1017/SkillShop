"use client";

import Link from "next/link";

const TABS = [
  { id: "info", label: "INFO" },
  { id: "active", label: "ACTIVE JOBS" },
  { id: "past", label: "PAST JOBS" },
  { id: "review", label: "REVIEW" },
] as const;

export type ProfileTabId = (typeof TABS)[number]["id"];

type Props = {
  active: ProfileTabId;
  /** Worker app base path (customer uses /home). */
  baseHref?: string;
};

export function ProfileTabs({ active, baseHref = "/worker/profile" }: Props) {
  return (
    <div
      style={{
        display: "flex",
        background: "#fff",
        borderBottom: "1px solid #eee",
        overflowX: "auto",
      }}
    >
      {TABS.map((tab) => {
        const isOn = tab.id === active;
        return (
          <Link
            key={tab.id}
            href={`${baseHref}?tab=${tab.id}`}
            scroll={false}
            style={{
              flex: 1,
              textAlign: "center",
              padding: "14px 6px",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 0.3,
              color: isOn ? "var(--color-accent)" : "var(--color-muted)",
              borderBottom: isOn
                ? "3px solid var(--color-accent)"
                : "3px solid transparent",
              whiteSpace: "nowrap",
            }}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
