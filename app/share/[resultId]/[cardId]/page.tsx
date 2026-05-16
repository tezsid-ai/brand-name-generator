import Link from "next/link";
import type { BrandCard } from "@/types";
import { getResultSnapshot } from "@/lib/resultStore";
import { getBrandColorName } from "@/lib/generate/brandColor";

export const dynamic = "force-dynamic";

interface SharePageProps {
  params: Promise<{ resultId: string; cardId: string }>;
}

function scoreColor(score: number): string {
  if (score >= 80) return "#22c55e";
  if (score >= 60) return "#eab308";
  return "#7C3AED";
}

function formatPrice(price?: string) {
  if (!price) return "";
  const match = price.match(/₹(\d+)\/yr/);
  if (match) {
    const num = parseInt(match[1], 10);
    return `₹${num.toLocaleString("en-IN")}/yr`;
  }
  return price;
}

export default async function SharePage({ params }: SharePageProps) {
  const { resultId, cardId } = await params;

  const snapshot = await getResultSnapshot(resultId);
  const card: BrandCard | null =
    snapshot?.cards?.find((c) => c.id === cardId) ?? null;

  if (!card) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#f5f4ff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "400px",
            background: "#ffffff",
            border: "1px solid rgba(0,0,0,0.07)",
            borderRadius: "24px",
            padding: "40px 32px",
            textAlign: "center",
            boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
          }}
        >
          <p
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#0a0a0a",
              margin: 0,
            }}
          >
            No longer available
          </p>
          <p
            style={{
              fontSize: "13px",
              color: "#6b7280",
              marginTop: "8px",
              lineHeight: 1.6,
            }}
          >
            This brand name has expired. Results are available for 3 hours after
            generation.
          </p>
          <Link href="/">
            <button
              style={{
                marginTop: "24px",
                width: "100%",
                height: "48px",
                background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
                border: "none",
                borderRadius: "12px",
                fontSize: "14px",
                fontWeight: 700,
                color: "#ffffff",
                cursor: "pointer",
              }}
            >
              Generate New Names →
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (card.matchPercent / 100) * circumference;
  const ringColor = scoreColor(card.matchPercent);
  const brandColorName = getBrandColorName(card.numerologyNumber);

  const allDomains = card.checks?.domains ?? [];
  const powerAlternates = card.checks?.alternates ?? [];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f4ff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          background: "#ffffff",
          border: "1px solid rgba(0,0,0,0.07)",
          borderRadius: "24px",
          boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "5px",
            width: "100%",
            background: card.brandColor,
            boxShadow: `0 2px 10px ${card.brandColor}55`,
          }}
        />

        <div
          style={{
            padding: "16px 28px 14px 28px",
            borderBottom: "1px solid rgba(0,0,0,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            href="/"
            className="no-underline"
            style={{
              fontSize: "12px",
              fontWeight: 900,
              letterSpacing: "0.15em",
              color: "#0a0a0a",
              textTransform: "uppercase",
            }}
          >
            TMGURU
          </Link>
          <span
            style={{
              fontSize: "10px",
              color: "#9ca3af",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Brand Name Generator
          </span>
        </div>

        <div
          style={{
            padding: "24px 28px 20px 28px",
            borderBottom: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <h1
              style={{
                fontSize: "28px",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                color: "#0a0a0a",
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              {card.brandName}
            </h1>
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: card.brandColor,
                boxShadow: `0 0 8px ${card.brandColor}`,
                flexShrink: 0,
              }}
            />
          </div>
          <div
            style={{
              marginTop: "6px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: card.brandColor,
            }}
          >
            ✦ {brandColorName} Energy
          </div>
          {card.tagline && (
            <p
              style={{
                marginTop: "10px",
                fontSize: "13px",
                color: "#6b7280",
                lineHeight: 1.6,
              }}
            >
              {card.tagline}
            </p>
          )}
        </div>

        <div
          style={{
            padding: "20px 28px",
            borderBottom: "1px solid rgba(0,0,0,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#9ca3af",
              }}
            >
              Numerology
            </span>
            <div
              style={{
                fontSize: "44px",
                fontWeight: 900,
                lineHeight: 1,
                backgroundImage: "linear-gradient(135deg, #7C3AED, #EC4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {card.numerologyNumber}
            </div>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#374151",
                lineHeight: 1.4,
              }}
            >
              {card.numerologyMeaning}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <div
              style={{ position: "relative", width: "80px", height: "80px" }}
            >
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  fill="none"
                  stroke="rgba(0,0,0,0.06)"
                  strokeWidth="6"
                />
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  transform="rotate(-90 40 40)"
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 800,
                    color: ringColor,
                  }}
                >
                  {card.matchPercent}%
                </span>
              </div>
            </div>
            <div
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#9ca3af",
              }}
            >
              Match Score
            </div>
          </div>
        </div>

        {allDomains.length > 0 && (
          <div
            style={{
              padding: "20px 28px",
              borderBottom: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#9ca3af",
                }}
              >
                Domains
              </span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color:
                    allDomains.filter((domain) => domain.available).length > 0
                      ? "#16a34a"
                      : "#9ca3af",
                }}
              >
                {allDomains.filter((domain) => domain.available).length}{" "}
                available
              </span>
            </div>
            <div>
              {allDomains.map((domain, index) => (
                <div
                  key={domain.tld}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "7px 0",
                    borderBottom:
                      index === allDomains.length - 1
                        ? "none"
                        : "1px solid rgba(0,0,0,0.04)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        width: "7px",
                        height: "7px",
                        borderRadius: "50%",
                        background: domain.available ? "#22c55e" : "#d1d5db",
                      }}
                    />
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: domain.available ? "#111827" : "#9ca3af",
                      }}
                    >
                      {domain.tld}
                    </span>
                  </div>
                  {domain.available ? (
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#16a34a",
                      }}
                    >
                      {formatPrice(domain.price)}
                    </span>
                  ) : (
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#d1d5db",
                        textDecoration: "line-through",
                      }}
                    >
                      Taken
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {card.whyItFits && (
          <div
            style={{
              padding: "20px 28px",
              borderBottom: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#9ca3af",
              }}
            >
              Why This Works
            </div>
            <p
              style={{
                marginTop: "10px",
                fontSize: "13px",
                color: "#374151",
                lineHeight: 1.7,
              }}
            >
              {card.whyItFits}
            </p>
          </div>
        )}

        {powerAlternates.length > 0 && (
          <div
            style={{
              padding: "20px 28px",
              borderBottom: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#9ca3af",
              }}
            >
              Alternates
            </div>
            <div
              style={{
                marginTop: "10px",
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
              }}
            >
              {powerAlternates.map((alt) => (
                <span
                  key={alt.name}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "999px",
                    border: "1px solid rgba(0,0,0,0.08)",
                    background: "#f4f4f5",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#374151",
                  }}
                >
                  {alt.name}
                </span>
              ))}
            </div>
          </div>
        )}

        <div style={{ padding: "20px 28px" }}>
          <Link href="/">
            <button
              style={{
                width: "100%",
                height: "50px",
                background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
                border: "none",
                borderRadius: "12px",
                fontSize: "14px",
                fontWeight: 700,
                color: "#ffffff",
                cursor: "pointer",
                boxShadow: "0 4px 16px rgba(124,58,237,0.25)",
              }}
            >
              Generate Your Own Brand Name →
            </button>
          </Link>
          <p
            style={{
              marginTop: "12px",
              fontSize: "11px",
              color: "#9ca3af",
              textAlign: "center",
            }}
          >
            Powered by Chaldean Numerology · TMGURU
          </p>
        </div>
      </div>
    </div>
  );
}
