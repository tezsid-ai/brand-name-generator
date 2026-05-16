"use client";

import BrandForm from "@/components/BrandForm";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      <main
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "96px 24px 64px 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <HeroSection />
        <div
          style={{
            background: "rgba(255,255,255,0.75)",
            border: "1px solid var(--border)",
            borderRadius: "24px",
            padding: "32px",
            boxShadow:
              "0 24px 60px rgba(0,0,0,0.06), 0 0 0 1px rgba(124,58,237,0.06)",
          }}
        >
          <BrandForm />
        </div>
      </main>

      <footer
        style={{
          textAlign: "center",
          padding: "32px",
          fontSize: "12px",
          color: "var(--text-muted)",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div style={{ marginBottom: "16px", display: "flex", justifyContent: "center", gap: "24px" }}>
          <Link href="/privacy-policy" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Privacy Policy</Link>
          <Link href="/disclaimer" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Disclaimer</Link>
        </div>
        <p>TMGuru · Built by Tezsid Designs Pvt Ltd.</p>
      </footer>
    </>
  );
}
