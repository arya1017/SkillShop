import { Suspense } from "react";
import { SearchClient } from "./SearchClient";

export default function HomeSearchPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: 24, textAlign: "center" }}>Loading search…</div>
      }
    >
      <SearchClient />
    </Suspense>
  );
}
