"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { StatusBarDecor } from "@/components/layout/StatusBarDecor";
import { AppHeader } from "@/components/layout/AppHeader";
import { LocationSearchBar } from "@/components/home/LocationSearchBar";
import { NotificationBanner } from "@/components/home/NotificationBanner";
import { ServiceSkillSection } from "@/components/home/ServiceSkillSection";
import { BottomNavFab } from "@/components/layout/BottomNavFab";
import { HomeMenuDrawer } from "@/components/home/HomeMenuDrawer";
import { SEARCH_SUGGESTIONS } from "@/lib/mockData";
import { DEFAULT_TIER1_CITY, TIER1_CITIES } from "@/lib/tier1Cities";
import { useAppointments } from "@/lib/useAppointments";

export default function HomePage() {
  const router = useRouter();
  const appointments = useAppointments();
  const hasAppointments = appointments.some(
    (a) => a.status === "booked" || a.status === "completed",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [city, setCity] = useState<string>(DEFAULT_TIER1_CITY);
  const [search, setSearch] = useState("");
  const suggestions = useMemo(() => {
    if (!search.trim()) return [];
    return SEARCH_SUGGESTIONS.filter((s) =>
      s.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  return (
    <MobileShell variant="sheet">
      <StatusBarDecor />
      <AppHeader
        title="Home"
        left={
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            style={{ color: "#fff", background: "none", border: "none", padding: 0 }}
          >
            <Menu size={24} />
          </button>
        }
        bottom={
          <LocationSearchBar
            cities={TIER1_CITIES}
            location={city}
            onLocationChange={setCity}
            search={search}
            onSearchChange={setSearch}
          />
        }
      />
      {suggestions.length > 0 ? (
        <div
          style={{
            position: "relative",
            zIndex: 5,
            margin: "0 14px",
            background: "#fff",
            borderRadius: 8,
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            overflow: "hidden",
          }}
        >
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSearch(s);
                router.push(`/home/search?q=${encodeURIComponent(s)}`);
              }}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "12px 14px",
                border: "none",
                background: s.toLowerCase() === "plumber" ? "#e8f2fb" : "#fff",
                fontSize: 15,
              }}
            >
              {s}
            </button>
          ))}
        </div>
      ) : null}
      {hasAppointments ? (
        <NotificationBanner
          message="Your appointment have been confirmed"
          onActionClick={() => router.push("/home/appointments")}
        />
      ) : null}
      <HomeMenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <ServiceSkillSection
        onSkillClick={(skillId) =>
          router.push(
            `/home/workers?skill=${encodeURIComponent(skillId)}&city=${encodeURIComponent(city)}`,
          )
        }
      />
      <div style={{ padding: "0 14px 100px", fontSize: 13, color: "var(--color-muted)" }}>
        <p style={{ margin: 0 }}>
          Tap a skill to see workers, ratings, and hourly rates. Or browse{" "}
          <Link href={`/home/search?q=${encodeURIComponent("Plumbers")}`}>
            search results
          </Link>
          .
        </p>
      </div>
      <BottomNavFab href="/home" />
    </MobileShell>
  );
}
