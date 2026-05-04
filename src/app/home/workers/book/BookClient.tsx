"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { AppHeader } from "@/components/layout/AppHeader";
import { PrimaryButton } from "@/components/forms/PrimaryButton";
import {
  findWorkerForBooking,
  getServiceLabel,
} from "@/lib/mockData";
import { appendAppointment } from "@/lib/appointmentsStorage";

const TIME_SLOTS = [
  "9:00 AM – 11:00 AM",
  "11:00 AM – 1:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "6:00 PM – 8:00 PM",
] as const;

function todayISODate(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function BookClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const skillId = sp.get("skill") ?? "plumber";
  const workerId = sp.get("worker") ?? "";
  const label = getServiceLabel(skillId);
  const worker = useMemo(
    () => findWorkerForBooking(skillId, workerId),
    [skillId, workerId],
  );

  const [date, setDate] = useState(todayISODate());
  const [timeSlot, setTimeSlot] = useState<string | null>(null);

  const backHref = `/home/workers?skill=${encodeURIComponent(skillId)}`;

  if (!worker) {
    return (
      <MobileShell variant="sheet">
        <StatusBarDecor />
        <AppHeader
          title="Schedule"
          left={
            <Link href={backHref} style={{ color: "#fff", display: "flex" }}>
              <ArrowLeft size={24} />
            </Link>
          }
        />
        <div style={{ padding: 24, textAlign: "center" }}>
          <p style={{ color: "var(--color-muted)" }}>Worker not found.</p>
          <Link href={backHref} style={{ color: "var(--color-label)", fontWeight: 600 }}>
            Back to list
          </Link>
        </div>
      </MobileShell>
    );
  }

  return (
    <MobileShell variant="sheet">
      <StatusBarDecor />
      <AppHeader
        title="Schedule"
        left={
          <Link href={backHref} aria-label="Back" style={{ color: "#fff", display: "flex" }}>
            <ArrowLeft size={24} />
          </Link>
        }
        bottom={
          <div style={{ padding: "0 14px 4px", fontSize: 13, fontWeight: 600, opacity: 0.95 }}>
            {label} · ₹{worker.hourlyRateInr}/hr
          </div>
        }
      />
      <div style={{ padding: "16px 14px 32px", background: "#fff" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 24,
            paddingBottom: 16,
            borderBottom: "1px solid #eee",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              overflow: "hidden",
              position: "relative",
              flexShrink: 0,
            }}
          >
            <Image
              src={worker.avatarUrl}
              alt=""
              fill
              sizes="56px"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>{worker.name}</div>
            <div style={{ fontSize: 14, color: "var(--color-muted)", marginTop: 2 }}>
              {label}
            </div>
          </div>
        </div>

        <label style={{ display: "block", marginBottom: 20 }}>
          <span
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 700,
              color: "var(--color-label)",
              marginBottom: 8,
            }}
          >
            Date
          </span>
          <input
            type="date"
            value={date}
            min={todayISODate()}
            onChange={(e) => setDate(e.target.value)}
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: "var(--radius-md)",
              border: "1px solid #ccc",
              fontSize: 16,
              fontFamily: "var(--font-sans)",
            }}
          />
        </label>

        <div style={{ marginBottom: 10 }}>
          <span
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 700,
              color: "var(--color-label)",
              marginBottom: 10,
            }}
          >
            Time window
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {TIME_SLOTS.map((slot) => {
              const on = timeSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTimeSlot(slot)}
                  style={{
                    textAlign: "left",
                    padding: "14px 16px",
                    borderRadius: "var(--radius-md)",
                    border: on ? "2px solid var(--color-primary)" : "1px solid #ccc",
                    background: on ? "rgba(93, 148, 195, 0.12)" : "#fff",
                    fontSize: 15,
                    fontWeight: on ? 700 : 500,
                    cursor: "pointer",
                    fontFamily: "var(--font-sans)",
                    color: "var(--color-text)",
                  }}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <PrimaryButton
          variant="solid"
          style={{ marginTop: 24 }}
          disabled={!timeSlot}
          onClick={() => {
            if (!timeSlot) return;
            appendAppointment({
              workerName: worker.name,
              workerId: worker.id,
              skillId,
              skillLabel: label,
              date,
              timeSlot,
              hourlyRateInr: worker.hourlyRateInr,
            });
            router.push("/home");
          }}
        >
          Confirm booking
        </PrimaryButton>
      </div>
    </MobileShell>
  );
}
