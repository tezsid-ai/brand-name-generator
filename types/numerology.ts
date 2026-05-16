export interface NumerologyResult {
  lifePathNumber: number;
  meaning: string;
  energy: string;
  bestFor: string;
}

export interface FounderNumerology {
  founderId: string;
  founderName: string;
  lifePathNumber: number;
  meaning: string;
}

export interface GroupNumerology {
  individualResults: FounderNumerology[];
  groupNumber: number;
  groupMeaning: string;
  groupEnergy: string;
}
