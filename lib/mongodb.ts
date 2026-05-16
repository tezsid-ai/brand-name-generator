import { MongoClient, type Collection } from "mongodb";
import type { BrandCard, GroupNumerology } from "@/types";

type GenerationDoc = {
  resultId: string;
  createdAt: Date;
  expiresAt: Date;
  cards: BrandCard[];
  groupNumerology: GroupNumerology;
};

type MongoGlobals = {
  mongoClientPromise?: Promise<MongoClient>;
  mongoIndexesReady?: boolean;
};

const globalState = globalThis as MongoGlobals;

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB || "brand-name-generator";
const GENERATIONS_COLLECTION = "generations";

function getMongoClient(): Promise<MongoClient> {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not set");
  }
  if (!globalState.mongoClientPromise) {
    const client = new MongoClient(MONGODB_URI);
    globalState.mongoClientPromise = client.connect();
  }
  return globalState.mongoClientPromise;
}

async function ensureIndexes(
  collection: Collection<GenerationDoc>,
): Promise<void> {
  if (globalState.mongoIndexesReady) return;
  await collection.createIndex({ resultId: 1 }, { unique: true });
  await collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  globalState.mongoIndexesReady = true;
}

export async function getGenerationsCollection(): Promise<
  Collection<GenerationDoc>
> {
  const client = await getMongoClient();
  const collection = client
    .db(MONGODB_DB)
    .collection<GenerationDoc>(GENERATIONS_COLLECTION);
  await ensureIndexes(collection);
  return collection;
}
