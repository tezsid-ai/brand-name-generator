import { useState } from "react";
import { getGroupNumerology, isValidBirthdate } from "@/lib/numerology";
import type {
  BrandPersonality,
  BusinessProblem,
  Founder,
  GenerateRequest,
} from "@/types";
import {
  BUSINESS_FOCUS_OPTIONS,
  BUSINESS_TYPE_OPTIONS,
  CUSTOMER_TYPE_OPTIONS,
  DEFAULT_FOUNDER,
  INDUSTRY_OPTIONS,
  OPERATING_AREA_OPTIONS,
  PREFERRED_NAMING_STYLE_OPTIONS,
  SUBCATEGORY_MAP,
} from "@/components/brand-form/constants";

export function useBrandFormState() {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [businessType, setBusinessTypeState] = useState("" as typeof BUSINESS_TYPE_OPTIONS[number]);
  const [industry, setIndustryState] = useState("" as typeof INDUSTRY_OPTIONS[number]);
  const [subcategory, setSubcategory] = useState("");
  const [businessFocus, setBusinessFocus] = useState("" as typeof BUSINESS_FOCUS_OPTIONS[number]);
  const [customerType, setCustomerType] = useState("" as typeof CUSTOMER_TYPE_OPTIONS[number]);
  const [operatingArea, setOperatingArea] = useState("" as typeof OPERATING_AREA_OPTIONS[number]);
  const [brandPersonality, setBrandPersonality] = useState<BrandPersonality[]>(
    [],
  );
  const [preferredNamingStyle, setPreferredNamingStyle] = useState(
    "" as typeof PREFERRED_NAMING_STYLE_OPTIONS[number],
  );
  const [keywords, setKeywords] = useState("");
  const [avoidWords, setAvoidWords] = useState("");
  const [founderMode, setFounderModeState] = useState<"solo" | "multiple">(
    "solo",
  );
  const [founders, setFounders] = useState<Founder[]>([DEFAULT_FOUNDER]);
  const [existingBusinessName, setExistingBusinessName] = useState("");
  const [businessProblems, setBusinessProblems] = useState<BusinessProblem[]>(
    [],
  );

  const togglePersonality = (trait: BrandPersonality) =>
    setBrandPersonality((current) =>
      current.includes(trait)
        ? current.filter((value) => value !== trait)
        : current.length < 3
          ? [...current, trait]
          : current,
    );

  const setIndustry = (value: typeof industry) => {
    setIndustryState(value);
    const nextSubcategory = SUBCATEGORY_MAP[value]?.[0] ?? "";
    setSubcategory(nextSubcategory);
  };

  const setBusinessType = (value: typeof businessType) => {
    setBusinessTypeState(value);
    if (value !== "Existing Business") {
      setExistingBusinessName("");
      setBusinessProblems([]);
    }
  };

  const setFounderMode = (value: "solo" | "multiple") => {
    setFounderModeState(value);
    setFounders([DEFAULT_FOUNDER]);
  };

  const validateStep = (stepToValidate: number): boolean => {
    const nextErrors: Record<string, string> = {};
    if (stepToValidate === 1 && !businessType.trim())
      nextErrors.businessType = "Business type is required";
    if (stepToValidate === 1 && !industry.trim())
      nextErrors.industry = "Industry is required";
    if (stepToValidate === 1 && !subcategory.trim())
      nextErrors.subcategory = "Subcategory is required";
    if (stepToValidate === 1 && !businessFocus.trim())
      nextErrors.businessFocus = "Business focus is required";
    if (stepToValidate === 1 && !customerType.trim())
      nextErrors.customerType = "Customer type is required";
    if (stepToValidate === 1 && !operatingArea.trim())
      nextErrors.operatingArea = "Operating area is required";
    if (stepToValidate === 2 && brandPersonality.length < 1)
      nextErrors.brandPersonality = "Pick at least one personality trait";
    if (stepToValidate === 2 && !preferredNamingStyle.trim())
      nextErrors.preferredNamingStyle = "Preferred naming style is required";
    if (
      stepToValidate === 3 &&
      businessType === "Existing Business" &&
      !existingBusinessName.trim()
    ) {
      nextErrors.existingBusinessName = "Existing business name is required";
    }
    if (
      stepToValidate === 3 &&
      businessType === "Existing Business" &&
      businessProblems.length < 1
    ) {
      nextErrors.businessProblems = "Select at least one business problem";
    }
    if (stepToValidate === 3) {
      founders.forEach((f) => {
        if (!f.name.trim())
          nextErrors[`founder-name-${f.id}`] = "Name is required";
        if (!f.birthdate.trim())
          nextErrors[`founder-date-${f.id}`] = "Date is required";
        else if (!isValidBirthdate(f.birthdate))
          nextErrors[`founder-date-${f.id}`] = "Use a valid past date";
      });
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildPayload = (): GenerateRequest => ({
    businessBasics: {
      businessType,
      industry,
      subcategory: subcategory.trim(),
      businessFocus,
      customerType,
      operatingArea,
    },
    brandDirection: {
      brandPersonality,
      preferredNamingStyle,
      keywords: keywords.trim(),
      avoidWords: avoidWords.trim(),
    },
    numerology: {
      founderMode,
      founders,
      existingBusinessName: existingBusinessName.trim(),
      businessProblems,
      groupNumerology: getGroupNumerology(founders),
    },
  });

  return {
    step,
    setStep,
    errors,
    setErrors,
    submitError,
    setSubmitError,
    isLoading,
    setIsLoading,
    businessType,
    setBusinessType,
    industry,
    setIndustry,
    subcategory,
    setSubcategory,
    businessFocus,
    setBusinessFocus,
    customerType,
    setCustomerType,
    operatingArea,
    setOperatingArea,
    brandPersonality,
    setBrandPersonality,
    preferredNamingStyle,
    setPreferredNamingStyle,
    keywords,
    setKeywords,
    avoidWords,
    setAvoidWords,
    founderMode,
    setFounderMode,
    founders,
    setFounders,
    existingBusinessName,
    setExistingBusinessName,
    businessProblems,
    setBusinessProblems,
    togglePersonality,
    validateStep,
    buildPayload,
  };
}
