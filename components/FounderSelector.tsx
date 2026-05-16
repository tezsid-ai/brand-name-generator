"use client";

import { UserPlus } from "lucide-react";
import FounderRow from "@/components/FounderRow";
import type { Founder, FounderMode } from "@/types";

interface FounderSelectorProps {
  founderMode: FounderMode;
  founders: Founder[];
  onModeChange: (mode: FounderMode) => void;
  onFoundersChange: (founders: Founder[]) => void;
}

const EMPTY_FOUNDER: Founder = { id: "temp-founder", name: "", birthdate: "" };
const createFounder = (): Founder => ({ id: Date.now().toString(), name: "", birthdate: "" });

export default function FounderSelector({
  founderMode,
  founders,
  onModeChange,
  onFoundersChange,
}: FounderSelectorProps) {
  const displayFounders = founderMode === "solo" ? [founders[0] ?? EMPTY_FOUNDER] : founders.length ? founders : [EMPTY_FOUNDER];
  const canRemove = founderMode === "multiple" && displayFounders.length > 1;
  const canAdd = founderMode === "multiple" && displayFounders.length < 4;

  const selectMode = (mode: FounderMode) => {
    if (mode === founderMode) return;
    onFoundersChange(mode === "solo" ? [founders[0] ?? EMPTY_FOUNDER] : founders.length ? founders : [EMPTY_FOUNDER]);
    onModeChange(mode);
  };

  const updateFounder = (id: string, field: keyof Founder, value: string) =>
    onFoundersChange(displayFounders.map((f) => (f.id === id ? { ...f, [field]: value } : f)));

  return (
    <div>
      <div style={{ marginBottom: "20px" }}>
        <p style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
          Founder Mode
        </p>
        <div style={{ display: "inline-flex", background: "rgba(124,58,237,0.04)", border: "1px solid var(--border)", borderRadius: "100px", padding: "4px", gap: "4px" }}>
          {(["solo", "multiple"] as FounderMode[]).map((mode) => {
            const active = founderMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => selectMode(mode)}
                style={{ padding: "6px 20px", borderRadius: "100px", border: "none", fontSize: "12px", fontWeight: 500, background: active ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "transparent", color: active ? "#fff" : "var(--text-muted)" }}
              >
                {mode === "solo" ? "Solo" : "Multiple"}
              </button>
            );
          })}
        </div>
      </div>

      {displayFounders.map((founder, index) => (
        <FounderRow key={founder.id} founder={founder} index={index} showRemove={canRemove} onUpdate={updateFounder} onRemove={(id) => onFoundersChange(displayFounders.filter((f) => f.id !== id))} />
      ))}

      {founderMode === "multiple" ? (
        <button
          type="button"
          onClick={() => canAdd && onFoundersChange([...displayFounders, createFounder()])}
          disabled={!canAdd}
          style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: 500, padding: "10px 20px", borderRadius: "12px", border: "1px dashed rgba(124,58,237,0.3)", background: "transparent", color: "var(--primary)", opacity: canAdd ? 1 : 0.4, marginTop: "4px" }}
        >
          <UserPlus size={15} />
          Add Co-founder
        </button>
      ) : null}
    </div>
  );
}
