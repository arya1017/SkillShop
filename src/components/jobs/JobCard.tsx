import Image from "next/image";
import { Trees, Wallet, Zap } from "lucide-react";
import type { JobCardModel } from "@/lib/mockData";

type Props = {
  job: JobCardModel;
  onPress?: () => void;
};

export function JobCard({ job, onPress }: Props) {
  const interactive = Boolean(onPress);
  return (
    <article
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={onPress}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onPress?.();
              }
            }
          : undefined
      }
      style={{
        display: "flex",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        marginBottom: 14,
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        cursor: interactive ? "pointer" : undefined,
      }}
    >
      <div
        style={{
          width: "34%",
          minHeight: 120,
          background: "var(--color-cream-light)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 10,
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: "50%",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Image
            src={job.avatarUrl}
            alt=""
            fill
            sizes="88px"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
      <div
        style={{
          flex: 1,
          background: "var(--color-primary)",
          color: "#fff",
          padding: "14px 14px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div style={{ fontWeight: 700, fontSize: 16 }}>{job.title}</div>
        <div style={{ fontSize: 13, opacity: 0.92, lineHeight: 1.35 }}>
          <div>{job.statusLine}</div>
          <div>{job.dateTimeLine}</div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginTop: "auto",
            paddingTop: 8,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Wallet size={16} />
            ₹{job.priceInr}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Zap size={16} />
            {job.energyPoints}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Trees size={16} />
            {job.treePoints}
          </span>
        </div>
      </div>
    </article>
  );
}
