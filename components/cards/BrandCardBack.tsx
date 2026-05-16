"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import type { BrandCard } from "@/types";
import { getBrandColorName } from "@/lib/generate/brandColor";
import ShareModal from "@/components/cards/ShareModal";

function formatPrice(price?: string) {
  if (!price) return "";
  const match = price.match(/₹(\d+)\/yr/);
  if (match) {
    const num = parseInt(match[1], 10);
    return `₹${num.toLocaleString("en-IN")}/yr`;
  }
  return price;
}

interface BrandCardBackProps {
  card: BrandCard;
  resultId: string;
}
export default function BrandCardBack({ card, resultId }: BrandCardBackProps) {
  const checks = card.checks;
  const brandColorName = getBrandColorName(card.numerologyNumber);
  const [showShareModal, setShowShareModal] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/share/${resultId}/${card.id}`
      : "";

  return (
    <>
      <div
        className="card-back-bg relative flex text-black h-full w-full flex-col overflow-y-auto rounded-[20px] border border-[rgba(124,58,237,0.2)] bg-[rgba(248,247,255,0.97)] shadow-[0_8px_40px_rgba(124,58,237,0.12)]"
        style={{ scrollbarWidth: "none", padding: "18px 16px" }}
      >
        {/* Header */}
        <p className="gradient-text mb-3 text-center text-[12px] font-semibold uppercase tracking-[0.2em]">
          ✦ Brand Intelligence
        </p>

        {/* Numerology Number + Meaning */}
        <div className="mb-3 text-center">
          <div className="gradient-text text-[36px] font-bold leading-none">
            {card.numerologyNumber}
          </div>
          <p className="mt-1 text-[11px] font-semibold text-(--text-primary)">
            {card.numerologyMeaning}
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-(--text-muted)">
            Brand Color:{" "}
            <span style={{ color: card.brandColor || "#7C3AED" }}>
              {brandColorName}
            </span>
          </p>
        </div>

        {/* Loading or Content */}
        {!checks || !checks.checksComplete ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-(--border) border-t-(--primary)" />
            <p className="text-[10px] text-(--text-muted)">
              Running domain checks...
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col gap-[8px]">
            {/* ── Domains Section ── */}
{(() => {
  const available = checks.domains.filter((d) => d.available);
  const unavailable = checks.domains.filter((d) => !d.available);

  return (
    <div>
      <p
        style={{
          margin: "6px 0",
          fontSize: "12px",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          color: "var(--text-muted)",
        }}
      >
        Domains{" "}
        <span
          style={{
            letterSpacing: "normal",
            color:
              available.length > 0
                ? "#22c55e"
                : "rgba(239,68,68,0.8)",
            textTransform: "none",
          }}
        >
          · {available.length} available
        </span>
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        {available.map((domain) => (
          <div
            key={domain.tld}
            style={{
              display: "flex",
              width: "100%",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 12px",
              borderRadius: "12px",
              border: "1px solid rgba(34, 197, 94, 0.25)",
              background: "rgba(34, 197, 94, 0.08)",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px",
                fontWeight: 700,
                color: "#000",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#22c55e",
                  flexShrink: 0,
                }}
              />
              {domain.tld}
            </span>

            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                color: "#22c55e",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              {formatPrice(domain.price)}
            </span>
          </div>
        ))}

        {unavailable.length > 0 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              paddingLeft: "4px",
              marginTop: "2px",
            }}
          >
            {unavailable.map((domain) => (
              <span
                key={domain.tld}
                style={{
                  fontSize: "12px",
                  color: "rgba(239, 68, 68, 0.4)",
                  textDecoration: "line-through",
                }}
              >
                {domain.tld}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
})()}

{/* ── Power Alternates Section ── */}
{checks.alternates.length > 0 ? (
  <div>
    <p
      style={{
        margin: "6px 0",
        fontSize: "12px",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.15em",
        color: "var(--text-muted)",
      }}
    >
      ✦ Power Alternates
    </p>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
      }}
    >
      {checks.alternates.map((alt) => (
        <div
          key={alt.name}
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 12px",
            borderRadius: "12px",
            border: "1px solid rgba(124, 58, 237, 0.25)",
            background: "rgba(124, 58, 237, 0.08)",
          }}
        >
          <span
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "#000",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            {alt.name}
          </span>

          <span
            style={{
              fontSize: "12px",
              color: "var(--text-muted)",
              textAlign: "right",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            {alt.numerologyNumber} ·{" "}
            {alt.meaning.split(" & ")[0]}
          </span>
        </div>
      ))}
    </div>
  </div>
) : null}
          </div>
        )}

        {/* ── Share Button ── */}
        <div style={{ marginTop: "auto", paddingTop: "12px" }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowShareModal(true);
            }}
            style={{
              display: "flex",
              width: "100%",
              height: "38px",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "0 14px",
              borderRadius: "12px",
              border: "1px solid rgba(124, 58, 237, 0.3)",
              background: "rgba(124, 58, 237, 0.1)",
              color: "#000",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s ease",
              fontFamily: "'Poppins', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(124, 58, 237, 0.2)";
              e.currentTarget.style.borderColor = "rgba(124, 58, 237, 0.5)";
              e.currentTarget.style.color = "#000";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(124, 58, 237, 0.1)";
              e.currentTarget.style.borderColor = "rgba(124, 58, 237, 0.3)";
              e.currentTarget.style.color = "#000";
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="18" cy="5" r="3"></circle>
              <circle cx="6" cy="12" r="3"></circle>
              <circle cx="18" cy="19" r="3"></circle>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
            Share this name
          </button>
          <p
            style={{
              textAlign: "center",
              fontSize: "12px",
              color: "rgba(0, 0, 0, 0.9)",
              opacity: 0.3,
              marginTop: "6px",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            {card.brandName}
          </p>
        </div>
      </div>

      {/* Portal: render modal at page-level body, NOT inside the card */}
      {showShareModal &&
        typeof document !== "undefined" &&
        createPortal(
          <ShareModal
            shareUrl={shareUrl}
            brandName={card.brandName}
            brandColor={card.brandColor}
            onClose={() => setShowShareModal(false)}
          />,
          document.body,
        )}
    </>
  );
}
