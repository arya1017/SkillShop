import { Battery, Signal, Wifi } from "lucide-react";

type Props = {
  /** Matches blue headers in designs */
  tone?: "primary" | "splash";
};

export function StatusBarDecor({ tone = "primary" }: Props) {
  const bg =
    tone === "splash" ? "var(--color-splash)" : "var(--color-status)";
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "8px 14px 6px",
        background: bg,
        color: "#fff",
        fontSize: 13,
        fontWeight: 600,
      }}
      aria-hidden
    >
      <span>11:11</span>
      <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Signal size={16} strokeWidth={2} />
        <Wifi size={16} strokeWidth={2} />
        <Battery size={18} strokeWidth={2} />
      </span>
    </div>
  );
}
