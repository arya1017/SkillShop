"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { PrimaryButton } from "@/components/forms/PrimaryButton";

export default function AccountCreatedPage() {
  const router = useRouter();

  return (
    <main
      style={{
        minHeight: "100dvh",
        maxWidth: "var(--max-mobile)",
        margin: "0 auto",
        background: "#fff",
      }}
    >
      <StatusBarDecor />
      <p style={{ padding: "10px 16px", color: "var(--color-muted)", fontSize: 14 }}>
        Account created
      </p>
      <div
        style={{
          padding: "24px 28px 48px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div style={{ width: "min(280px, 80%)", marginBottom: 28 }}>
          <Image
            src="https://placehold.co/560x400/eeeeee/777777?text=Compass+illustration"
            alt="Success illustration"
            width={560}
            height={400}
            priority
          />
        </div>
        <p style={{ color: "var(--color-muted)", lineHeight: 1.55, fontSize: 15 }}>
          Your account has been created. You can now explore our platform.
        </p>
        <PrimaryButton
          variant="outline"
          onClick={() => router.push("/home")}
          style={{ marginTop: 20 }}
        >
          Explore
        </PrimaryButton>
        <Link href="/login" style={{ marginTop: 20, color: "var(--color-label)" }}>
          Go to login
        </Link>
      </div>
    </main>
  );
}
