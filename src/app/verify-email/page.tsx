"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { PrimaryButton } from "@/components/forms/PrimaryButton";
import { CUSTOMER_PROFILE } from "@/lib/mockData";

export default function VerifyEmailPage() {
  const router = useRouter();

  return (
    <MobileShell variant="sheet">
      <StatusBarDecor />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "12px 14px",
          gap: 12,
        }}
      >
        <Link href="/register" aria-label="Back">
          <ArrowLeft size={24} />
        </Link>
        <strong style={{ flex: 1, textAlign: "center", fontSize: 17 }}>
          The Skill Shop
        </strong>
        <span style={{ width: 24 }} />
      </div>
      <div style={{ padding: "24px 28px 120px" }}>
        <h2 style={{ fontSize: 22, marginBottom: 14 }}>Verify you email</h2>
        <p style={{ color: "var(--color-muted)", lineHeight: 1.55, fontSize: 15 }}>
          In order to start using The Skill Shop, we need to verify your email ID,{" "}
          <a href={`mailto:${CUSTOMER_PROFILE.email}`} style={{ color: "#aaa" }}>
            {CUSTOMER_PROFILE.email}
          </a>
        </p>
        <div style={{ marginTop: 36, display: "flex", justifyContent: "center" }}>
          <PrimaryButton
            variant="solid"
            style={{ maxWidth: 280 }}
            onClick={() => router.push("/account-created")}
          >
            Verify email
          </PrimaryButton>
        </div>
      </div>
      <button
        type="button"
        aria-label="Next"
        onClick={() => router.push("/account-created")}
        style={{
          position: "fixed",
          right: 24,
          bottom: 28,
          width: 52,
          height: 52,
          borderRadius: "50%",
          border: "none",
          background: "var(--color-fab)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "var(--shadow-btn)",
          zIndex: 30,
        }}
      >
        <ArrowRight size={24} />
      </button>
    </MobileShell>
  );
}
