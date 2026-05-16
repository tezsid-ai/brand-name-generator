"use client";

import type { BrandCard } from "@/types";
import { getBrandColorName } from "@/lib/generate/brandColor";

interface BrandCardFrontProps {
  card: BrandCard;
  index: number;
}

function scoreColor(score: number): string {
  if (score >= 80) return "#22c55e";
  if (score >= 60) return "#eab308";
  return "#7C3AED";
}

export default function BrandCardFront({ card, index }: BrandCardFrontProps) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (card.matchPercent / 100) * circumference;
  const ringColor = scoreColor(card.matchPercent);
  const isSaturn = card.brandColor === "#1B2A4A";
  const brandColorName = getBrandColorName(card.numerologyNumber);

  return (
    <div
      style={{
        border: `1px solid ${card.brandColor}${isSaturn ? "FF" : "4D"}`,
        boxShadow: `0 8px 40px rgba(124,58,237,0.12), inset 0 1px 0 rgba(255,255,255,0.8)${isSaturn ? ", 0 0 0 1px rgba(124,58,237,0.15)" : ""}`,
        padding: "16px",
        borderRadius: "20px"
      }}
      className="card-front-bg relative flex h-full w-full cursor-pointer flex-col justify-between rounded-lg "
    >
      <div
        className="absolute left-0 right-0 top-0 h-1 rounded-t-[20px]"
        style={{
          background: card.brandColor,
          boxShadow: `0 0 12px ${card.brandColor}${isSaturn ? "FF" : "80"}${isSaturn ? ", 0 0 0 1px rgba(124,58,237,0.15)" : ""}`,
          ...(isSaturn && { border: "1px solid rgba(124,58,237,0.15)" }),
        }}
      />
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-(--text-muted)">
          #{index + 1}
        </span>
        <span style={{
      display: window.innerWidth >= 768 ? "inline" : "none",
      fontSize: "12px",
      color: "var(--text-muted)",
      opacity: 0.6,
    }}>
          Hover →
        </span>
        <span style={{
      display: window.innerWidth < 768 ? "inline" : "none",
      fontSize: "10px",
      color: "var(--text-muted)",
      opacity: 0.6,
    }}>
          Tap ↻
        </span>
      </div>

      <div className="flex-1 pt-3">
        <h3 className="mb-1 flex items-center gap-1.5 overflow-hidden text-ellipsis whitespace-nowrap text-[clamp(14px,3.5vw,20px)] font-extrabold leading-[1.6] tracking-[-0.02em]">
          {card.brandName} &nbsp;
          [<span
            className="inline-block h-[10px] w-[10px] shrink-0 rounded-full"
            style={{
              background: card.brandColor,
              boxShadow: `0 0 6px ${card.brandColor}80`,
            }}
          />]
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[11px] leading-[1.5] text-(--text-muted)">
          {card.tagline}
        </p>
      </div>

      <div className="flex flex-col items-center gap-1.5 pt-3">
        <div className="relative h-20 w-20">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="rgba(124,58,237,0.1)"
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
              style={{
                transition: "stroke-dashoffset 1s ease",
                filter: `drop-shadow(0 0 6px ${ringColor})`,
              }}
            />
          </svg>
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-[15px] font-bold"
            style={{ color: ringColor }}
          >
            {card.matchPercent}%
          </div>
        </div>
        <span className="text-[9px] uppercase tracking-[0.15em] text-(--text-muted)">
          Match Score
        </span>
      </div>
    </div>
  );
}
