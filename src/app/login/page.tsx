"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { UnderlinedInput } from "@/components/forms/UnderlinedInput";
import { PrimaryButton } from "@/components/forms/PrimaryButton";
import { usePersona } from "@/components/providers/PersonaProvider";

export default function LoginPage() {
  const router = useRouter();
  const { persona } = usePersona();
  const [email, setEmail] = useState(
    persona === "worker" ? "worker@skillshop.demo" : "johndoe@gmail.com",
  );
  const [password, setPassword] = useState("demo");

  function submit() {
    if (persona === "worker") {
      router.push("/worker/profile?tab=active");
    } else {
      router.push("/home");
    }
  }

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
            margin: "0 auto 16px",
            width: 140,
            height: 140,
            position: "relative",
            borderRadius: "50%",
            overflow: "hidden",
          }}
        >
          <Image
            src="https://placehold.co/280x280/F5E6C8/333333?text=Welcome"
            alt="Welcome illustration"
            width={280}
            height={280}
            priority
          />
        </div>
        <h2 style={{ margin: "8px 0 4px", fontSize: 26 }}>Welcome</h2>
        <p style={{ color: "var(--color-muted)", marginBottom: 28 }}>
          We are glad to see you.
        </p>
        <UnderlinedInput
          label="Email"
          placeholder="johndoe@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <UnderlinedInput
          label="Password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div style={{ textAlign: "right", marginBottom: 20 }}>
          <Link href="#" style={{ color: "var(--color-label)", fontSize: 14 }}>
            Forgot Password?
          </Link>
        </div>
        <PrimaryButton variant="solid" onClick={submit}>
          Log in
        </PrimaryButton>
        <div style={{ height: 14 }} />
        <Link href="/register" style={{ textDecoration: "none" }}>
          <PrimaryButton variant="soft">Create account</PrimaryButton>
        </Link>
      </div>
    </MobileShell>
  );
}
