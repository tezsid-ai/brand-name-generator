import { OUTPUT_SCHEMA } from "@/lib/prompt/outputSchema";
import { STATIC_RULES } from "@/lib/prompt/staticRules";
import type { GenerateRequest } from "@/types";

function formatFounders(
  details: GenerateRequest["numerology"]["founders"],
): string {
  return details
    .map((f) => {
      const extra = [f.birthTime, f.birthPlace].filter(Boolean).join(" | ");
      return extra
        ? `${f.name} (${f.birthdate}; ${extra})`
        : `${f.name} (${f.birthdate})`;
    })
    .join(", ");
}

function runtimeBlock(data: GenerateRequest): string {
  const { businessBasics, brandDirection, numerology } = data;
  const gp = numerology.groupNumerology;
  return `USER INPUT DATA

BUSINESS BASICS
- Business Type: ${businessBasics.businessType}
- Industry: ${businessBasics.industry}
- Subcategory: ${businessBasics.subcategory}
- Business Focus: ${businessBasics.businessFocus}
- Customer Type: ${businessBasics.customerType}
- Operating Area: ${businessBasics.operatingArea}

BRAND DIRECTION
- Brand Personality Traits: ${brandDirection.brandPersonality.join(", ")}
- Preferred Naming Style: ${brandDirection.preferredNamingStyle}
- Keywords: ${brandDirection.keywords || ""}
- Avoid Words / Sounds: ${brandDirection.avoidWords || ""}

NUMEROLOGY INPUTS
- Founder Mode: ${numerology.founderMode}
- Founder(s) Details: ${formatFounders(numerology.founders)}
- Combined Founder Life Path: ${gp?.groupNumber ?? ""}
- Existing Business Name: ${numerology.existingBusinessName || ""}
- Business Problems: ${numerology.businessProblems.join(", ") || ""}`;
}

export function buildPrompt(data: GenerateRequest): string {
  return `${STATIC_RULES}

${runtimeBlock(data)}

${OUTPUT_SCHEMA}`;
}
