import Link from "next/link";

export default function SplashPage() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        background: "var(--color-splash)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <h1
        style={{
          color: "#fff",
          fontWeight: 700,
          fontSize: 28,
          margin: 0,
          textAlign: "center",
        }}
      >
        The Skill shop
      </h1>
      <Link
        href="/role"
        style={{
          marginTop: 48,
          color: "#fff",
          fontWeight: 600,
          textDecoration: "underline",
          fontSize: 15,
        }}
      >
        Continue
      </Link>
    </main>
  );
}
