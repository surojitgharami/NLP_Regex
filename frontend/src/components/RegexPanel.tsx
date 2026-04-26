"use client";
import { useState } from "react";

interface Props {
  rules: { email: string; phone: string; url: string };
}

const labels: Record<string, string> = {
  email: "Email Pattern",
  phone: "Phone Pattern",
  url:   "URL Pattern",
};

export default function RegexPanel({ rules }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden transition-all duration-300">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-[#111620]"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-amber text-sm">⌥</span>
          <span className="font-syne text-xs font-600 uppercase tracking-widest text-textDim">
            Regex Rules Used
          </span>
        </div>
        <span
          className="font-mono text-textDim text-xs transition-transform duration-300"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          ▾
        </span>
      </button>

      {open && (
        <div className="border-t border-border px-5 pb-5 pt-4 flex flex-col gap-4">
          {Object.entries(rules).map(([key, pattern]) => (
            <div key={key}>
              <p className="mb-1.5 font-mono text-xs text-textDim uppercase tracking-wider">
                {labels[key]}
              </p>
              <div className="rounded-lg bg-bg border border-border px-4 py-3 font-mono text-xs text-amber break-all leading-relaxed">
                /{pattern}/g
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
