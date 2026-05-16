import { buildPrompt } from "@/lib/buildPrompt";
import { DESIRED_CARD_COUNT, GEMINI_API_URL } from "@/lib/generate/constants";
import { toBrandCard } from "@/lib/generate/buildCards";
import {
  filterNames,
  makeFallbackName,
  normalizeName,
} from "@/lib/generate/nameFilters";
import { parseGeminiJson } from "@/lib/generate/parseGemini";
import { getGroupNumerology } from "@/lib/numerology";
import { saveResultSnapshot } from "@/lib/resultStore";
import type { GenerateRequest, GenerateResponse } from "@/types";

export async function runGeneration(
  body: GenerateRequest,
  apiKey: string,
): Promise<GenerateResponse> {
  const groupNumerology = getGroupNumerology(body.numerology.founders);
  const requestBody: GenerateRequest = {
    ...body,
    numerology: { ...body.numerology, groupNumerology },
  };
  const prompt = buildPrompt(requestBody);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);

  let geminiRes: Response;
  try {
    geminiRes = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 4096,
          responseMimeType: "application/json",
          thinkingConfig: {
            thinkingBudget: 0,
          },
        },
      }),
    });
  } catch (err: unknown) {
    clearTimeout(timeoutId);
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error(
        "The AI model took too long to respond. Please try again in a moment.",
      );
    }
    throw new Error(
      "Unable to connect to the AI service. Please check your internet connection and try again.",
    );
  } finally {
    clearTimeout(timeoutId);
  }

  // Handle non-OK responses with user-friendly messages
  if (!geminiRes.ok) {
    const status = geminiRes.status;
    if (status === 429) {
      throw new Error(
        "Too many requests. Please wait a moment before trying again.",
      );
    }
    if (status === 503 || status === 502) {
      throw new Error(
        "The AI service is temporarily unavailable. Please try again shortly.",
      );
    }
    if (status === 401 || status === 403) {
      throw new Error(
        "API authentication failed. Please contact support.",
      );
    }
    // Generic server error — don't leak internal details
    throw new Error(
      "Something went wrong while generating names. Please try again.",
    );
  }

  // Safely parse the Gemini response
  let geminiBody: unknown;
  try {
    geminiBody = await geminiRes.json();
  } catch {
    throw new Error(
      "Received an invalid response from the AI service. Please try again.",
    );
  }

  const rawText =
    (geminiBody as Record<string, unknown[]>)?.candidates?.[0] &&
    typeof geminiBody === "object" &&
    geminiBody !== null
      ? ((geminiBody as { candidates?: { content?: { parts?: { text?: string }[] } }[] })
          ?.candidates?.[0]?.content?.parts?.[0]?.text ?? "")
      : "";

  if (!rawText.trim()) {
    throw new Error(
      "The AI returned an empty response. Please try again.",
    );
  }

  let parsed: { brandName: string; tagline: string; whyItFits: string }[];
  try {
    parsed = parseGeminiJson(rawText);
  } catch {
    throw new Error(
      "Could not interpret the AI response. Please try again.",
    );
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error(
      "The AI did not return any brand names. Please try again.",
    );
  }

  const normalized = filterNames(
    parsed.map((item) => ({
      brandName: normalizeName(item?.brandName ?? ""),
      tagline: (item?.tagline ?? "").trim(),
      whyItFits: (item?.whyItFits ?? "").trim(),
    })),
    body,
  );

  const seed =
    body.brandDirection.keywords || body.businessBasics.industry || "Nova";
  const used = new Set(normalized.map((item) => item.brandName.toLowerCase()));
  while (normalized.length < DESIRED_CARD_COUNT) {
    const fallback = makeFallbackName(seed, normalized.length);
    if (used.has(fallback.toLowerCase())) continue;
    used.add(fallback.toLowerCase());
    normalized.push({
      brandName: fallback,
      tagline: `${body.businessBasics.industry} brand with high recall.`,
      whyItFits: "",
    });
  }
  const cards = normalized
    .slice(0, DESIRED_CARD_COUNT)
    .map((item, index) =>
      toBrandCard({
        index,
        name: item.brandName,
        tagline: item.tagline || "Strategic, memorable, and built for growth.",
        whyItFits: item.whyItFits,
        groupNumerology,
      }),
    )
    .sort((a, b) => b.matchPercent - a.matchPercent)
    .map((card, index) => ({ ...card, id: `card-${index + 1}` }));

  const snapshot = await saveResultSnapshot({ cards, groupNumerology });
  return {
    resultId: snapshot.resultId,
    cards: snapshot.cards,
    groupNumerology: snapshot.groupNumerology,
  };
}
