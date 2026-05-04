import { Suspense } from "react";
import { BookClient } from "./BookClient";

export default function BookWorkerPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: 24, textAlign: "center" }}>Loading…</div>
      }
    >
      <BookClient />
    </Suspense>
  );
}
