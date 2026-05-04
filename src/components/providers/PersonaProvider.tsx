"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Persona } from "@/lib/persona";

const STORAGE_KEY = "skillshop_persona";

type PersonaContextValue = {
  persona: Persona | null;
  setPersona: (p: Persona) => void;
  clearPersona: () => void;
};

const PersonaContext = createContext<PersonaContextValue | undefined>(undefined);

export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [persona, setPersonaState] = useState<Persona | null>(null);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "customer" || raw === "worker") {
      setPersonaState(raw);
    }
  }, []);

  const setPersona = useCallback((p: Persona) => {
    setPersonaState(p);
    window.localStorage.setItem(STORAGE_KEY, p);
  }, []);

  const clearPersona = useCallback(() => {
    setPersonaState(null);
    window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({ persona, setPersona, clearPersona }),
    [persona, setPersona, clearPersona],
  );

  return (
    <PersonaContext.Provider value={value}>{children}</PersonaContext.Provider>
  );
}

export function usePersona() {
  const ctx = useContext(PersonaContext);
  if (!ctx) {
    throw new Error("usePersona must be used within PersonaProvider");
  }
  return ctx;
}
