"use client";

import { Search } from "lucide-react";
import type { ChangeEvent } from "react";

type Props = {
  cities: readonly string[];
  location: string;
  onLocationChange: (city: string) => void;
  search: string;
  onSearchChange: (v: string) => void;
};

export function LocationSearchBar({
  cities,
  location,
  onLocationChange,
  search,
  onSearchChange,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        padding: "0 14px 12px",
        alignItems: "center",
      }}
    >
      <select
        value={location}
        onChange={(e: ChangeEvent<HTMLSelectElement>) =>
          onLocationChange(e.target.value)
        }
        aria-label="City"
        className="location-city-select"
        style={{
          flex: "0 1 auto",
          maxWidth: "46%",
          background: "var(--color-primary-deep)",
          color: "#fff",
          border: "none",
          borderRadius: 10,
          padding: "10px 28px 10px 12px",
          fontWeight: 600,
          fontSize: 14,
          cursor: "pointer",
          fontFamily: "var(--font-sans)",
        }}
      >
        {cities.map((c) => (
          <option key={c} value={c} style={{ color: "#111" }}>
            {c}
          </option>
        ))}
      </select>
      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "var(--color-primary-deep)",
          borderRadius: 10,
          padding: "0 12px",
        }}
      >
        <Search size={18} color="#fff" />
        <input
          value={search}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSearchChange(e.target.value)
          }
          placeholder="Search"
          aria-label="Search workers"
          style={{
            flex: 1,
            minWidth: 0,
            background: "transparent",
            border: "none",
            color: "#fff",
            padding: "12px 0",
            outline: "none",
            fontSize: 15,
          }}
        />
      </div>
    </div>
  );
}
