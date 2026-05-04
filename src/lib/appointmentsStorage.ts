const STORAGE_KEY = "skillshop_appointments";
export const APPOINTMENTS_CHANGED_EVENT = "skillshop-appointments";

export type AppointmentStatus = "booked" | "cancelled" | "completed";

export type StoredAppointment = {
  id: string;
  workerName: string;
  workerId: string;
  skillId: string;
  skillLabel: string;
  date: string;
  timeSlot: string;
  hourlyRateInr: number;
  createdAt: string;
  status: AppointmentStatus;
  cancelReason?: string;
  rating?: number;
  comment?: string;
  completedAt?: string;
};

function isClient(): boolean {
  return typeof window !== "undefined";
}

function normalizeRow(raw: Record<string, unknown>): StoredAppointment {
  const statusRaw = raw.status;
  const status: AppointmentStatus =
    statusRaw === "cancelled" || statusRaw === "completed"
      ? statusRaw
      : "booked";

  return {
    id: String(raw.id ?? ""),
    workerName: String(raw.workerName ?? ""),
    workerId: String(raw.workerId ?? ""),
    skillId: String(raw.skillId ?? ""),
    skillLabel: String(raw.skillLabel ?? ""),
    date: String(raw.date ?? ""),
    timeSlot: String(raw.timeSlot ?? ""),
    hourlyRateInr: Number(raw.hourlyRateInr ?? 0),
    createdAt: String(raw.createdAt ?? ""),
    status,
    cancelReason:
      typeof raw.cancelReason === "string" ? raw.cancelReason : undefined,
    rating: typeof raw.rating === "number" ? raw.rating : undefined,
    comment: typeof raw.comment === "string" ? raw.comment : undefined,
    completedAt:
      typeof raw.completedAt === "string" ? raw.completedAt : undefined,
  };
}

function persistAppointments(list: StoredAppointment[]): void {
  if (!isClient()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function loadAppointments(): StoredAppointment[] {
  if (!isClient()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) =>
      normalizeRow(item as Record<string, unknown>),
    );
  } catch {
    return [];
  }
}

export function notifyAppointmentsChanged(): void {
  if (!isClient()) return;
  window.dispatchEvent(new Event(APPOINTMENTS_CHANGED_EVENT));
}

export function appendAppointment(
  entry: Omit<StoredAppointment, "id" | "createdAt" | "status">,
): void {
  if (!isClient()) return;
  const list = loadAppointments();
  const next: StoredAppointment = {
    ...entry,
    id: `appt-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    createdAt: new Date().toISOString(),
    status: "booked",
  };
  persistAppointments([next, ...list]);
  notifyAppointmentsChanged();
}

export function updateAppointment(
  id: string,
  patch: Partial<StoredAppointment>,
): void {
  if (!isClient()) return;
  const list = loadAppointments();
  const idx = list.findIndex((a) => a.id === id);
  if (idx < 0) return;
  const nextList = [...list];
  nextList[idx] = { ...nextList[idx], ...patch };
  persistAppointments(nextList);
  notifyAppointmentsChanged();
}

export function cancelAppointment(id: string, cancelReason: string): void {
  updateAppointment(id, {
    status: "cancelled",
    cancelReason,
  });
}

export function completeAppointmentWithReview(
  id: string,
  rating: number,
  comment: string,
): void {
  updateAppointment(id, {
    status: "completed",
    rating,
    comment,
    completedAt: new Date().toISOString(),
  });
}
