"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { AppHeader } from "@/components/layout/AppHeader";
import { BottomNavFab } from "@/components/layout/BottomNavFab";
import { WorkerListRow } from "@/components/workers/WorkerListRow";
import { DEFAULT_TIER1_CITY } from "@/lib/tier1Cities";
import { getServiceLabel, getWorkersForSkill } from "@/lib/mockData";

export function WorkersClient() {
  const sp = useSearchParams();
  const skillId = sp.get("skill") ?? "plumber";
  const city = sp.get("city") ?? DEFAULT_TIER1_CITY;
  const label = getServiceLabel(skillId);
  const workers = useMemo(() => getWorkersForSkill(skillId), [skillId]);

  return (
    <MobileShell variant="sheet">
      <StatusBarDecor />
      <AppHeader
        title={label}
        left={
          <Link
            href="/home"
            aria-label="Back to home"
            style={{ color: "#fff", display: "flex", alignItems: "center" }}
          >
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
            Workers in {city} — tap to schedule
          </div>
        }
      />
      <div style={{ padding: "8px 14px 100px", background: "#fff" }}>
        {workers.map((w) => (
          <WorkerListRow
            key={w.id}
            worker={w}
            href={`/home/workers/book?skill=${encodeURIComponent(skillId)}&worker=${encodeURIComponent(w.id)}&city=${encodeURIComponent(city)}`}
          />
        ))}
      </div>
      <BottomNavFab href="/home" />
    </MobileShell>
  );
}
