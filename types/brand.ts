export interface DomainResult {
  tld: string;
  available: boolean;
  price?: string;
}

export interface AlternateSuggestion {
  name: string;
  numerologyNumber: number;
  meaning: string;
  reason: string;
}

export interface BrandChecks {
  domains: DomainResult[];
  alternates: AlternateSuggestion[];
  checksComplete: boolean;
}

export interface BrandCard {
  id: string;
  brandName: string;
  brandColor: string;
  tagline: string;
  numerologyNumber: number;
  numerologyMeaning: string;
  whyItFits: string;
  matchPercent: number;
  checks?: BrandChecks;
}
