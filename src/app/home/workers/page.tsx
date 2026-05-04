import { Suspense } from "react";
import { WorkersClient } from "./WorkersClient";

export default function SkillWorkersPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: 24, textAlign: "center" }}>Loading workers…</div>
      }
    >
      <WorkersClient />
    </Suspense>
  );
}
