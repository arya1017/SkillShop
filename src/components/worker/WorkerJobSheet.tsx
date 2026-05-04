"use client";

import { useEffect, useState } from "react";
import { ExternalLink, MapPin, Phone, User, X } from "lucide-react";
import type { JobCardModel, ReviewModel } from "@/lib/mockData";
import { ReviewCard } from "@/components/profile/ReviewCard";
import { loadWorkerReply } from "@/lib/workerReviewRepliesStorage";

type Props = {
  open: boolean;
  onClose: () => void;
  job: JobCardModel | null;
  variant: "active" | "past";
  review: ReviewModel | null;
};

function mapsHref(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function WorkerJobSheet({ open, onClose, job, variant, review }: Props) {
  const [savedReply, setSavedReply] = useState("");

  useEffect(() => {
    if (!open) {
      setSavedReply("");
      return;
    }
    if (review?.id) {
      setSavedReply(loadWorkerReply(review.id));
    } else {
      setSavedReply("");
    }
  }, [open, review]);

  if (!open || !job) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={variant === "active" ? "Job and client details" : "Job and review"}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        padding: 12,
      }}
    >
      <div
        style={{
          width: "min(100%, var(--max-mobile))",
          background: "#fff",
          borderRadius: "var(--radius-md) 16px 0 0",
          maxHeight: "88dvh",
          overflow: "auto",
          padding: "18px 16px 28px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 14,
            gap: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--color-muted)" }}>
              {variant === "active" ? "Active job" : "Past job"}
            </div>
            <h2 style={{ margin: "4px 0 0", fontSize: 18, fontWeight: 800 }}>{job.title}</h2>
            <div style={{ fontSize: 13, color: "var(--color-muted)", marginTop: 4 }}>
              {job.statusLine} · {job.dateTimeLine}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{ border: "none", background: "#f0f0f0", borderRadius: "50%", padding: 8 }}
          >
            <X size={20} />
          </button>
        </div>

        <section style={{ marginBottom: 18 }}>
          <h3 style={{ fontSize: 13, fontWeight: 800, color: "var(--color-label)", marginBottom: 10 }}>
            Client
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 15 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <User size={18} color="var(--color-primary)" />
              <strong>{job.clientName}</strong>
            </span>
            <a
              href={`tel:${job.clientPhone.replace(/\s/g, "")}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: "var(--color-primary-deep)",
                fontWeight: 600,
              }}
            >
              <Phone size={18} />
              {job.clientPhone}
            </a>
          </div>
        </section>

        <section style={{ marginBottom: 18 }}>
          <h3 style={{ fontSize: 13, fontWeight: 800, color: "var(--color-label)", marginBottom: 10 }}>
            Location
          </h3>
          <p style={{ margin: 0, lineHeight: 1.5, fontSize: 15, color: "var(--color-text)" }}>
            {job.addressLine}
            <br />
            {job.city} {job.pincode}
          </p>
          <a
            href={mapsHref(job.mapQuery)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginTop: 12,
              padding: "12px 16px",
              borderRadius: "var(--radius-sm)",
              background: "var(--color-primary)",
              color: "#fff",
              fontWeight: 700,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            <MapPin size={18} />
            Open in Maps
            <ExternalLink size={16} />
          </a>
        </section>

        {variant === "past" && review ? (
          <section style={{ marginTop: 8 }}>
            <h3 style={{ fontSize: 13, fontWeight: 800, color: "var(--color-label)", marginBottom: 10 }}>
              Customer review
            </h3>
            <ReviewCard review={review} showStaffActions={false} />
            {savedReply ? (
              <div
                style={{
                  marginTop: 12,
                  padding: 12,
                  background: "rgba(93,148,195,0.1)",
                  borderRadius: 8,
                  fontSize: 14,
                }}
              >
                <strong>Your reply (from Reviews tab):</strong>
                <p style={{ margin: "8px 0 0", color: "var(--color-muted)" }}>{savedReply}</p>
              </div>
            ) : null}
          </section>
        ) : null}
      </div>
    </div>
  );
}
