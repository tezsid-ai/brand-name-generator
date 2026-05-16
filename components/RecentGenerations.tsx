"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { loadHistoryEntries, saveHistoryEntries } from "@/lib/history";
import type { CachedResultSnapshot, ResultsHistoryResponse } from "@/types";

export default function RecentGenerations() {
  const [results, setResults] = useState<CachedResultSnapshot[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const historyEntries = useMemo(() => loadHistoryEntries(), []);

  useEffect(() => {
    let cancelled = false;
    if (historyEntries.length === 0) {
      setIsLoading(false);
      return;
    }

    const ids = historyEntries.map((entry) => entry.id);

    (async () => {
      try {
        const response = await fetch("/api/results", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ids }),
        });
        if (!response.ok) {
          setIsLoading(false);
          return;
        }
        const data = (await response.json()) as ResultsHistoryResponse;
        const byId = new Map(data.results.map((item) => [item.resultId, item]));
        const ordered = ids
          .map((id) => byId.get(id))
          .filter(Boolean) as CachedResultSnapshot[];
        if (cancelled) return;

        const trimmedEntries = historyEntries.filter((entry) =>
          byId.has(entry.id),
        );
        if (trimmedEntries.length !== historyEntries.length) {
          saveHistoryEntries(trimmedEntries);
        }

        setResults(ordered);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [historyEntries]);

  if (isLoading || results.length === 0) return null;

  return (
    <section className="mt-10 rounded-3xl border border-(--border) bg-[rgba(255,255,255,0.75)] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.06),0_0_0_1px_rgba(124,58,237,0.06)]">
      <div className="mb-6 text-center">
        <p className="gradient-text text-[10px] font-semibold uppercase tracking-[0.2em]">
          ✦ Your Recent Brand Names
        </p>
        <p className="mt-2 text-[13px] text-(--text-muted)">
          Reopen any previous generation or share a card again.
        </p>
      </div>

      <div className="grid gap-4">
        {results.map((snapshot) => (
          <div
            key={snapshot.resultId}
            className="rounded-2xl border border-(--border) bg-[rgba(255,255,255,0.75)] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-(--text-muted)">
                  Generation
                </p>
                <p className="text-[16px] font-semibold text-(--text-primary)">
                  {snapshot.cards?.[0]?.brandName ?? "Brand set"}
                </p>
              </div>
              <Link
                href={`/results/${snapshot.resultId}`}
                className="rounded-full border border-(--border) bg-[rgba(124,58,237,0.04)] px-4 py-2 text-[12px] font-semibold text-(--text-primary) transition hover:bg-[rgba(124,58,237,0.08)]"
              >
                View all 12 →
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {snapshot.cards.slice(0, 6).map((card) => (
                <span
                  key={card.id}
                  className="rounded-full border border-(--border) bg-[rgba(255,255,255,0.04)] px-3 py-1 text-[11px] text-(--text-muted)"
                >
                  {card.brandName}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
