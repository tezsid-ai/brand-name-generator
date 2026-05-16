import { type NextRequest, NextResponse } from "next/server";
import { getResultSnapshotsByIds } from "@/lib/resultStore";
import type { ResultsHistoryRequest, ResultsHistoryResponse } from "@/types";

const MAX_IDS = 20;

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = (await req.json()) as ResultsHistoryRequest;
    const ids = Array.isArray(body?.ids) ? body.ids : [];
    const filtered = ids.filter((id) => typeof id === "string" && id.trim());
    const limited = filtered.slice(0, MAX_IDS);

    const results = await getResultSnapshotsByIds(limited);
    const response: ResultsHistoryResponse = { results };
    return NextResponse.json(response);
  } catch (error) {
    console.error("Results history route error:", error);
    return NextResponse.json(
      { error: "Failed to fetch recent results" },
      { status: 500 },
    );
  }
}
