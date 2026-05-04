import Image from "next/image";
import Link from "next/link";
import type { SkillWorker } from "@/lib/mockData";
import { StarRow } from "@/components/profile/StarRow";

type Props = {
  worker: SkillWorker;
  href: string;
};

export function WorkerListRow({ worker, href }: Props) {
  return (
    <Link
      href={href}
      style={{
        textDecoration: "none",
        color: "inherit",
        display: "block",
      }}
    >
      <article
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 0",
          borderBottom: "1px solid #eee",
          cursor: "pointer",
          transition: "background 0.15s ease",
        }}
        className="worker-list-row-hit"
      >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: "50%",
          overflow: "hidden",
          position: "relative",
          flexShrink: 0,
          background: "#eee",
        }}
      >
        <Image
          src={worker.avatarUrl}
          alt=""
          fill
          sizes="52px"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
          {worker.name}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <StarRow rating={worker.rating} />
          <span style={{ fontSize: 13, color: "var(--color-muted)" }}>
            {worker.rating.toFixed(1)}
          </span>
        </div>
      </div>
      <div
        style={{
          textAlign: "right",
          flexShrink: 0,
        }}
      >
        <div style={{ fontWeight: 700, fontSize: 16, color: "var(--color-primary-deep)" }}>
          ₹{worker.hourlyRateInr}
        </div>
        <div style={{ fontSize: 12, color: "var(--color-muted)" }}>per hour</div>
      </div>
      </article>
    </Link>
  );
}
