import { type NextRequest, NextResponse } from "next/server";
import { getResultSnapshot } from "@/lib/resultStore";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ resultId: string }> },
): Promise<NextResponse> {
  const { resultId } = await context.params;
  const snapshot = await getResultSnapshot(resultId);

  if (!snapshot) {
    return NextResponse.json(
      { error: "Result not found or expired" },
      { status: 404 },
    );
  }

  return NextResponse.json(snapshot);
}
