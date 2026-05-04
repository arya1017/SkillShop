"use client";

import Image from "next/image";
import { SERVICE_CATEGORIES } from "@/lib/mockData";

type Props = {
  /** Fired when user taps a skill cell; use to open workers for that skill. */
  onSkillClick: (skillId: string) => void;
};

/**
 * Renders the exported Figma Group_342 artwork and an invisible 3×4 hit grid
 * so taps map to the same labels as the design.
 */
export function ServiceSkillSection({ onSkillClick }: Props) {
  return (
    <section style={{ padding: "0 14px 24px" }}>
      <h2
        style={{
          fontSize: 15,
          fontWeight: 600,
          margin: "14px 0 10px",
          color: "var(--color-text)",
        }}
      >
        Type of sevices *
      </h2>
      <div
        style={{
          position: "relative",
          width: "100%",
          borderRadius: "var(--radius-md)",
          overflow: "hidden",
        }}
      >
        <Image
          src="/assets/group-342-services.png"
          alt="Service categories: plumber through more"
          width={800}
          height={900}
          sizes="100vw"
          priority
          style={{ width: "100%", height: "auto", display: "block" }}
        />
        <div
          role="group"
          aria-label="Service types"
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "repeat(4, 1fr)",
          }}
        >
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSkillClick(cat.id)}
              title={cat.label}
              aria-label={`View workers for ${cat.label}`}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
