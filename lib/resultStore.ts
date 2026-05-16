import type { CachedResultSnapshot } from "@/types";
import { getGenerationsCollection } from "@/lib/mongodb";

const RESULT_TTL_MS = 3 * 60 * 60 * 1000;

function randomId(): string {
  const seed = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return seed.replace(/[^a-z0-9-]/giu, "");
}

function toSnapshot(doc: {
  resultId: string;
  createdAt: Date;
  expiresAt: Date;
  cards: CachedResultSnapshot["cards"];
  groupNumerology: CachedResultSnapshot["groupNumerology"];
}): CachedResultSnapshot {
  return {
    resultId: doc.resultId,
    createdAt: doc.createdAt.toISOString(),
    expiresAt: doc.expiresAt.toISOString(),
    cards: doc.cards,
    groupNumerology: doc.groupNumerology,
  };
}

export async function saveResultSnapshot(
  snapshot: Omit<CachedResultSnapshot, "resultId" | "createdAt" | "expiresAt">,
): Promise<CachedResultSnapshot> {
  const now = Date.now();
  const resultId = randomId();
  const createdAt = new Date(now);
  const expiresAt = new Date(now + RESULT_TTL_MS);

  const collection = await getGenerationsCollection();
  await collection.insertOne({
    resultId,
    createdAt,
    expiresAt,
    cards: snapshot.cards,
    groupNumerology: snapshot.groupNumerology,
  });

  return toSnapshot({
    resultId,
    createdAt,
    expiresAt,
    cards: snapshot.cards,
    groupNumerology: snapshot.groupNumerology,
  });
}

export async function getResultSnapshot(
  resultId: string,
): Promise<CachedResultSnapshot | null> {
  const now = new Date();
  const collection = await getGenerationsCollection();
  const doc = await collection.findOne({ resultId, expiresAt: { $gt: now } });
  if (!doc) return null;
  return toSnapshot(doc);
}

export async function getResultSnapshotsByIds(
  resultIds: string[],
): Promise<CachedResultSnapshot[]> {
  if (resultIds.length === 0) return [];
  const now = new Date();
  const collection = await getGenerationsCollection();
  const docs = await collection
    .find({ resultId: { $in: resultIds }, expiresAt: { $gt: now } })
    .toArray();
  return docs.map((doc) => toSnapshot(doc));
}
