import { calculateNameNumber } from "./numerology";
import { NUMEROLOGY_MEANINGS } from "@/types";
import type { AlternateSuggestion } from "@/types";

const POWER_NUMBERS = [1, 3, 8, 11, 22];

const VOWEL_SWAPS: Record<string, string[]> = {
  a: ["ae", "ah", "aa"],
  e: ["ea", "ee", "ei"],
  i: ["ie", "y", "ii"],
  o: ["oa", "oh", "oo"],
  u: ["ue", "uh", "ui"],
};

function tryVariants(name: string): string[] {
  const base = name.toLowerCase();
  const variants: string[] = [base + "a", base + "ra"];
  const lastChar = base[base.length - 1];

  if (!"aeiou".includes(lastChar)) variants.push(base + lastChar);

  for (let index = 1; index < base.length - 1; index += 1) {
    const char = base[index];
    const swaps = VOWEL_SWAPS[char];
    if (swaps)
      variants.push(base.slice(0, index) + swaps[0] + base.slice(index + 1));
  }

  if ("aeiou".includes(lastChar) && base.length > 4)
    variants.push(base.slice(0, -1));

  return variants
    .map((variant) => variant.charAt(0).toUpperCase() + variant.slice(1))
    .filter((variant) => !/\d/.test(variant));
}

export function generateAlternates(brandName: string): AlternateSuggestion[] {
  const currentNumber = calculateNameNumber(brandName);
  const seen = new Set<number>();
  const suggestions: AlternateSuggestion[] = [];

  for (const variant of tryVariants(brandName)) {
    const number = calculateNameNumber(variant);
    if (
      number === currentNumber ||
      seen.has(number) ||
      !POWER_NUMBERS.includes(number)
    ) {
      continue;
    }

    seen.add(number);
    const info = NUMEROLOGY_MEANINGS[number];
    suggestions.push({
      name: variant,
      numerologyNumber: number,
      meaning: info?.meaning ?? "Power energy",
      reason: `Shifts numerology from ${currentNumber} → ${number}`,
    });

    if (suggestions.length >= 3) break;
  }

  return suggestions;
}
