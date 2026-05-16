"use client";

import { useState } from "react";
import type { BrandCard as BrandCardType } from "@/types";
import BrandCardFront from "@/components/cards/BrandCardFront";
import BrandCardBack from "@/components/cards/BrandCardBack";

interface BrandCardProps {
  card: BrandCardType;
  index: number;
  resultId: string;
}

export default function BrandCard({ card, index, resultId }: BrandCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="card-scene" onClick={() => setFlipped((f) => !f)}>
      <div className={`card-inner relative h-full w-full${flipped ? " flipped" : ""}`}>
        <div className="card-face absolute inset-0">
          <BrandCardFront card={card} index={index} />
        </div>
        <div className="card-face card-back absolute inset-0">
          <BrandCardBack card={card} resultId={resultId} />
        </div>
      </div>
    </div>
  );
}
