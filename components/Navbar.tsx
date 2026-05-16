"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: "60px",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        background: "rgba(244,243,255,0.85)",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "0 24px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{ fontWeight: 700, fontSize: "18px" }}>
            <span className="gradient-text">TMGuru</span>
          </span>
        </Link>
        <span
          style={{
            fontSize: "11px",
            color: "var(--text-muted)",
            border: "1px solid var(--border)",
            borderRadius: "100px",
            padding: "4px 12px",
            letterSpacing: "0.05em",
          }}
        >
          ✦ AI + Numerology
        </span>
      </div>
    </nav>
  );
}
