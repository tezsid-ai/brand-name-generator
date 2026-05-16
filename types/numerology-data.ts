export const NUMEROLOGY_MEANINGS: Record<
  number,
  { meaning: string; energy: string; bestFor: string }
> = {
  1: { meaning: "Leadership & Independence", energy: "Pioneer, bold, driven", bestFor: "Tech, consulting, solo brands" },
  2: { meaning: "Balance & Partnership", energy: "Harmonious, diplomatic, intuitive", bestFor: "Collaboration tools, wellness, community" },
  3: { meaning: "Creativity & Expression", energy: "Expressive, joyful, communicative", bestFor: "Media, design, entertainment" },
  4: { meaning: "Stability & Structure", energy: "Reliable, methodical, grounded", bestFor: "Finance, legal, construction" },
  5: { meaning: "Freedom & Adventure", energy: "Dynamic, versatile, fearless", bestFor: "Travel, lifestyle, fitness" },
  6: { meaning: "Harmony & Care", energy: "Nurturing, responsible, loving", bestFor: "Education, healthcare, food" },
  7: { meaning: "Wisdom & Depth", energy: "Analytical, spiritual, precise", bestFor: "Research, spirituality, AI" },
  8: { meaning: "Power & Abundance", energy: "Ambitious, authoritative, wealthy", bestFor: "Finance, real estate, luxury" },
  9: { meaning: "Completion & Purpose", energy: "Humanitarian, global, visionary", bestFor: "NGOs, global brands, fashion" },
  11: { meaning: "Intuition & Vision", energy: "Inspired, idealistic, illuminating", bestFor: "Creative agencies, coaching, healing" },
  22: { meaning: "Mastery & Building", energy: "Powerful, disciplined, transformative", bestFor: "Enterprise, infrastructure, legacy brands" },
  33: { meaning: "Compassion & Teaching", energy: "Selfless, uplifting, nurturing", bestFor: "Education, social impact, wellness" },
};

export const COMPATIBILITY_MAP: Record<
  number,
  { best: number[]; neutral: number[]; conflict: number[] }
> = {
  1: { best: [3, 5, 9], neutral: [2, 7], conflict: [4, 6, 8] },
  2: { best: [4, 6, 8], neutral: [3, 9], conflict: [1, 5, 7] },
  3: { best: [1, 5, 9], neutral: [2, 6], conflict: [4, 7, 8] },
  4: { best: [2, 6, 8], neutral: [7, 9], conflict: [1, 3, 5] },
  5: { best: [1, 3, 7], neutral: [4, 9], conflict: [2, 6, 8] },
  6: { best: [2, 4, 9], neutral: [3, 7], conflict: [1, 5, 8] },
  7: { best: [1, 2, 5], neutral: [4, 6], conflict: [3, 8, 9] },
  8: { best: [2, 4, 6], neutral: [3, 9], conflict: [1, 5, 7] },
  9: { best: [3, 6, 9], neutral: [4, 5], conflict: [1, 2, 7] },
  11: { best: [2, 4, 6], neutral: [1, 7], conflict: [5, 8, 9] },
  22: { best: [4, 8, 6], neutral: [2, 9], conflict: [1, 3, 5] },
  33: { best: [6, 9, 3], neutral: [2, 4], conflict: [1, 5, 8] },
};
