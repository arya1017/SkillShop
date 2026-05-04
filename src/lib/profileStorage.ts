import { CUSTOMER_PROFILE } from "@/lib/mockData";

const STORAGE_KEY = "skillshop_user_profile";

export type StoredUserProfile = {
  name: string;
  email: string;
  phone: string;
  city: string;
  addressLine: string;
  /** JPEG data URL; kept reasonably small via compression on save */
  avatarDataUrl: string | null;
};

export const DEFAULT_USER_PROFILE: StoredUserProfile = {
  name: CUSTOMER_PROFILE.name,
  email: CUSTOMER_PROFILE.email,
  phone: CUSTOMER_PROFILE.phone,
  city: "Mumbai",
  addressLine: "",
  avatarDataUrl: null,
};

function isClient(): boolean {
  return typeof window !== "undefined";
}

export function loadUserProfile(): StoredUserProfile {
  if (!isClient()) return { ...DEFAULT_USER_PROFILE };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_USER_PROFILE };
    const parsed = JSON.parse(raw) as Partial<StoredUserProfile>;
    return {
      ...DEFAULT_USER_PROFILE,
      ...parsed,
      avatarDataUrl:
        typeof parsed.avatarDataUrl === "string" ? parsed.avatarDataUrl : null,
    };
  } catch {
    return { ...DEFAULT_USER_PROFILE };
  }
}

export function saveUserProfile(profile: StoredUserProfile): void {
  if (!isClient()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

/**
 * Resize image in-browser to avoid blowing localStorage quota.
 */
export async function imageFileToDataUrl(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const maxEdge = 512;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Could not read image");
  }
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.82);
}
