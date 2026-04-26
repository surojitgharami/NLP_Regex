import { ExtractedMatch, RegexRules } from "../types";

// ─── Regex Patterns ────────────────────────────────────────────────────────────
//
// These are intentionally broad first-pass patterns so we can catch suspicious
// or malformed matches and report them, rather than silently ignoring them.

/**
 * Broad email pattern – catches valid and borderline addresses.
 * Requires: local-part @ domain . tld
 */
const EMAIL_REGEX =
  /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g;

/**
 * Phone pattern – matches common formats:
 *   +1-800-555-5555  |  (555) 555-5555  |  555.555.5555  |  5555555555
 * Also catches short/long sequences so we can flag them as suspicious.
 */
const PHONE_REGEX =
  /(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{2,4}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{3,5}/g;

/**
 * URL pattern – requires http:// or https:// to avoid false positives on
 * plain domain mentions.
 */
const URL_REGEX =
  /https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z]{2,6}\b(?:[-a-zA-Z0-9@:%_+.~#?&/=]*)/g;

/** Exported so the frontend can display which rules were used. */
export const REGEX_RULES: RegexRules = {
  email: EMAIL_REGEX.source,
  phone: PHONE_REGEX.source,
  url: URL_REGEX.source,
};

// ─── Deduplication ────────────────────────────────────────────────────────────

function deduplicate(values: string[]): string[] {
  return [...new Set(values.map((v) => v.trim()))];
}

// ─── Email Validation ─────────────────────────────────────────────────────────

/**
 * Strict RFC-5321-inspired check applied after the broad regex pass.
 * Flags common issues so students can see multi-layer validation.
 */
function validateEmail(email: string): ExtractedMatch {
  // Must have exactly one @
  const atCount = (email.match(/@/g) || []).length;
  if (atCount !== 1) {
    return { value: email, status: "invalid", reason: "Multiple '@' symbols" };
  }

  const [local, domain] = email.split("@");

  // Local part rules
  if (local.length === 0) {
    return { value: email, status: "invalid", reason: "Empty local part before '@'" };
  }
  if (local.startsWith(".") || local.endsWith(".")) {
    return { value: email, status: "suspicious", reason: "Local part starts or ends with a dot" };
  }
  if (local.includes("..")) {
    return { value: email, status: "suspicious", reason: "Consecutive dots in local part" };
  }

  // Domain rules
  if (!domain || !domain.includes(".")) {
    return { value: email, status: "invalid", reason: "Domain has no TLD" };
  }
  const tld = domain.split(".").pop() ?? "";
  if (tld.length < 2) {
    return { value: email, status: "invalid", reason: `TLD '${tld}' is too short` };
  }
  if (domain.startsWith("-") || domain.endsWith("-")) {
    return { value: email, status: "suspicious", reason: "Domain starts or ends with a hyphen" };
  }

  return { value: email, status: "valid" };
}

// ─── Phone Validation ─────────────────────────────────────────────────────────

function validatePhone(phone: string): ExtractedMatch {
  // Strip all non-digit characters to count digits
  const digits = phone.replace(/\D/g, "");

  if (digits.length < 7) {
    return { value: phone, status: "invalid", reason: `Too few digits (${digits.length}), minimum is 7` };
  }
  if (digits.length > 15) {
    return { value: phone, status: "invalid", reason: `Too many digits (${digits.length}), maximum is 15 (E.164)` };
  }
  if (digits.length === 7 || digits.length === 8) {
    return { value: phone, status: "suspicious", reason: "Local number only – no area code detected" };
  }

  return { value: phone, status: "valid" };
}

// ─── URL Validation ───────────────────────────────────────────────────────────

function validateUrl(url: string): ExtractedMatch {
  try {
    const parsed = new URL(url);

    // Flag non-http(s) protocols (shouldn't occur with our regex, but safety first)
    if (!["http:", "https:"].includes(parsed.protocol)) {
      return { value: url, status: "suspicious", reason: `Non-HTTP protocol: ${parsed.protocol}` };
    }

    // Flag localhost / loopback – not useful in a public-facing context
    if (
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname.endsWith(".local")
    ) {
      return { value: url, status: "suspicious", reason: "Points to localhost or local network" };
    }

    // Flag raw IP addresses
    const ipPattern = /^\d{1,3}(\.\d{1,3}){3}$/;
    if (ipPattern.test(parsed.hostname)) {
      return { value: url, status: "suspicious", reason: "URL uses a raw IP address instead of a domain name" };
    }

    return { value: url, status: "valid" };
  } catch {
    return { value: url, status: "invalid", reason: "Could not be parsed as a valid URL" };
  }
}

// ─── Main Extractor ───────────────────────────────────────────────────────────

export function extractAll(text: string): {
  emails: ExtractedMatch[];
  phones: ExtractedMatch[];
  urls: ExtractedMatch[];
} {
  // --- Emails ---
  const rawEmails = deduplicate(text.match(EMAIL_REGEX) ?? []);
  const emails = rawEmails.map(validateEmail);

  // --- URLs (extract before phones so URL digits don't bleed into phone matches) ---
  const rawUrls = deduplicate(text.match(URL_REGEX) ?? []);
  const urls = rawUrls.map(validateUrl);

  // --- Phones ---
  // Remove URL matches from the text first to avoid port numbers being matched as phones
  const textWithoutUrls = text.replace(URL_REGEX, " ");
  const rawPhones = deduplicate(textWithoutUrls.match(PHONE_REGEX) ?? []);
  const phones = rawPhones.map(validatePhone);

  return { emails, phones, urls };
}
