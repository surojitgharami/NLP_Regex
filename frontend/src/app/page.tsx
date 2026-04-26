"use client";

import { useState, useRef } from "react";
import { extractData, ExtractionResult } from "@/lib/api";
import ResultSection from "@/components/ResultSection";
import RegexPanel from "@/components/RegexPanel";

// ── Sample messy text for the demo button ────────────────────────────────────
const SAMPLE_TEXT = `Hey! Reach out to john.doe@company.org or try bad@@broken.com for issues.
Sales team: sales@our-company.co.uk | info@.missinglocal.com

Call us: +1-800-555-1234, or (91) 98765-43210
Old hotline: 1234 (too short), or 123456789012345678 (way too many digits)

Website: https://www.oursite.dev/products?ref=email&src=campaign
Dev server: http://127.0.0.1:8080/api/health
Docs: https://docs.example.com/getting-started#intro
Not a URL: ftp://oldprotocol.net

——
This text also contains random numbers like 2024, item #4582, and $19.99
that should NOT be matched as phone numbers.`;

export default function Home() {
  const [text,    setText]    = useState("");
  const [result,  setResult]  = useState<ExtractionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);
  const [key,     setKey]     = useState(0); // force re-animation on new result
  const resultsRef = useRef<HTMLDivElement>(null);

  const totalFound = result
    ? result.emails.length + result.phones.length + result.urls.length
    : 0;

  async function handleExtract() {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await extractData(text);
      setKey(k => k + 1);
      setResult(data);
      // Scroll to results smoothly
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unexpected error.");
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setText("");
    setResult(null);
    setError(null);
  }

  function handleSample() {
    setText(SAMPLE_TEXT);
    setResult(null);
    setError(null);
  }

  return (
    <main className="relative min-h-screen grid-bg">

      {/* ── Ambient orbs ─────────────────────────────────────────────────── */}
      <div className="orb w-96 h-96 bg-amber/10 top-[-8rem] left-[-6rem]" />
      <div className="orb w-80 h-80 bg-teal/8  bottom-[-6rem] right-[-4rem]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">

        {/* ── Header ───────────────────────────────────────────────────────── */}
        <header className="mb-12 text-center">
          {/* Terminal badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber/20 bg-amber/5 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-amber animate-pulse" />
            <span className="font-mono text-xs text-amber tracking-widest uppercase">
              Regex Forensics Engine v1.0
            </span>
          </div>

          <h1 className="font-syne text-4xl font-800 tracking-tight text-textMain sm:text-5xl">
            Structured{" "}
            <span className="relative inline-block text-amber">
              Data Extractor
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 6" fill="none">
                <path d="M0 3 Q50 0 100 3 Q150 6 200 3" stroke="#F0A500" strokeWidth="1.5" fill="none" strokeDasharray="4 2" />
              </svg>
            </span>
          </h1>

          <p className="mt-4 font-mono text-sm text-textDim max-w-xl mx-auto leading-relaxed">
            Paste any unstructured text. The engine runs regex passes to surface
            emails, phone numbers, and URLs — then validates each match.
          </p>

          {/* Stat chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {[
              { label: "Email regex",  color: "text-teal",   icon: "✉" },
              { label: "Phone regex",  color: "text-amber",  icon: "☎" },
              { label: "URL regex",    color: "text-purple-400", icon: "🔗" },
            ].map(({ label, color, icon }) => (
              <span
                key={label}
                className={`flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs ${color}`}
              >
                <span>{icon}</span> {label}
              </span>
            ))}
          </div>
        </header>

        {/* ── Input area ───────────────────────────────────────────────────── */}
        <section className="mb-8">
          <div className={`rounded-2xl border border-border bg-surface overflow-hidden transition-all duration-500 ${loading ? "scan-container" : ""}`}>
            {loading && <div className="scan-line" />}

            {/* Toolbar */}
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500/70" />
                <div className="h-3 w-3 rounded-full bg-amber/70" />
                <div className="h-3 w-3 rounded-full bg-teal/70" />
              </div>
              <span className="font-mono text-xs text-textDim tracking-wider">
                input.txt
              </span>
              <button
                onClick={handleSample}
                className="font-mono text-xs text-textDim hover:text-amber transition-colors"
              >
                load sample ↓
              </button>
            </div>

            {/* Textarea */}
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder={`Paste messy text here...\n\ne.g.  Contact: alice@work.io  |  +1-800-555-9999  |  https://mysite.com`}
              rows={10}
              className="textarea-glow w-full resize-none bg-transparent px-5 py-4 font-mono text-sm text-textMain placeholder:text-textDim/40 transition-all duration-300"
            />

            {/* Footer bar */}
            <div className="flex items-center justify-between border-t border-border px-5 py-3">
              <span className="font-mono text-xs text-textDim">
                {text.length.toLocaleString()} chars
              </span>
              <span className="font-mono text-xs text-textDim">
                {text.trim().split(/\s+/).filter(Boolean).length} words
              </span>
            </div>
          </div>
        </section>

        {/* ── Action buttons ───────────────────────────────────────────────── */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={handleExtract}
            disabled={loading || !text.trim()}
            className="btn-shimmer relative min-w-[180px] rounded-xl px-8 py-3.5 font-syne text-sm font-700 text-bg tracking-wider uppercase shadow-lg shadow-amber/20 transition-all duration-300 hover:scale-[1.03] hover:shadow-amber/40 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:animate-none disabled:bg-amber"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="inline-block h-4 w-4 rounded-full border-2 border-bg/30 border-t-bg animate-spin" />
                Scanning...
              </span>
            ) : (
              "⚡ Extract Data"
            )}
          </button>

          <button
            onClick={handleReset}
            className="rounded-xl border border-border bg-surface px-6 py-3.5 font-mono text-sm text-textDim transition-all duration-300 hover:border-amber/30 hover:text-textMain"
          >
            ↺ Reset
          </button>
        </div>

        {/* ── Error banner ─────────────────────────────────────────────────── */}
        {error && (
          <div className="mb-8 rounded-xl border border-red-500/30 bg-red-500/8 px-5 py-4 font-mono text-sm text-red-400">
            ✕ {error}
          </div>
        )}

        {/* ── Results ──────────────────────────────────────────────────────── */}
        {result && (
          <div key={key} ref={resultsRef}>

            {/* Summary bar */}
            <div className="mb-8 flex items-center gap-4 rounded-xl border border-teal/20 bg-teal/5 px-5 py-4">
              <span className="font-mono text-2xl font-600 text-teal">{totalFound}</span>
              <div>
                <p className="font-syne text-sm font-700 text-textMain">
                  matches extracted
                </p>
                <p className="font-mono text-xs text-textDim">
                  {result.emails.length} emails · {result.phones.length} phones · {result.urls.length} URLs
                  {result.errors.length > 0 && ` · ${result.errors.join("; ")}`}
                </p>
              </div>
            </div>

            {/* Three columns */}
            <div className="mb-8 grid gap-6 md:grid-cols-3">
              <ResultSection title="Emails"  icon="✉"  matches={result.emails} />
              <ResultSection title="Phones"  icon="☎"  matches={result.phones} />
              <ResultSection title="URLs"    icon="🔗"  matches={result.urls}   />
            </div>

            {/* Regex panel */}
            <RegexPanel rules={result.regexRules} />
          </div>
        )}

        {/* ── About section ─────────────────────────────────────────────────── */}
        <footer className="mt-20 border-t border-border pt-10 text-center">
          <h3 className="font-syne text-sm font-700 uppercase tracking-widest text-textDim mb-4">
            How It Works
          </h3>
          <div className="grid gap-4 sm:grid-cols-3 text-left">
            {[
              { step: "01", title: "Broad regex pass",      desc: "A wide-net pattern captures all possible matches, including borderline ones." },
              { step: "02", title: "Two-layer validation",  desc: "Each match is validated against strict rules to determine valid, suspicious, or invalid status." },
              { step: "03", title: "Structured response",   desc: "Results are deduplicated, classified, and returned as structured JSON with the regex rules exposed." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="rounded-xl border border-border bg-surface p-5">
                <div className="font-mono text-xs text-amber mb-2">{step}</div>
                <h4 className="font-syne text-sm font-700 text-textMain mb-1">{title}</h4>
                <p className="font-mono text-xs text-textDim leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 font-mono text-xs text-textDim/50">
            Structured Data Extractor · College Assignment · {new Date().getFullYear()}
          </p>
        </footer>

      </div>
    </main>
  );
}
