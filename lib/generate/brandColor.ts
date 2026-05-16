export function getBrandColor(numerologyNumber: number): string {
  const CHALDEAN_PLANET_COLORS: Record<number, string> = {
    1:  "#F5A623",  // Sun          → Gold / Solar Orange
    2:  "#A8B8C8",  // Moon         → Pearl Silver
    3:  "#7B2FBE",  // Jupiter      → Royal Purple
    4:  "#3A7BD5",  // Rahu         → Electric Blue
    5:  "#00A878",  // Mercury      → Emerald Green
    6:  "#E8547A",  // Venus        → Rose Pink
    7:  "#9B1D6A",  // Ketu         → Deep Magenta
    8:  "#1B2A4A",  // Saturn       → Dark Navy
    9:  "#C0392B",  // Mars         → Crimson Red
    11: "#E8F4F8",  // Master 11    → Iridescent White
    22: "#B8860B",  // Master 22    → Deep Bronze Gold
  };

  return CHALDEAN_PLANET_COLORS[numerologyNumber] ?? "#7C3AED";
}

export function getBrandColorName(numerologyNumber: number): string {
  const CHALDEAN_COLOR_NAMES: Record<number, string> = {
    1:  "Solar Orange",
    2:  "Pearl Silver",
    3:  "Royal Purple",
    4:  "Electric Blue",
    5:  "Emerald Green",
    6:  "Rose Pink",
    7:  "Deep Magenta",
    8:  "Dark Navy",
    9:  "Crimson Red",
    11: "Iridescent White",
    22: "Deep Bronze Gold",
  };
  return CHALDEAN_COLOR_NAMES[numerologyNumber] ?? "Cosmic Violet";
}
