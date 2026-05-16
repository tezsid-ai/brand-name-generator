import {
  calculateNameNumber,
  calculateOverallMatchPercent,
} from "@/lib/numerology";
import {
  NUMEROLOGY_MEANINGS,
  type BrandCard,
  type GroupNumerology,
} from "@/types";
import { getBrandColor } from "@/lib/generate/brandColor";

export function toBrandCard(params: {
  index: number;
  name: string;
  tagline: string;
  whyItFits: string;
  groupNumerology: GroupNumerology;
}): BrandCard {
  const { index, name, tagline, whyItFits, groupNumerology } = params;

  const brandNumber = calculateNameNumber(name);
  const matchPercent = calculateOverallMatchPercent(
    groupNumerology,
    brandNumber,
  );

  return {
    id: `card-${index + 1}`,
    brandName: name,
    brandColor: getBrandColor(brandNumber),
    tagline,
    numerologyNumber: brandNumber,
    numerologyMeaning:
      NUMEROLOGY_MEANINGS[brandNumber]?.meaning ??
      "Balanced numerology energy.",
    whyItFits:
      whyItFits ||
      `Aligned with group ${groupNumerology.groupNumber} numerology patterns.`,
    matchPercent,
  };
}
