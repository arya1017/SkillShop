"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Camera, Images } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { AppHeader } from "@/components/layout/AppHeader";
import { UnderlinedInput } from "@/components/forms/UnderlinedInput";
import { PrimaryButton } from "@/components/forms/PrimaryButton";
import {
  DEFAULT_USER_PROFILE,
  imageFileToDataUrl,
  loadUserProfile,
  saveUserProfile,
  type StoredUserProfile,
} from "@/lib/profileStorage";

const PLACEHOLDER =
  "https://placehold.co/160x160/e8e8e8/666666?text=You";

export function HomeProfileClient() {
  const [profile, setProfile] = useState<StoredUserProfile>(DEFAULT_USER_PROFILE);
  const [saved, setSaved] = useState(false);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setProfile(loadUserProfile());
  }, []);

  const persist = useCallback((next: StoredUserProfile) => {
    setProfile(next);
    saveUserProfile(next);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }, []);

  const onAvatarFiles = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const dataUrl = await imageFileToDataUrl(file);
      setProfile((prev) => {
        const next = { ...prev, avatarDataUrl: dataUrl };
        saveUserProfile(next);
        return next;
      });
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2500);
    } catch {
      alert("Could not use that image. Try another photo.");
    }
  };

  return (
    <MobileShell variant="sheet">
      <StatusBarDecor />
      <AppHeader
        title="My profile"
        left={
          <Link href="/home" aria-label="Back to home" style={{ color: "#fff", display: "flex" }}>
            <ArrowLeft size={24} />
          </Link>
        }
        bottom={
          <div
            style={{
              padding: "0 14px 12px",
              fontSize: 13,
              fontWeight: 600,
              opacity: 0.95,
            }}
          >
            View and edit your details
          </div>
        }
      />
      <div style={{ padding: "20px 18px 40px", background: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 24 }}>
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: "50%",
              overflow: "hidden",
              position: "relative",
              background: "#eee",
              border: "3px solid var(--color-primary)",
            }}
          >
            <Image
              src={profile.avatarDataUrl ?? PLACEHOLDER}
              alt="Profile"
              fill
              sizes="112px"
              style={{ objectFit: "cover" }}
              unoptimized={Boolean(profile.avatarDataUrl)}
            />
          </div>
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            style={{ display: "none" }}
            onChange={(e) => {
              void onAvatarFiles(e.target.files);
              e.target.value = "";
            }}
          />
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => {
              void onAvatarFiles(e.target.files);
              e.target.value = "";
            }}
          />
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 14px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--color-primary)",
                background: "#fff",
                color: "var(--color-primary)",
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              <Camera size={18} />
              Camera
            </button>
            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 14px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--color-primary)",
                background: "#fff",
                color: "var(--color-primary)",
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              <Images size={18} />
              Gallery
            </button>
          </div>
        </div>

        <UnderlinedInput
          label="Name"
          value={profile.name}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
        />
        <UnderlinedInput
          label="Email"
          type="email"
          autoComplete="email"
          value={profile.email}
          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
        />
        <UnderlinedInput
          label="Phone"
          type="tel"
          autoComplete="tel"
          value={profile.phone}
          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
        />
        <UnderlinedInput
          label="City"
          value={profile.city}
          onChange={(e) => setProfile({ ...profile, city: e.target.value })}
        />
        <label style={{ display: "block", width: "100%", marginBottom: 20 }}>
          <span
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--color-label)",
              marginBottom: 4,
            }}
          >
            Address
          </span>
          <textarea
            value={profile.addressLine}
            onChange={(e) => setProfile({ ...profile, addressLine: e.target.value })}
            rows={3}
            placeholder="Flat, building, area…"
            style={{
              width: "100%",
              border: "none",
              borderBottom: "2px solid var(--color-primary-alt)",
              padding: "8px 0",
              fontSize: 16,
              outline: "none",
              background: "transparent",
              color: "var(--color-text)",
              resize: "vertical",
              fontFamily: "var(--font-sans)",
            }}
          />
        </label>

        <PrimaryButton variant="solid" onClick={() => persist(profile)}>
          Save changes
        </PrimaryButton>
        {saved ? (
          <p style={{ textAlign: "center", marginTop: 12, color: "var(--color-muted)", fontSize: 14 }}>
            Profile saved.
          </p>
        ) : null}
      </div>
    </MobileShell>
  );
}
