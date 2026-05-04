"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePersona } from "@/components/providers/PersonaProvider";
import { MobileShell } from "@/components/layout/MobileShell";
import { PrimaryButton } from "@/components/forms/PrimaryButton";

export default function RolePickerPage() {
  const router = useRouter();
  const { setPersona } = usePersona();

  return (
    <MobileShell variant="sheet">
      <div style={{ padding: "32px 24px" }}>
        <h1 style={{ fontSize: 22, marginBottom: 8 }}>Demo personas</h1>
        <p style={{ color: "var(--color-muted)", marginBottom: 28, lineHeight: 1.5 }}>
          Customers register on the website. Workers are seeded from the backend for
          this mock.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <PrimaryButton
            variant="solid"
            onClick={() => {
              setPersona("customer");
              router.push("/register");
            }}
          >
            Continue as customer
          </PrimaryButton>
          <PrimaryButton
            variant="soft"
            onClick={() => {
              setPersona("worker");
              router.push("/login");
            }}
          >
            Continue as worker (backend user)
          </PrimaryButton>
        </div>
        <p style={{ marginTop: 24, fontSize: 13, color: "var(--color-muted)" }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: "var(--color-label)", fontWeight: 600 }}>
            Log in
          </Link>
        </p>
      </div>
    </MobileShell>
  );
}
