export const OUTPUT_SCHEMA = `OUTPUT FORMAT (STRICT)
Return a valid JSON array of exactly 12 objects, sorted by overall_score descending.
Return only JSON, no extra text.

[
  {
    "rank": 1,
    "name": "BrandName",
    "destiny_number": 8,
    "destiny_calculation": "B(2)+R(2)+A(1)+N(5)+D(4)=14->1+4=5",
    "founder_life_path": 8,
    "launch_life_path": 4,
    "triangle_family": "Family B (Material / Business)",
    "triangle_score": 100,
    "target_number_match": "EXACT MATCH",
    "overall_score": 95,
    "meaning": "One line concept/source explanation.",
    "why_it_works": "One line fit explanation for positioning and personality."
  }
]`;
