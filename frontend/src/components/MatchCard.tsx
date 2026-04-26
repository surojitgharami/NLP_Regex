"use client";
import { ExtractedMatch } from "@/lib/api";

interface Props {
  match: ExtractedMatch;
  index: number;
}

const icons: Record<string, string> = {
  valid:      "✓",
  suspicious: "⚠",
  invalid:    "✕",
};

export default function MatchCard({ match, index }: Props) {
  return (
    <div
      className="result-card group relative flex items-start gap-3 rounded-lg border border-border bg-surface p-3 transition-all duration-300 hover:border-amber/30 hover:bg-[#111620]"
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      {/* Status dot */}
      <div className="mt-1 flex-shrink-0">
        <span className={`inline-block h-2 w-2 rounded-full dot-${match.status}`} />
      </div>

      <div className="min-w-0 flex-1">
        {/* Value */}
        <p className="break-all font-mono text-sm text-textMain">
          {match.value}
        </p>

        {/* Reason (if suspicious / invalid) */}
        {match.reason && (
          <p className="mt-1 font-mono text-xs text-textDim">
            {match.reason}
          </p>
        )}
      </div>

      {/* Status badge */}
      <span
        className={`flex-shrink-0 rounded border px-2 py-0.5 font-mono text-xs font-medium badge-${match.status}`}
      >
        {icons[match.status]} {match.status}
      </span>
    </div>
  );
}
