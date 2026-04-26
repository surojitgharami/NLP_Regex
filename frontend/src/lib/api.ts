export type MatchStatus = "valid" | "suspicious" | "invalid";

export interface ExtractedMatch {
  value: string;
  status: MatchStatus;
  reason?: string;
}

export interface ExtractionResult {
  emails: ExtractedMatch[];
  phones: ExtractedMatch[];
  urls:   ExtractedMatch[];
  regexRules: { email: string; phone: string; url: string };
  errors: string[];
}

export async function extractData(text: string): Promise<ExtractionResult> {
  const res = await fetch("http://localhost:4000/api/extract", {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ text }),
  });
  if (!res.ok) {
    const body = await res.json();
    throw new Error(body?.errors?.[0] ?? "Server error");
  }
  return res.json();
}
