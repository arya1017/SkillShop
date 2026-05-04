"use client";

import Link from "next/link";
import { ArrowLeft, CalendarClock } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { AppHeader } from "@/components/layout/AppHeader";
import { BottomNavFab } from "@/components/layout/BottomNavFab";
import { AppointmentCard } from "@/components/appointments/AppointmentCard";
import { useAppointments } from "@/lib/useAppointments";

function formatDisplayDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function AppointmentsClient() {
  const appointments = useAppointments();

  return (
    <MobileShell variant="sheet">
      <StatusBarDecor />
      <AppHeader
        title="Appointments"
        left={
          <Link href="/home" aria-label="Back to home" style={{ color: "#fff", display: "flex" }}>
            <ArrowLeft size={24} />
          </Link>
        }
        bottom={
          <div
            style={{
              padding: "0 14px 12px",
              fontSize: 13,
              fontWeight: 600,
              opacity: 0.95,
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <CalendarClock size={16} />
              Customer — your bookings
            </span>
          </div>
        }
      />
      <div style={{ padding: "16px 14px 100px", background: "#fff", minHeight: 280 }}>
        {appointments.length === 0 ? (
          <div style={{ textAlign: "center", padding: "32px 12px" }}>
            <p style={{ color: "var(--color-muted)", lineHeight: 1.55, marginBottom: 20 }}>
              You don&apos;t have any appointments yet. Book a worker from the home
              screen to see them here.
            </p>
            <Link
              href="/home"
              style={{
                color: "var(--color-label)",
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              Back to home
            </Link>
          </div>
        ) : (
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {appointments.map((a) => (
              <AppointmentCard
                key={a.id}
                appointment={a}
                formatDisplayDate={formatDisplayDate}
              />
            ))}
          </ul>
        )}
      </div>
      <BottomNavFab href="/home" />
    </MobileShell>
  );
}
