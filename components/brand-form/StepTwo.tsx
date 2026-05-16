import FormInput from "@/components/FormInput";
import FormSection from "@/components/FormSection";
import {
  PERSONALITY_OPTIONS,
  PREFERRED_NAMING_STYLE_OPTIONS,
} from "@/components/brand-form/constants";
import { FieldError, Label, selectStyle } from "@/components/brand-form/styles";
import type { BrandPersonality, PreferredNamingStyle } from "@/types";

interface StepTwoProps {
  brandPersonality: BrandPersonality[];
  preferredNamingStyle: PreferredNamingStyle;
  keywords: string;
  avoidWords: string;
  errors: Record<string, string>;
  togglePersonality: (trait: BrandPersonality) => void;
  setPreferredNamingStyle: (v: PreferredNamingStyle) => void;
  setKeywords: (v: string) => void;
  setAvoidWords: (v: string) => void;
}

export default function StepTwo(props: StepTwoProps) {
  return (
    <FormSection title="Step 2 — Brand Direction">
      <div style={{ marginBottom: "16px" }}>
        <Label>Brand Personality (Pick up to 3)</Label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {PERSONALITY_OPTIONS.map((trait) => {
            const active = props.brandPersonality.includes(trait);
            const disabled = !active && props.brandPersonality.length >= 3;
            return (
              <button
                key={trait}
                type="button"
                disabled={disabled}
                onClick={() => props.togglePersonality(trait)}
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: "100px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  background: active
                    ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                    : "rgba(124,58,237,0.04)",
                  color: active ? "#fff" : "var(--text-muted)",
                  opacity: disabled ? 0.45 : 1,
                }}
              >
                {trait}
              </button>
            );
          })}
        </div>
        <FieldError error={props.errors.brandPersonality} />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <Label>What type of names do you prefer?</Label>
        <select
          value={props.preferredNamingStyle}
          onChange={(event) =>
            props.setPreferredNamingStyle(
              event.target.value as PreferredNamingStyle,
            )
          }
          style={selectStyle}
        >
          <option value="" disabled>Choose your preferred name style</option>
          {PREFERRED_NAMING_STYLE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <FieldError error={props.errors.preferredNamingStyle} />
      </div>

      <FormInput
        label="Keywords or ideas for the brand (Optional)"
        value={props.keywords}
        placeholder="e.g. trust, innovation, luxury, spirituality"
        onChange={props.setKeywords}
      />

      <FormInput
        label="Any words or sounds to avoid? (Optional)"
        value={props.avoidWords}
        placeholder="e.g. harsh sounding names, difficult pronunciation"
        onChange={props.setAvoidWords}
      />
    </FormSection>
  );
}
