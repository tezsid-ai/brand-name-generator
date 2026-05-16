type ParsedItem = { brandName: string; tagline: string; whyItFits: string };

function stripCodeFences(text: string): string {
  return text
    .replace(/```json/giu, "")
    .replace(/```/gu, "")
    .trim();
}

function extractArrayText(text: string): string {
  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");
  return start >= 0 && end >= start ? text.slice(start, end + 1) : text;
}

function parseTopLevelObjects(text: string): Array<Record<string, unknown>> {
  const objects: Array<Record<string, unknown>> = [];
  let depth = 0;
  let start = -1;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') inString = true;
    else if (char === "{") {
      if (depth === 0) start = i;
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
      if (depth === 0 && start >= 0) {
        try {
          objects.push(
            JSON.parse(text.slice(start, i + 1).replace(/,\s*$/u, "")),
          );
        } catch {}
        start = -1;
      }
    }
  }

  return objects;
}

function readString(item: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = item[key];
    if (typeof value === "string") return value;
  }
  return "";
}

export function parseGeminiJson(rawText: string): ParsedItem[] {
  const cleaned = extractArrayText(stripCodeFences(rawText));
  let parsed: Array<Record<string, unknown>> = [];
  try {
    const maybe = JSON.parse(cleaned);
    parsed = Array.isArray(maybe) ? maybe : [];
  } catch {
    parsed = parseTopLevelObjects(cleaned);
  }

  return parsed.map((item) => ({
    brandName: readString(item, ["brandName", "name", "brand_name"]),
    tagline: readString(item, ["tagline", "meaning", "description"]),
    whyItFits: readString(item, [
      "whyItFits",
      "why_it_fits",
      "whyItWorks",
      "why_it_works",
    ]),
  }));
}
