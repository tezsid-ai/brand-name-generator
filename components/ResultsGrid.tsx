"use client";

import BrandCard from "@/components/BrandCard";
import NumerologySummaryBar from "@/components/NumerologySummaryBar";
import type { BrandCard as BrandCardType, GroupNumerology } from "@/types";
import { useRouter } from "next/navigation";

interface ResultsGridProps {
  cards: BrandCardType[];
  groupNumerology: GroupNumerology | null;
  resultId: string;
}

export default function ResultsGrid({
  cards,
  groupNumerology,
  resultId,
}: ResultsGridProps) {
  const router = useRouter();
  if (cards.length === 0) return null;

  return (
    <section className="results-section mt-12">
      <div className="mb-8 text-center">
        <p className="gradient-text mb-2 text-[10px] font-semibold uppercase tracking-[0.2em]">
          ✦ YOUR BRAND NAMES
        </p>
        <h2 className="text-[22px] my-[20px] font-bold text-(--text-primary)">
          Crafted for Your Energy
        </h2>
      </div>

       {groupNumerology ? (
        <NumerologySummaryBar groupNumerology={groupNumerology} />
      ) : null}

 {/* <div style={{display:"flex", }}> */}
  <div style={{ marginBottom: "24px" }}>
        <button
          type="button"
          onClick={() => router.push("/")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 20px",
            fontSize: "13px",
            fontWeight: 500,
            color: "var(--text-primary, #fff)",
            background: "rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.35)",
            borderRadius: "12px",
            cursor: "pointer",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            transition: "all 0.25s ease",
            letterSpacing: "0.01em",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(124,58,237,0.12)";
            e.currentTarget.style.borderColor = "rgba(124,58,237,0.35)";
            e.currentTarget.style.color = "var(--text-primary, #fff)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(124,58,237,0.12)";
            e.currentTarget.style.borderColor = "rgba(124,58,237,0.35)";
            e.currentTarget.style.color = "var(--text-primary, #fff)";
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          Back
        </button>
      </div>

     
 {/* </div> */}

      <div style={{
    display: "grid",
    gridTemplateColumns: window.innerWidth >= 768
      ? "repeat(3, 1fr)"
      : "repeat(2, 1fr)",
    gap: window.innerWidth >= 768 ? "14px" : "10px",
    width: "100%",
  }} className="grid w-full grid-cols-2 gap-[10px] px-2 md:grid-cols-3 md:gap-[14px] md:px-0">
        {cards
          .filter((card) => card && card.brandName)
          .map((card, index) => (
          <BrandCard
            key={card.id ?? `card-fallback-${index}`}
            card={card}
            index={index}
            resultId={resultId}
          />
        ))}
      </div>
    </section>
  );
}