import type { BrandCard } from "@/types/brand";
import type {
  BrandDirectionInput,
  BusinessBasicsInput,
  NumerologyInput,
} from "@/types/form";
import type { GroupNumerology } from "@/types/numerology";

export interface GenerateRequest {
  businessBasics: BusinessBasicsInput;
  brandDirection: BrandDirectionInput;
  numerology: NumerologyInput;
}

export interface CachedResultSnapshot {
  resultId: string;
  createdAt: string;
  expiresAt: string;
  cards: BrandCard[];
  groupNumerology: GroupNumerology;
}

export interface GenerateResponse {
  resultId: string;
  cards: BrandCard[];
  groupNumerology: GroupNumerology;
  error?: string;
}

export interface ResultsHistoryRequest {
  ids: string[];
}

export interface ResultsHistoryResponse {
  results: CachedResultSnapshot[];
}
