const STORAGE_KEY = "skillshop_worker_review_replies";

type ReplyMap = Record<string, string>;

function isClient(): boolean {
  return typeof window !== "undefined";
}

function loadAll(): ReplyMap {
  if (!isClient()) return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as ReplyMap;
    }
    return {};
  } catch {
    return {};
  }
}

export function loadWorkerReply(reviewId: string): string {
  return loadAll()[reviewId] ?? "";
}

export function saveWorkerReply(reviewId: string, text: string): void {
  if (!isClient()) return;
  const next = { ...loadAll(), [reviewId]: text };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}
