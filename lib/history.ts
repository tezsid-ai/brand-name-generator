const STORAGE_KEY = "brandHistoryIds";
const HISTORY_TTL_MS = 3 * 60 * 60 * 1000;
const HISTORY_LIMIT = 15;

export type HistoryEntry = {
  id: string;
  createdAt: number;
};

function isBrowser(): boolean {
  return (
    typeof window !== "undefined" && typeof window.localStorage !== "undefined"
  );
}

export function loadHistoryEntries(): HistoryEntry[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
    const now = Date.now();
    const cleaned = Array.isArray(parsed)
      ? parsed.filter(
          (entry) =>
            entry &&
            typeof entry.id === "string" &&
            typeof entry.createdAt === "number" &&
            now - entry.createdAt <= HISTORY_TTL_MS,
        )
      : [];
    if (cleaned.length !== parsed.length) saveHistoryEntries(cleaned);
    return cleaned;
  } catch {
    return [];
  }
}

export function saveHistoryEntries(entries: HistoryEntry[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage errors
  }
}

export function addHistoryEntry(id: string): HistoryEntry[] {
  const trimmed = id.trim();
  if (!trimmed) return loadHistoryEntries();

  const now = Date.now();
  const existing = loadHistoryEntries().filter((entry) => entry.id !== trimmed);
  const updated = [{ id: trimmed, createdAt: now }, ...existing].slice(
    0,
    HISTORY_LIMIT,
  );
  saveHistoryEntries(updated);
  return updated;
}

export function getHistoryIds(): string[] {
  return loadHistoryEntries().map((entry) => entry.id);
}
