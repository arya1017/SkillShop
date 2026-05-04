import Image from "next/image";
import type { ReviewModel } from "@/lib/mockData";
import { StarRow } from "./StarRow";

type Props = {
  review: ReviewModel;
  /** Show DELETE / EDIT (customer-facing mock). Hidden in worker review thread. */
  showStaffActions?: boolean;
};

export function ReviewCard({ review, showStaffActions = true }: Props) {
  return (
    <article
      style={{
        border: "1px solid #e5e5e5",
        borderRadius: "var(--radius-md)",
        padding: 14,
        marginBottom: 14,
        background: "#fff",
      }}
    >
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Image
            src={review.authorAvatar}
            alt=""
            fill
            sizes="48px"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700 }}>{review.authorName}</div>
          <StarRow rating={review.rating} />
        </div>
      </div>
      {review.wrongTitle ? (
        <div style={{ marginTop: 12, fontSize: 13, color: "var(--color-muted)" }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>{review.wrongTitle}</div>
          <div>{review.wrongBody}</div>
        </div>
      ) : null}
      {review.improvedTitle ? (
        <div style={{ marginTop: 10, fontSize: 13, color: "var(--color-muted)" }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>{review.improvedTitle}</div>
          <div>{review.improvedBody}</div>
        </div>
      ) : null}
      {review.sectionTitle ? (
        <div style={{ marginTop: 12, fontSize: 13, color: "var(--color-muted)" }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>{review.sectionTitle}</div>
          <div>{review.sectionBody}</div>
        </div>
      ) : null}
      {showStaffActions && review.wrongTitle ? (
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <button
            type="button"
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 6,
              border: "1px solid #ccc",
              background: "#fafafa",
            }}
          >
            DELETE
          </button>
          <button
            type="button"
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 6,
              border: "1px solid #ccc",
              background: "#fafafa",
            }}
          >
            EDIT
          </button>
        </div>
      ) : null}
    </article>
  );
}
