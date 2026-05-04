"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { usePersona } from "@/components/providers/PersonaProvider";
import { Check, Menu } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { UnderlinedInput } from "@/components/forms/UnderlinedInput";
import { PrimaryButton } from "@/components/forms/PrimaryButton";

export default function CustomerRegisterPage() {
  const router = useRouter();
  const { persona, setPersona } = usePersona();
  const [phoneOk, setPhoneOk] = useState(true);
  const [aadhaarFile, setAadhaarFile] = useState<string | null>(null);

  useEffect(() => {
    if (!persona) {
      setPersona("customer");
    }
  }, [persona, setPersona]);

  return (
    <MobileShell variant="sheet">
      <StatusBarDecor />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 14px",
        }}
      >
        <Menu size={24} />
        <strong style={{ fontSize: 17 }}>The Skill Shop</strong>
        <span style={{ width: 24 }} />
      </div>
      <div style={{ padding: "8px 24px 100px" }}>
        <UnderlinedInput label="Name" placeholder="John Doe" />
        <UnderlinedInput label="Email" placeholder="johndoe@gmail.com" />
        <div style={{ position: "relative" }}>
          <UnderlinedInput label="Phone number" placeholder="+9863955495539" />
          <button
            type="button"
            aria-pressed={phoneOk}
            onClick={() => setPhoneOk((v) => !v)}
            style={{
              position: "absolute",
              right: 0,
              bottom: 10,
              width: 28,
              height: 28,
              borderRadius: 4,
              border: "none",
              background: "var(--color-label)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {phoneOk ? <Check size={18} /> : null}
          </button>
        </div>
        <UnderlinedInput label="Aadhaar Card" placeholder="Aadhaar number" />
        <label style={{ display: "block", marginBottom: 18 }}>
          <span
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--color-label)",
              marginBottom: 4,
            }}
          >
            Upload Aadhaar Card
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderBottom: "2px solid var(--color-primary-alt)",
              paddingBottom: 8,
            }}
          >
            <span style={{ flex: 1, color: "var(--color-placeholder)" }}>
              {aadhaarFile ?? "Browse"}
            </span>
            <input
              type="file"
              accept="image/*,.pdf"
              style={{ display: "none" }}
              id="aadhaar"
              onChange={(e) =>
                setAadhaarFile(e.target.files?.[0]?.name ?? null)
              }
            />
            <label
              htmlFor="aadhaar"
              style={{
                color: "var(--color-label)",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Browse
            </label>
          </div>
        </label>
        <UnderlinedInput label="Password" type="password" placeholder="Password" />
        <UnderlinedInput label="Confirm Password" type="password" placeholder="Password" />
        <PrimaryButton variant="solid" onClick={() => router.push("/verify-email")}>
          Create account
        </PrimaryButton>
        <p style={{ marginTop: 16, textAlign: "center", fontSize: 14 }}>
          <Link href="/register/normal" style={{ color: "var(--color-label)" }}>
            Create normal account (agency)
          </Link>
        </p>
      </div>
    </MobileShell>
  );
}
