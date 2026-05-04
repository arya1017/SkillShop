"use client";

import { useState } from "react";
import { CalendarClock, Star, User, X } from "lucide-react";
import { PrimaryButton } from "@/components/forms/PrimaryButton";
import { StarRow } from "@/components/profile/StarRow";
import {
  cancelAppointment,
  completeAppointmentWithReview,
  type StoredAppointment,
} from "@/lib/appointmentsStorage";

type Props = {
  appointment: StoredAppointment;
  formatDisplayDate: (isoDate: string) => string;
};

export function AppointmentCard({ appointment: a, formatDisplayDate }: Props) {
  const [cancelOpen, setCancelOpen] = useState(false);
  const [rateOpen, setRateOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  function closeOverlays() {
    setCancelOpen(false);
    setRateOpen(false);
    setCancelReason("");
    setRating(0);
    setComment("");
  }

  return (
    <li
      style={{
        border: "1px solid #e8e8e8",
        borderRadius: "var(--radius-md)",
        padding: 16,
        marginBottom: 14,
        background: "#fafafa",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "inline-block",
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: 0.4,
          textTransform: "uppercase",
          padding: "4px 8px",
          borderRadius: 4,
          marginBottom: 10,
          background:
            a.status === "booked"
              ? "rgba(93,148,195,0.2)"
              : a.status === "cancelled"
                ? "rgba(0,0,0,0.08)"
                : "rgba(194,77,137,0.15)",
          color:
            a.status === "booked"
              ? "var(--color-primary-deep)"
              : a.status === "cancelled"
                ? "var(--color-muted)"
                : "var(--color-accent)",
        }}
      >
        {a.status === "booked"
          ? "Booked"
          : a.status === "cancelled"
            ? "Cancelled"
            : "Completed"}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 10,
          marginBottom: 10,
        }}
      >
        <User size={20} style={{ color: "var(--color-primary)", marginTop: 2 }} />
        <div>
          <div style={{ fontWeight: 800, fontSize: 17 }}>{a.workerName}</div>
          <div style={{ fontSize: 13, color: "var(--color-muted)", marginTop: 2 }}>
            {a.skillLabel}
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 14,
          color: "var(--color-text)",
        }}
      >
        <CalendarClock size={18} style={{ color: "var(--color-label)" }} />
        <span>
          {formatDisplayDate(a.date)} · {a.timeSlot}
        </span>
      </div>
      <div style={{ marginTop: 10, fontSize: 13, color: "var(--color-muted)" }}>
        Rate agreed: ₹{a.hourlyRateInr}/hr
      </div>

      {a.status === "cancelled" && a.cancelReason ? (
        <div
          style={{
            marginTop: 12,
            padding: 10,
            background: "#fff",
            borderRadius: 6,
            fontSize: 13,
            color: "var(--color-muted)",
          }}
        >
          <strong style={{ color: "var(--color-text)" }}>Cancellation reason:</strong>{" "}
          {a.cancelReason}
        </div>
      ) : null}

      {a.status === "completed" && a.rating != null ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>Your rating</div>
          <StarRow rating={a.rating} />
          {a.comment ? (
            <p style={{ marginTop: 8, fontSize: 14, color: "var(--color-muted)", lineHeight: 1.45 }}>
              {a.comment}
            </p>
          ) : null}
        </div>
      ) : null}

      {a.status === "booked" ? (
        <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => setCancelOpen(true)}
            style={{
              flex: 1,
              minWidth: 120,
              padding: "10px 12px",
              borderRadius: "var(--radius-sm)",
              border: "1px solid #ccc",
              background: "#fff",
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            Cancel appointment
          </button>
          <button
            type="button"
            onClick={() => setRateOpen(true)}
            style={{
              flex: 1,
              minWidth: 120,
              padding: "10px 12px",
              borderRadius: "var(--radius-sm)",
              border: "none",
              background: "var(--color-label)",
              color: "#fff",
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            Work done — rate
          </button>
        </div>
      ) : null}

      {cancelOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cancel appointment"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <div
            style={{
              width: "min(100%, var(--max-mobile))",
              background: "#fff",
              borderRadius: "var(--radius-md)",
              padding: 20,
              maxHeight: "85dvh",
              overflow: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <strong style={{ fontSize: 17 }}>Cancel appointment</strong>
              <button
                type="button"
                aria-label="Close"
                onClick={closeOverlays}
                style={{ border: "none", background: "none", padding: 4 }}
              >
                <X size={22} />
              </button>
            </div>
            <p style={{ fontSize: 14, color: "var(--color-muted)", marginBottom: 12 }}>
              Please tell us why you&apos;re cancelling (required).
            </p>
            <textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              rows={4}
              placeholder="Reason for cancellation…"
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 8,
                border: "1px solid #ccc",
                fontSize: 15,
                fontFamily: "var(--font-sans)",
                marginBottom: 16,
              }}
            />
            <PrimaryButton
              variant="solid"
              onClick={() => {
                const t = cancelReason.trim();
                if (t.length < 4) {
                  alert("Please enter a reason (at least 4 characters).");
                  return;
                }
                cancelAppointment(a.id, t);
                closeOverlays();
              }}
            >
              Confirm cancel
            </PrimaryButton>
          </div>
        </div>
      ) : null}

      {rateOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Rate completed work"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <div
            style={{
              width: "min(100%, var(--max-mobile))",
              background: "#fff",
              borderRadius: "var(--radius-md)",
              padding: 20,
              maxHeight: "85dvh",
              overflow: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <strong style={{ fontSize: 17 }}>Rate this job</strong>
              <button
                type="button"
                aria-label="Close"
                onClick={closeOverlays}
                style={{ border: "none", background: "none", padding: 4 }}
              >
                <X size={22} />
              </button>
            </div>
            <p style={{ fontSize: 14, color: "var(--color-muted)", marginBottom: 10 }}>
              How was the work with {a.workerName}?
            </p>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`${n} stars`}
                  onClick={() => setRating(n)}
                  style={{
                    border: "none",
                    background: "none",
                    padding: 4,
                    cursor: "pointer",
                    color: n <= rating ? "var(--color-accent)" : "#ccc",
                  }}
                >
                  <Star
                    size={32}
                    fill={n <= rating ? "var(--color-accent)" : "transparent"}
                    color={n <= rating ? "var(--color-accent)" : "#ccc"}
                    strokeWidth={1.8}
                  />
                </button>
              ))}
            </div>
            <label style={{ display: "block", marginBottom: 12, fontSize: 13, fontWeight: 700 }}>
              Comments
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              placeholder="What went well or what could improve…"
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 8,
                border: "1px solid #ccc",
                fontSize: 15,
                fontFamily: "var(--font-sans)",
                marginBottom: 16,
              }}
            />
            <PrimaryButton
              variant="solid"
              disabled={rating < 1}
              onClick={() => {
                const t = comment.trim();
                if (t.length < 4) {
                  alert("Please add a short comment (at least 4 characters).");
                  return;
                }
                completeAppointmentWithReview(a.id, rating, t);
                closeOverlays();
              }}
            >
              Submit rating
            </PrimaryButton>
          </div>
        </div>
      ) : null}
    </li>
  );
}
