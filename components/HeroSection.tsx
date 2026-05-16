"use client";

export default function HeroSection() {
  return (
    <section
      style={{
        textAlign: "center",
        paddingBottom: "40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
      }}
    >
      {/* Pill label */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          border: "1px solid rgba(124,58,237,0.4)",
          borderRadius: "100px",
          padding: "4px 14px",
          fontSize: "10px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "var(--text-muted)",
          marginBottom: "4px",
        }}
      >
        <span className="gradient-text">✦ POWERED BY NUMEROLOGY</span>
      </div>

      {/* H1 */}
      <h1
        style={{
          fontSize: "48px",
          fontWeight: 800,
          color: "var(--text-primary)",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        Your Brand Name
      </h1>

      {/* Italic subheading */}
      {/* <p
        className="gradient-text"
        style={{
          fontSize: "20px",
          fontStyle: "italic",
          fontWeight: 400,
        }}
      >
        Written in the Stars
      </p> */}

      {/* Description */}
      <p
        style={{
          fontSize: "13px",
          color: "var(--text-muted)",
          maxWidth: "480px",
          lineHeight: 1.7,
          marginTop: "4px",
        }}
      >
        Complete 3 simple steps about your business and get 12 brand name ideas — each numerologically crafted and built for success from day one.
      </p>
    </section>
  );
}
