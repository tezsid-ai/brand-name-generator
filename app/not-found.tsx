import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--bg-primary, #0a0a0a)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 16px 64px",
        textAlign: "center",
      }}
    >
      <div style={{ marginTop: "36px", maxWidth: "360px" }}>
        <div className="flex items-center justify-center gap-[2px]">
          <Compass
            size={28}
            color="var(--text-muted)"
            style={{ marginBottom: "10px", marginRight: "4px" }}
          />
          <p
            className="gradient-text"
            style={{
              fontSize: "15px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: "10px",
            }}
          >
            404 — LOST IN SPACE
          </p>
        </div>
        <h1
          style={{
            fontSize: "28px",
            fontWeight: 700,
            color: "#fff",
            marginBottom: "10px",
          }}
        >
          This page doesn't exist.
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--text-muted)",
            margin: "0 auto",
          }}
        >
          The universe has no record of this page. Head back and try again.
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
          <a
            href="/"
            style={{
              padding: "10px 18px",
              borderRadius: "14px",
              border: "none",
              background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
              color: "#fff",
              fontSize: "13px",
              fontWeight: 600,
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            Go Home
          </a>
        </div>
      </div>
    </main>
  );
}
