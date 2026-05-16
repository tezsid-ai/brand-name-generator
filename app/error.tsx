"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--bg-primary, #0a0a0a)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "40px 16px 64px",
        textAlign: "center",
      }}
    >
      <div style={{ marginTop: "36px", maxWidth: "360px" }}>
        <AlertTriangle
          size={18}
          color="var(--text-muted)"
          style={{ marginBottom: "10px" }}
        />
        <p
          className="gradient-text"
          style={{
            fontSize: "10px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontWeight: 700,
            marginBottom: "10px",
          }}
        >
          SOMETHING WENT WRONG
        </p>
        <h1
          style={{
            fontSize: "28px",
            fontWeight: 700,
            color: "#fff",
            marginBottom: "10px",
          }}
        >
          The cosmos glitched.
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--text-muted)",
            margin: "0 auto",
          }}
        >
          An unexpected error occurred while generating your brand names. Your
          numerological data is safe.
        </p>

        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            marginTop: "22px",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={reset}
            style={{
              padding: "10px 18px",
              borderRadius: "14px",
              border: "none",
              background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
              color: "#fff",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try Again
          </button>
          <button
            type="button"
            onClick={() => router.push("/")}
            style={{
              padding: "10px 18px",
              borderRadius: "14px",
              border: "1px solid var(--border)",
              background: "rgba(255,255,255,0.02)",
              color: "#fff",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Go Home
          </button>
        </div>
      </div>
    </main>
  );
}
