"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Menu } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { AppHeader } from "@/components/layout/AppHeader";
import { JobCard } from "@/components/jobs/JobCard";
import { BottomNavFab } from "@/components/layout/BottomNavFab";
import { MOCK_JOBS } from "@/lib/mockData";

export function SearchClient() {
  const sp = useSearchParams();
  const qRaw = sp.get("q") ?? "";
  const q = qRaw.toLowerCase();

  const jobs = useMemo(() => {
    if (!q) return MOCK_JOBS;
    if (q.includes("plum")) return MOCK_JOBS;
    return MOCK_JOBS.filter((j) => j.title.toLowerCase().includes(q));
  }, [q]);

  return (
    <MobileShell variant="sheet">
      <p style={{ padding: "6px 14px 0", fontSize: 13, color: "var(--color-muted)" }}>
        Search List
      </p>
      <StatusBarDecor />
      <AppHeader
        title="Home"
        left={
          <button
            type="button"
            aria-label="Menu"
            style={{ color: "#fff", background: "none", border: "none", padding: 0 }}
          >
            <Menu size={24} />
          </button>
        }
        bottom={
          <div style={{ padding: "0 14px 12px" }}>
            <div
              style={{
                background: "var(--color-primary-deep)",
                borderRadius: 12,
                padding: "12px 14px",
                color: "#fff",
                fontWeight: 600,
              }}
            >
              <Link href="/home" style={{ color: "#fff" }}>
                {qRaw || "Plumbers"}
              </Link>
            </div>
          </div>
        }
      />
      <div style={{ padding: "12px 14px 100px" }}>
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
      <BottomNavFab href="/home" />
    </MobileShell>
  );
}
