"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { UnderlinedInput } from "@/components/forms/UnderlinedInput";
import { PrimaryButton } from "@/components/forms/PrimaryButton";

export default function AgencyRegisterPage() {
  const router = useRouter();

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
      <div style={{ padding: "8px 28px 32px", textAlign: "center" }}>
        <div
          style={{
            margin: "0 auto 12px",
            width: 120,
            height: 120,
            borderRadius: "50%",
            overflow: "hidden",
            position: "relative",
            background: "#eee",
          }}
        >
          <Image
            src="https://placehold.co/240x240/F5E6C8/333333?text=Hi"
            alt=""
            width={240}
            height={240}
          />
        </div>
        <h2 style={{ margin: "8px 0 4px", fontSize: 24 }}>Welcome</h2>
        <p style={{ color: "var(--color-muted)", marginBottom: 22 }}>
          We are glad to see you.
        </p>
        <div style={{ textAlign: "left" }}>
          <UnderlinedInput label="Name" placeholder="John Doe" />
          <UnderlinedInput label="Email" placeholder="johndoe@gmail.com" />
          <UnderlinedInput label="Password" type="password" placeholder="Password" />
          <UnderlinedInput label="Agency" placeholder="Agency" />
          <UnderlinedInput label="Phone number" placeholder="+9863955495539" />
        </div>
        <PrimaryButton variant="solid" onClick={() => router.push("/verify-email")}>
          Create account
        </PrimaryButton>
        <p style={{ marginTop: 16, fontSize: 14 }}>
          <Link href="/register" style={{ color: "var(--color-label)" }}>
            Full customer registration
          </Link>
        </p>
      </div>
    </MobileShell>
  );
}
