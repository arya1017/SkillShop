import { Suspense } from "react";
import { ProfileClient } from "@/app/profile/ProfileClient";

export default function WorkerProfilePage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: 24, textAlign: "center" }}>Loading profile…</div>
      }
    >
      <ProfileClient />
    </Suspense>
  );
}
