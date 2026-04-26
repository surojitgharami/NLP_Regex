"use client";
import { ExtractedMatch } from "@/lib/api";
import MatchCard from "./MatchCard";

interface Props {
  title:   string;
  icon:    string;
  matches: ExtractedMatch[];
  accent?: string;
}

export default function ResultSection({ title, icon, matches }: Props) {
  const validCount      = matches.filter(m => m.status === "valid").length;
  const suspiciousCount = matches.filter(m => m.status === "suspicious").length;
  const invalidCount    = matches.filter(m => m.status === "invalid").length;

  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{icon}</span>
            <h2 className="font-syne text-sm font-700 uppercase tracking-widest text-amber">
              {title}
            </h2>
          </div>
          <span className="font-mono text-xs text-textDim">
            {matches.length} found
          </span>
        </div>
        <div className="category-line w-full" />
      </div>

      {/* Stats row */}
      {matches.length > 0 && (
        <div className="flex gap-3 font-mono text-xs">
          {validCount > 0 && (
            <span className="flex items-center gap-1 text-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              {validCount} valid
            </span>
          )}
          {suspiciousCount > 0 && (
            <span className="flex items-center gap-1 text-amber">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              {suspiciousCount} suspicious
            </span>
          )}
          {invalidCount > 0 && (
            <span className="flex items-center gap-1 text-red-400">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              {invalidCount} invalid
            </span>
          )}
        </div>
      )}

      {/* Cards */}
      <div className="flex flex-col gap-2">
        {matches.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border py-6 text-center font-mono text-xs text-textDim">
            — no matches —
          </div>
        ) : (
          matches.map((m, i) => <MatchCard key={i} match={m} index={i} />)
        )}
      </div>
    </div>
  );
}
