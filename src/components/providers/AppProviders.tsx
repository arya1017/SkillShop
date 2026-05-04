"use client";

import { PersonaProvider } from "./PersonaProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <PersonaProvider>{children}</PersonaProvider>;
}
