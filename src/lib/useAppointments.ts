"use client";

import { useSyncExternalStore } from "react";
import {
  APPOINTMENTS_CHANGED_EVENT,
  loadAppointments,
  type StoredAppointment,
} from "@/lib/appointmentsStorage";

/** Stable empty snapshot — must reuse the same reference when there are no appointments. */
const EMPTY: StoredAppointment[] = [];

function readSnapshotData(): StoredAppointment[] {
  const data = loadAppointments();
  return data.length === 0 ? EMPTY : data;
}

let cachedSnapshot: StoredAppointment[] = EMPTY;
let cachedKey = "";

function getSnapshot(): StoredAppointment[] {
  const raw = readSnapshotData();
  const key = raw === EMPTY ? "[]" : JSON.stringify(raw);
  if (key === cachedKey) {
    return cachedSnapshot;
  }
  cachedKey = key;
  cachedSnapshot = raw;
  return cachedSnapshot;
}

function getServerSnapshot(): StoredAppointment[] {
  return EMPTY;
}

function subscribe(onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener(APPOINTMENTS_CHANGED_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(APPOINTMENTS_CHANGED_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function useAppointments(): StoredAppointment[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
