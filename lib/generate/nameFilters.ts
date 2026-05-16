import { SAFE_SUFFIXES } from "@/lib/generate/constants";
import type { GenerateRequest } from "@/types";

export type NormalizedName = {
  brandName: string;
  tagline: string;
  whyItFits: string;
};

export function normalizeName(rawName: string): string {
  return rawName
    .replace(/\d+/gu, "")
    .replace(/[^a-zA-Z\s-]/gu, "")
    .replace(/\s+/gu, " ")
    .trim();
}

function forbiddenFragments(wordsToAvoid: string): string[] {
  return wordsToAvoid
    .split(/[,|\n]/u)
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

function hasForbiddenFragment(name: string, fragments: string[]): boolean {
  const lowered = name.toLowerCase();
  return fragments.some((fragment) => lowered.includes(fragment));
}

export function filterNames(
  items: NormalizedName[],
  body: GenerateRequest,
): NormalizedName[] {
  const banned = forbiddenFragments(body.brandDirection.avoidWords);
  const seen = new Set<string>();

  return items
    .filter((item) => item.brandName.length > 0)
    .filter((item) => !hasForbiddenFragment(item.brandName, banned))
    .filter((item) => {
      const key = item.brandName.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

export function makeFallbackName(seed: string, index: number): string {
  const cleanSeed = seed.replace(/[^a-z]/giu, "").slice(0, 7) || "Nova";
  const suffix = SAFE_SUFFIXES[index % SAFE_SUFFIXES.length];
  return `${cleanSeed}${suffix}`
    .replace(/[^a-z]/giu, "")
    .replace(/^./u, (value) => value.toUpperCase());
}
