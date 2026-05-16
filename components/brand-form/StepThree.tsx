import FounderSelector from "@/components/FounderSelector";
import FormInput from "@/components/FormInput";
import FormSection from "@/components/FormSection";
import { BUSINESS_PROBLEM_OPTIONS } from "@/components/brand-form/constants";
import { Label } from "@/components/brand-form/styles";
import type {
  BusinessProblem,
  BusinessType,
  Founder,
  FounderMode,
} from "@/types";

interface StepThreeProps {
  founderMode: FounderMode;
  founders: Founder[];
  businessType: BusinessType;
  existingBusinessName: string;
  businessProblems: BusinessProblem[];
  onModeChange: (v: FounderMode) => void;
  onFoundersChange: (v: Founder[]) => void;
  setExistingBusinessName: (v: string) => void;
  setBusinessProblems: (v: BusinessProblem[]) => void;
}

export default function StepThree(props: StepThreeProps) {
  const toggleBusinessProblem = (problem: BusinessProblem) => {
    const active = props.businessProblems.includes(problem);
    props.setBusinessProblems(
      active
        ? props.businessProblems.filter((item) => item !== problem)
        : [...props.businessProblems, problem],
    );
  };

  const showExistingBusinessFields = props.businessType === "Existing Business";

  return (
    <FormSection title="Step 3 — Numerology & Founder Details">
      <FounderSelector
        founderMode={props.founderMode}
        founders={props.founders}
        onModeChange={props.onModeChange}
        onFoundersChange={props.onFoundersChange}
      />

      {showExistingBusinessFields ? (
        <div style={{ marginTop: "8px" }}>
          <FormInput
            label="Existing Business Name"
            value={props.existingBusinessName}
            placeholder="Enter your current business name"
            onChange={props.setExistingBusinessName}
          />

          <div style={{ marginTop: "16px" }}>
            <Label>Business Problems (Select all that apply)</Label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {BUSINESS_PROBLEM_OPTIONS.map((problem) => {
                const active = props.businessProblems.includes(problem);
                return (
                  <button
                    key={problem}
                    type="button"
                    onClick={() => toggleBusinessProblem(problem)}
                    style={{
                      border: "1px solid var(--border)",
                      borderRadius: "100px",
                      padding: "6px 12px",
                      fontSize: "12px",
                      background: active
                        ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                        : "rgba(124,58,237,0.04)",
                      color: active ? "#fff" : "var(--text-muted)",
                    }}
                  >
                    {problem}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </FormSection>
  );
}
