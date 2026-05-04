"use client";

import { useEffect, useState } from "react";
import type { ReviewModel } from "@/lib/mockData";
import { ReviewCard } from "@/components/profile/ReviewCard";
import { PrimaryButton } from "@/components/forms/PrimaryButton";
import { loadWorkerReply, saveWorkerReply } from "@/lib/workerReviewRepliesStorage";

type Props = {
  review: ReviewModel;
};

export function WorkerReviewThreadCard({ review }: Props) {
  const [reply, setReply] = useState("");
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    setReply(loadWorkerReply(review.id));
  }, [review.id]);

  return (
    <div style={{ marginBottom: 20 }}>
      <ReviewCard review={review} showStaffActions={false} />
      <div
        style={{
          marginTop: 12,
          padding: 14,
          border: "1px solid #e5e5e5",
          borderRadius: "var(--radius-md)",
          background: "#fafbff",
        }}
      >
        <label
          style={{
            display: "block",
            fontSize: 13,
            fontWeight: 700,
            color: "var(--color-label)",
            marginBottom: 8,
          }}
        >
          Your comment for the customer (visible on job history)
        </label>
        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          rows={3}
          placeholder="Thank them, clarify next steps, or respond professionally…"
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 8,
            border: "1px solid #ccc",
            fontSize: 15,
            fontFamily: "var(--font-sans)",
            marginBottom: 12,
          }}
        />
        <PrimaryButton
          variant="solid"
          onClick={() => {
            saveWorkerReply(review.id, reply.trim());
            setSavedFlash(true);
            window.setTimeout(() => setSavedFlash(false), 2000);
          }}
        >
          Save comment
        </PrimaryButton>
        {savedFlash ? (
          <p style={{ marginTop: 10, fontSize: 13, color: "var(--color-muted)" }}>Saved.</p>
        ) : null}
      </div>
    </div>
  );
}
