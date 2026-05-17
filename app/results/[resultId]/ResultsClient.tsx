"use client";

import { useEffect, useRef, useState } from "react";
import ResultsGrid from "@/components/ResultsGrid";
import type { BrandCard, CachedResultSnapshot, GroupNumerology } from "@/types";

interface ResultsClientProps {
  resultId: string;
}

async function checkDomains(brandName: string) {
  const res = await fetch("/api/check-domain", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ brandName }),
  });
  if (!res.ok) return [];
  try {
    const data = await res.json();
    return Array.isArray(data?.domains) ? data.domains : [];
  } catch {
    return [];
  }
}

function LoadingView() {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-(--border) border-t-(--primary)" />
      <p className="text-[16px] text-(--text-muted)">
        Loading your generated brand names...
      </p>
    </div>
  );
}

function ErrorView({ message }: { message: string }) {
  return (
    <div className="rounded-[20px] border border-(--border) bg-[rgba(255,255,255,0.03)] px-6 py-[72px] text-center">
      <p className="mb-1.5 text-[16px] text-(--error)">{message}</p>
      <p className="text-[13px] text-(--text-muted)">
        Please generate again from the form.
      </p>
    </div>
  );
}

export default function ResultsClient({ resultId }: ResultsClientProps) {
  const [cards, setCards] = useState<BrandCard[]>([]);
  const [groupNumerology, setGroupNumerology] =
    useState<GroupNumerology | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const startedChecks = useRef(false);

  useEffect(() => {
    let cancelled = false;
    startedChecks.current = false;
    (async () => {
      setIsLoading(true);
      setLoadError("");
      try {
        const response = await fetch(`/api/results/${resultId}`);
        const data = (await response.json()) as CachedResultSnapshot & {
          error?: string;
        };
        if (!response.ok)
          return setLoadError(data?.error ?? "Result not found or expired.");
        if (cancelled) return;
        const nextCards = Array.isArray(data?.cards) ? data.cards : [];
        setCards(nextCards);
        setGroupNumerology(data?.groupNumerology ?? null);
      } catch {
        setLoadError("Could not load generated results.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [resultId]);

  useEffect(() => {
    if (!cards.length || startedChecks.current) return;
    startedChecks.current = true;
    cards.forEach((card) => {
      checkDomains(card.brandName)
        .then(async (domains) => {
          const { generateAlternates } =
            await import("@/lib/alternateSuggestions");
          setCards((current) =>
            current.map((item) =>
              item.id === card.id
                ? {
                    ...item,
                    checks: {
                      domains,
                      alternates: generateAlternates(item.brandName),
                      checksComplete: true,
                    },
                  }
                : item,
            ),
          );
        })
        .catch(() => {
          setCards((current) =>
            current.map((item) =>
              item.id === card.id
                ? {
                    ...item,
                    checks: {
                      domains: [],
                      alternates: [],
                      checksComplete: true,
                    },
                  }
                : item,
            ),
          );
        });
    });
  }, [cards]);

  if (isLoading) return <LoadingView />;
  if (loadError) return <ErrorView message={loadError} />;
  return (
      <ResultsGrid
        cards={cards}
        groupNumerology={groupNumerology}
        resultId={resultId}
      />
  );
}
