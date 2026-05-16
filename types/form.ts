import type { GroupNumerology } from "@/types/numerology";

export type FounderMode = "solo" | "multiple";

export interface Founder {
  id: string;
  name: string;
  birthdate: string;
  birthTime?: string | null;
  birthPlace?: string | null;
}

export type BusinessType =
  | "New Business"
  | "Existing Business"
  | "Personal Brand"
  // | "Product Name";

export type Industry =
  | "Technology"
  | "Hospitality"
  | "Healthcare"
  | "Education"
  | "Finance"
  | "E-commerce"
  | "Real Estate"
  | "Food & Beverage"
  | "Fashion & Apparel"
  | "Beauty & Cosmetics"
  | "Spiritual & Wellness"
  | "Media & Entertainment"
  | "Consulting & Services"
  | "Travel & Tourism"
  | "Construction & Infrastructure"
  | "Legal Services"
  | "Manufacturing"
  | "Automotive"
  | "Creator Brand"
  | "Other";

export type BusinessFocus =
  | "Growth"
  | "Luxury"
  | "Trust"
  | "Fame"
  | "Stability"
  | "Creativity";

export type CustomerType =
  | "Students"
  | "Families"
  | "Businesses"
  | "Professionals"
  | "Luxury Buyers"
  | "Everyone";

export type OperatingArea =
  | "My City"
  | "Across India"
  | "International"
  | "Online Worldwide";

export type BrandPersonality =
  | "Bold"
  | "Elegant"
  | "Spiritual"
  | "Techy"
  | "Friendly"
  | "Luxurious";

export type PreferredNamingStyle =
  | "English Modern Names"
  | "Sanskrit-Inspired Names"
  | "Indian Modern Names"
  | "Global Brand-Style Names";

export type BusinessProblem =
  | "Low Growth"
  | "Instability"
  | "Customer Trust Issues"
  | "Financial Problems"
  | "Lack of Visibility";

export interface BusinessBasicsInput {
  businessType: BusinessType;
  industry: Industry;
  subcategory: string;
  businessFocus: BusinessFocus;
  customerType: CustomerType;
  operatingArea: OperatingArea;
}

export interface BrandDirectionInput {
  brandPersonality: BrandPersonality[];
  preferredNamingStyle: PreferredNamingStyle;
  keywords: string;
  avoidWords: string;
}

export interface NumerologyInput {
  founderMode: FounderMode;
  founders: Founder[];
  existingBusinessName: string;
  businessProblems: BusinessProblem[];
  groupNumerology?: GroupNumerology;
}
