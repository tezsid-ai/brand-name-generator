export const maxDuration = 60;

import { type NextRequest, NextResponse } from "next/server";
import { runGeneration } from "@/lib/generate/runGeneration";
import { validateGenerateRequest } from "@/lib/generate/validateRequest";
import type { GenerateRequest } from "@/types";

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key not configured. Please contact support." },
        { status: 500 },
      );
    }

    let body: GenerateRequest;
    try {
      body = (await req.json()) as GenerateRequest;
    } catch {
      return NextResponse.json(
        { error: "Invalid request data. Please refresh and try again." },
        { status: 400 },
      );
    }

    const validationError = validateGenerateRequest(body);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const response = await runGeneration(body, apiKey);

    // Validate response structure before returning
    if (!response?.resultId || !Array.isArray(response?.cards)) {
      return NextResponse.json(
        { error: "Something went wrong while generating names. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json(response);
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while generating names.";
    console.error("Generate route error:", error);
    return NextResponse.json(
      { error: message },
      { status: 500 },
    );
  }
}
