type Props = {
  message: string;
  actionLabel?: string;
  onActionClick?: () => void;
};

export function NotificationBanner({
  message,
  actionLabel = "SEE NOW",
  onActionClick,
}: Props) {
  return (
    <div
      style={{
        background: "var(--color-banner)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 14px",
        fontSize: 13,
        gap: 12,
      }}
    >
      <span style={{ flex: 1, lineHeight: 1.35 }}>{message}</span>
      <button
        type="button"
        onClick={onActionClick}
        style={{
          background: "none",
          border: "none",
          color: "var(--color-banner-cta)",
          fontWeight: 800,
          fontSize: 12,
          letterSpacing: 0.4,
          whiteSpace: "nowrap",
        }}
      >
        {actionLabel}
      </button>
    </div>
  );
}
