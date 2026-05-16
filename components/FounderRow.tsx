"use client";

import { User, X } from "lucide-react";
import type { Founder } from "@/types";
import { Label, selectStyle } from "@/components/brand-form/styles";

interface FounderRowProps {
  founder: Founder;
  index: number;
  showRemove: boolean;
  onUpdate: (id: string, field: keyof Founder, value: string) => void;
  onRemove: (id: string) => void;
}

function getInitials(name: string): string {
  if (!name.trim()) return "";
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

const inputStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.9)",
  border: "1px solid var(--border)",
  borderRadius: "12px",
  padding: "11px 16px",
  fontSize: "13px",
  color: "var(--text-primary)",
  outline: "none",
  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
};

function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
  e.currentTarget.style.borderColor = "var(--primary)";
  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(124,58,237,0.15)";
}

function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
  e.currentTarget.style.borderColor = "var(--border)";
  e.currentTarget.style.boxShadow = "none";
}

export default function FounderRow({
  founder,
  index,
  showRemove,
  onUpdate,
  onRemove,
}: FounderRowProps) {
  return (
    <div
      className="founder-row-enter"
      style={{ marginBottom: "20px", animationDelay: `${index * 0.08}s` }}
    >
      <p
        style={{
          fontSize: "12px",
          fontWeight: 600,
          color: "var(--text-primary)",
          marginBottom: "8px",
        }}
      >
        Founder {index + 1}
      </p>

      <div className="founder-inputs-row">
      {/* Avatar */}
      <div
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #7C3AED, #EC4899)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "11px",
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {getInitials(founder.name) || <User size={16} />}
      </div>

      {/* Name input */}
      <input
        className="founder-name-input"
        type="text"
        placeholder="Full name"
        value={founder.name}
        onChange={(e) => onUpdate(founder.id, "name", e.target.value)}
        style={inputStyle}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />

      {/* Date input */}
      <input
        className="founder-date-input"
        type="date"
        value={founder.birthdate}
        onChange={(e) => onUpdate(founder.id, "birthdate", e.target.value)}
        style={inputStyle}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />

      {/* Remove button */}
      {showRemove ? (
        <button
          type="button"
          onClick={() => onRemove(founder.id)}
          style={{
            padding: "8px",
            borderRadius: "8px",
            color: "var(--text-muted)",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            flexShrink: 0,
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "var(--error)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--text-muted)";
          }}
        >
          <X size={16} />
        </button>
      ) : null}
      </div>

      {/* Additional fields: Birth Time and Place */}
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", paddingLeft: "48px" }}>
        <div style={{ flex: 1, minWidth: "160px" }}>
          <Label>Birth Time (Optional)</Label>
          <input
            type="time"
            value={founder.birthTime ?? ""}
            onChange={(e) => onUpdate(founder.id, "birthTime", e.target.value)}
            style={selectStyle}
          />
        </div>
        <div style={{ flex: 2, minWidth: "200px" }}>
          <Label>Place of Birth (Optional)</Label>
          <input
            type="text"
            value={founder.birthPlace ?? ""}
            onChange={(e) => onUpdate(founder.id, "birthPlace", e.target.value)}
            placeholder="City, State"
            style={selectStyle}
          />
        </div>
      </div>
    </div>
  );
}
