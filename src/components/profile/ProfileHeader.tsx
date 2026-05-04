import Image from "next/image";
import { ArrowLeft, Pencil } from "lucide-react";
import Link from "next/link";

type Props = {
  name: string;
  imageUrl: string;
  backHref?: string;
  editHref?: string;
};

export function ProfileHeader({
  name,
  imageUrl,
  backHref = "/home",
  editHref = "#",
}: Props) {
  return (
    <div
      style={{
        background: "var(--color-primary)",
        color: "#fff",
        padding: "12px 14px 22px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link
          href={backHref}
          aria-label="Back"
          style={{ color: "#fff", display: "flex" }}
        >
          <ArrowLeft size={24} />
        </Link>
        <Link href={editHref} aria-label="Edit profile" style={{ color: "#fff" }}>
          <Pencil size={22} />
        </Link>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 8,
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            overflow: "hidden",
            position: "relative",
            background: "#ddd",
          }}
        >
          <Image src={imageUrl} alt="" fill sizes="96px" style={{ objectFit: "cover" }} />
        </div>
        <div style={{ marginTop: 12, fontWeight: 700, fontSize: 18 }}>{name}</div>
      </div>
    </div>
  );
}
