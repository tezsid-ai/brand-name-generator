"use client";

import { useRouter } from "next/navigation";
import StepOne from "@/components/brand-form/StepOne";
import StepThree from "@/components/brand-form/StepThree";
import StepTwo from "@/components/brand-form/StepTwo";
import { useBrandFormState } from "@/components/brand-form/useBrandFormState";
import { addHistoryEntry } from "@/lib/history";
import type { GenerateResponse } from "@/types";

export default function BrandForm() {
  const router = useRouter();
  const state = useBrandFormState();

  const goNext = () =>
    state.validateStep(state.step) && state.setStep((v) => Math.min(3, v + 1));
  const goBack = () => {
    state.setSubmitError("");
    state.setStep((v) => Math.max(1, v - 1));
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (
    event,
  ) => {
    event.preventDefault();
    state.setSubmitError("");
    if (!state.validateStep(3)) return;
    state.setIsLoading(true);
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000);
      let response: Response;
      try {
        response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(state.buildPayload()),
          signal: controller.signal,
        });
      } catch (fetchErr: unknown) {
        clearTimeout(timeoutId);
        if (
          fetchErr instanceof DOMException &&
          fetchErr.name === "AbortError"
        ) {
          return state.setSubmitError(
            "Request timed out. Please try again in a moment.",
          );
        }
        return state.setSubmitError(
          "Unable to reach the server. Please check your connection and try again.",
        );
      } finally {
        clearTimeout(timeoutId);
      }

      let data: (GenerateResponse & { error?: string }) | null = null;
      try {
        const raw = await response.text();
        data = raw
          ? (JSON.parse(raw) as GenerateResponse & { error?: string })
          : null;
      } catch {
        return state.setSubmitError(
          "Received an unexpected response from the server. Please try again.",
        );
      }

      if (!response.ok || !data?.resultId) {
        const fallback =
          response.status === 429
            ? "Too many requests. Please wait a moment before trying again."
            : "Something went wrong while generating names. Please try again.";
        return state.setSubmitError(data?.error ?? fallback);
      }

      if (!Array.isArray(data.cards) || data.cards.length === 0) {
        return state.setSubmitError(
          "No brand names were generated. Please try again.",
        );
      }

      addHistoryEntry(data.resultId);
      router.push(`/results/${data.resultId}`);
    } catch {
      state.setSubmitError(
        "Something went wrong while generating names. Please try again.",
      );
    } finally {
      state.setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "18px",
        }}
      >
        <p
          style={{
            fontSize: "11px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            fontWeight: 600,
          }}
        >
          Step {state.step} of 3
        </p>
        <div style={{ display: "flex", gap: "8px" }}>
          {[1, 2, 3].map((item) => (
            <span
              key={item}
              style={{
                width: "26px",
                height: "4px",
                borderRadius: "999px",
                background:
                  item <= state.step
                    ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                    : "var(--border)",
              }}
            />
          ))}
        </div>
      </div>

      {state.step === 1 ? (
        <StepOne
          businessType={state.businessType}
          industry={state.industry}
          subcategory={state.subcategory}
          businessFocus={state.businessFocus}
          customerType={state.customerType}
          operatingArea={state.operatingArea}
          errors={state.errors}
          setBusinessType={state.setBusinessType}
          setIndustry={state.setIndustry}
          setSubcategory={state.setSubcategory}
          setBusinessFocus={state.setBusinessFocus}
          setCustomerType={state.setCustomerType}
          setOperatingArea={state.setOperatingArea}
        />
      ) : null}
      {state.step === 2 ? (
        <StepTwo
          brandPersonality={state.brandPersonality}
          preferredNamingStyle={state.preferredNamingStyle}
          keywords={state.keywords}
          avoidWords={state.avoidWords}
          errors={state.errors}
          togglePersonality={state.togglePersonality}
          setPreferredNamingStyle={state.setPreferredNamingStyle}
          setKeywords={state.setKeywords}
          setAvoidWords={state.setAvoidWords}
        />
      ) : null}
      {state.step === 3 ? (
        <StepThree
          founderMode={state.founderMode}
          founders={state.founders}
          businessType={state.businessType}
          existingBusinessName={state.existingBusinessName}
          businessProblems={state.businessProblems}
          onModeChange={state.setFounderMode}
          onFoundersChange={state.setFounders}
          setExistingBusinessName={state.setExistingBusinessName}
          setBusinessProblems={state.setBusinessProblems}
        />
      ) : null}

      {state.submitError ? (
        <p
          style={{
            color: "var(--error)",
            fontSize: "13px",
            marginBottom: "10px",
          }}
        >
          {state.submitError}
        </p>
      ) : null}
      <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
        {state.step > 1 ? (
          <button
            type="button"
            onClick={goBack}
            style={{
              flex: 1,
              height: "52px",
              borderRadius: "14px",
              border: "1px solid var(--border)",
              background: "rgba(124,58,237,0.04)",
              color: "var(--text-primary)",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Back
          </button>
        ) : null}
        {state.step < 3 ? (
          <button
            type="button"
            onClick={goNext}
            style={{
              flex: 1,
              height: "52px",
              background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
              border: "none",
              borderRadius: "14px",
              color: "#fff",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Next
          </button>
        ) : (
          <button
            type="submit"
            disabled={state.isLoading}
            style={{
              flex: 1,
              height: "52px",
              background: state.isLoading
                ? "rgba(124,58,237,0.4)"
                : "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
              border: "none",
              borderRadius: "14px",
              color: "#fff",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            {state.isLoading ? "Generating..." : "Generate"}
          </button>
        )}
      </div>
    </form>
  );
}
