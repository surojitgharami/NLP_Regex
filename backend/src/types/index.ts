// ─── Shared Types ──────────────────────────────────────────────────────────────

export type MatchStatus = "valid" | "suspicious" | "invalid";

export interface ExtractedMatch {
  value: string;
  status: MatchStatus;
  reason?: string; // why it is suspicious / invalid
}

export interface ExtractionResult {
  emails: ExtractedMatch[];
  phones: ExtractedMatch[];
  urls: ExtractedMatch[];
  regexRules: RegexRules;
  errors: string[];
}

export interface RegexRules {
  email: string;
  phone: string;
  url: string;
}

export interface ExtractRequest {
  text: string;
}
