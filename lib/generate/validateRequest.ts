import { isValidBirthdate } from "@/lib/numerology";
import type { GenerateRequest } from "@/types";

export function validateGenerateRequest(body: GenerateRequest): string | null {
  if (!body.businessBasics.businessType.trim())
    return "Business type is required";
  if (!body.businessBasics.industry.trim()) return "Industry is required";
  if (!body.businessBasics.subcategory.trim()) return "Subcategory is required";
  if (!body.businessBasics.businessFocus.trim())
    return "Business focus is required";
  if (!body.businessBasics.customerType.trim())
    return "Customer type is required";
  if (!body.businessBasics.operatingArea.trim())
    return "Operating area is required";
  if (
    body.brandDirection.brandPersonality.length < 1 ||
    body.brandDirection.brandPersonality.length > 3
  ) {
    return "Brand personality must include 1 to 3 traits";
  }
  if (!body.brandDirection.preferredNamingStyle.trim()) {
    return "Preferred naming style is required";
  }
  if (!body.numerology.founders?.length)
    return "At least one founder is required";
  if (
    body.numerology.founders.some(
      (f) =>
        !f.name.trim() || !f.birthdate.trim() || !isValidBirthdate(f.birthdate),
    )
  ) {
    return "All founder names and valid dates are required";
  }
  if (body.businessBasics.businessType === "Existing Business") {
    if (!body.numerology.existingBusinessName.trim()) {
      return "Existing business name is required";
    }
    if (!body.numerology.businessProblems.length) {
      return "Select at least one business problem";
    }
  }
  return null;
}
