"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import {
  ProfileTabs,
  type ProfileTabId,
} from "@/components/profile/ProfileTabs";
import { JobCard } from "@/components/jobs/JobCard";
import { BottomNavFab } from "@/components/layout/BottomNavFab";
import { WorkerJobSheet } from "@/components/worker/WorkerJobSheet";
import { WorkerReviewThreadCard } from "@/components/worker/WorkerReviewThreadCard";
import {
  getReviewById,
  MOCK_JOBS,
  MOCK_REVIEWS,
  WORKER_PROFILE,
} from "@/lib/mockData";

function tabFromQuery(raw: string | null): ProfileTabId {
  if (raw === "active" || raw === "past" || raw === "review" || raw === "info") {
    return raw;
  }
  return "info";
}

export function ProfileClient() {
  const sp = useSearchParams();
  const tab = tabFromQuery(sp.get("tab"));

  const activeJobs = useMemo(() => MOCK_JOBS.filter((j) => j.phase === "active"), []);
  const pastJobs = useMemo(() => MOCK_JOBS.filter((j) => j.phase === "past"), []);

  const [sheet, setSheet] = useState<{
    job: (typeof MOCK_JOBS)[number];
    variant: "active" | "past";
  } | null>(null);

  const sheetReview =
    sheet?.variant === "past" && sheet.job.linkedReviewId
      ? getReviewById(sheet.job.linkedReviewId) ?? null
      : null;

  return (
    <MobileShell variant="sheet">
      <StatusBarDecor />
      <ProfileHeader
        name={WORKER_PROFILE.name}
        imageUrl={WORKER_PROFILE.profileImage}
        backHref="/worker"
      />
      <ProfileTabs active={tab} baseHref="/worker/profile" />
      <div style={{ padding: "16px 14px 100px", background: "#fff", minHeight: 360 }}>
        {tab === "info" ? (
          <div>
            {[
              ["Name", WORKER_PROFILE.name],
              ["Email", WORKER_PROFILE.email],
              ["Password", "************"],
              ["Phone", WORKER_PROFILE.phone],
              ["OTP", WORKER_PROFILE.otp],
            ].map(([label, val]) => (
              <div
                key={label}
                style={{
                  padding: "14px 0",
                  borderBottom: "1px solid #e8e8e8",
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "var(--color-label)",
                    marginBottom: 4,
                  }}
                >
                  {label}
                </div>
                <div style={{ color: "#aaa", fontSize: 15 }}>{val}</div>
              </div>
            ))}
            <p style={{ fontSize: 12, color: "var(--color-muted)", marginTop: 16 }}>
              Source: {WORKER_PROFILE.source} (mock backend seed, not self-registered).
            </p>
          </div>
        ) : null}
        {tab === "active" ? (
          <div>
            <p style={{ fontSize: 13, color: "var(--color-muted)", marginBottom: 12 }}>
              Tap a job to see client contact and location. Open in Maps for directions.
            </p>
            {activeJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                onPress={() => setSheet({ job, variant: "active" })}
              />
            ))}
          </div>
        ) : null}
        {tab === "past" ? (
          <div>
            <p style={{ fontSize: 13, color: "var(--color-muted)", marginBottom: 12 }}>
              Tap a job to read the customer&apos;s review and open the work location in Maps.
            </p>
            {pastJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                onPress={() => setSheet({ job, variant: "past" })}
              />
            ))}
          </div>
        ) : null}
        {tab === "review" ? (
          <div>
            <p style={{ fontSize: 13, color: "var(--color-muted)", marginBottom: 14 }}>
              Add a professional comment for each customer. It is also shown on past job
              details when you have replied.
            </p>
            {MOCK_REVIEWS.map((r) => (
              <WorkerReviewThreadCard key={r.id} review={r} />
            ))}
          </div>
        ) : null}
      </div>
      <BottomNavFab href="/worker/profile?tab=active" />
      <WorkerJobSheet
        open={sheet !== null}
        onClose={() => setSheet(null)}
        job={sheet?.job ?? null}
        variant={sheet?.variant ?? "active"}
        review={sheetReview}
      />
    </MobileShell>
  );
}
