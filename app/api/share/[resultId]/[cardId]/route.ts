import { type NextRequest, NextResponse } from "next/server";
import { getResultSnapshot } from "@/lib/resultStore";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ resultId: string; cardId: string }> },
): Promise<NextResponse> {
  const { resultId, cardId } = await context.params;
  const snapshot = await getResultSnapshot(resultId);

  if (!snapshot) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const card = snapshot.cards.find((c) => c.id === cardId);

  if (!card) {
    return NextResponse.json({ error: "Card not found" }, { status: 404 });
  }

  return NextResponse.json(card, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
