"use client";

import BrandCard from "@/components/BrandCard";
import NumerologySummaryBar from "@/components/NumerologySummaryBar";
import type { BrandCard as BrandCardType, GroupNumerology } from "@/types";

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