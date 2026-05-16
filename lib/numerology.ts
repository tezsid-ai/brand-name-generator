import {
  COMPATIBILITY_MAP,
  NUMEROLOGY_MEANINGS,
  type Founder,
  type FounderNumerology,
  type GroupNumerology,
} from "@/types";

const CHALDEAN_VALUES: Record<string, number> = {
  a: 1,
  i: 1,
  j: 1,
  q: 1,
  y: 1,
  b: 2,
  k: 2,
  r: 2,
  c: 3,
  g: 3,
  l: 3,
  s: 3,
  d: 4,
  m: 4,
  t: 4,
  e: 5,
  h: 5,
  n: 5,
  x: 5,
  u: 6,
  v: 6,
  w: 6,
  o: 7,
  z: 7,
  f: 8,
  p: 8,
};

const MATCH = { exact: 100, best: 86, neutral: 68, conflict: 45 };

function reduce(num: number): number {
  if (num === 11 || num === 22 || num === 33 || num < 10) return num;
  const sum = String(num)
    .split("")
    .reduce((acc, d) => acc + Number.parseInt(d, 10), 0);
  return reduce(sum);
}

function sumDigits(value: string): number {
  return value
    .replace(/[^0-9]/gu, "")
    .split("")
    .reduce((acc, d) => acc + Number.parseInt(d, 10), 0);
}

function scoreCompatibility(base: number, against: number): number {
  if (base === against) return MATCH.exact;
  const map = COMPATIBILITY_MAP[base];
  if (!map) return MATCH.neutral;
  if (map.best.includes(against)) return MATCH.best;
  if (map.neutral.includes(against)) return MATCH.neutral;
  return MATCH.conflict;
}

export function calculateLifePath(date: string): number {
  return reduce(sumDigits(date));
}

export function calculateLaunchNumber(date: string): number {
  return calculateLifePath(date);
}

export function calculateNameNumber(name: string): number {
  const total = name
    .toLowerCase()
    .replace(/[^a-z]/gu, "")
    .split("")
    .reduce((sum, letter) => sum + (CHALDEAN_VALUES[letter] ?? 0), 0);
  return reduce(total);
}

export function getFounderNumerology(founder: Founder): FounderNumerology {
  const lifePathNumber = calculateLifePath(founder.birthdate);
  return {
    founderId: founder.id,
    founderName: founder.name,
    lifePathNumber,
    meaning: NUMEROLOGY_MEANINGS[lifePathNumber]?.meaning ?? "Unknown",
  };
}

export function getGroupNumerology(founders: Founder[]): GroupNumerology {
  const individualResults = founders.map(getFounderNumerology);
  const groupNumber = reduce(
    individualResults.reduce((sum, f) => sum + f.lifePathNumber, 0),
  );
  const info = NUMEROLOGY_MEANINGS[groupNumber];
  return {
    individualResults,
    groupNumber,
    groupMeaning: info?.meaning ?? "Unknown",
    groupEnergy: info?.energy ?? "Unknown",
  };
}

export function calculateOverallMatchPercent(
  groupNumerology: GroupNumerology,
  brandNumber: number,
): number {
  return scoreCompatibility(groupNumerology.groupNumber, brandNumber);
}

export function isValidBirthdate(birthdate: string): boolean {
  if (!birthdate) return false;
  const date = new Date(birthdate);
  return Number.isFinite(date.getTime()) && date < new Date();
}
