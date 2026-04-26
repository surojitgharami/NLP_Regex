import { Router, Request, Response } from "express";
import { extractAll, REGEX_RULES } from "../utils/extractor";
import { ExtractRequest, ExtractionResult } from "../types";

const router = Router();

// ─── POST /api/extract ────────────────────────────────────────────────────────

router.post("/extract", (req: Request, res: Response) => {
  const { text } = req.body as ExtractRequest;
  const errors: string[] = [];

  // ── Input validation ──────────────────────────────────────────────────────
  if (text === undefined || text === null) {
    return res.status(400).json({
      emails: [],
      phones: [],
      urls: [],
      regexRules: REGEX_RULES,
      errors: ["Request body must include a 'text' field."],
    } satisfies ExtractionResult);
  }

  if (typeof text !== "string") {
    return res.status(400).json({
      emails: [],
      phones: [],
      urls: [],
      regexRules: REGEX_RULES,
      errors: ["The 'text' field must be a string."],
    } satisfies ExtractionResult);
  }

  const trimmed = text.trim();

  if (trimmed.length === 0) {
    return res.status(400).json({
      emails: [],
      phones: [],
      urls: [],
      regexRules: REGEX_RULES,
      errors: ["Input text cannot be empty."],
    } satisfies ExtractionResult);
  }

  if (trimmed.length > 50_000) {
    errors.push("Input was truncated to 50,000 characters.");
  }

  // ── Extraction ────────────────────────────────────────────────────────────
  const safeText = trimmed.slice(0, 50_000);
  const { emails, phones, urls } = extractAll(safeText);

  const result: ExtractionResult = {
    emails,
    phones,
    urls,
    regexRules: REGEX_RULES,
    errors,
  };

  return res.status(200).json(result);
});

export default router;
