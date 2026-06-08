"use client";

import { DesignPrincipleAudit } from "@/types";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface PrinciplesAuditProps {
  principles: DesignPrincipleAudit[];
}

function PrincipleRow({ principle }: { principle: DesignPrincipleAudit }) {
  const [expanded, setExpanded] = useState(false);

  const scoreColor =
    principle.score >= 80
      ? "text-emerald-600 bg-emerald-50"
      : principle.score >= 65
      ? "text-amber-600 bg-amber-50"
      : "text-rose-500 bg-rose-50";

  const barColor =
    principle.score >= 80
      ? "bg-emerald-500"
      : principle.score >= 65
      ? "bg-amber-400"
      : "bg-rose-400";

  return (
    <div className="border-b border-zinc-100 last:border-0">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-4 py-4 text-left hover:bg-zinc-50 transition-colors px-2 -mx-2 rounded-lg"
        aria-expanded={expanded}
      >
        <span className="text-sm font-medium text-zinc-700 w-44 flex-shrink-0">
          {principle.principle}
        </span>
        <div className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
          <div
            className={cn("h-full rounded-full", barColor)}
            style={{ width: `${principle.score}%` }}
          />
        </div>
        <span
          className={cn(
            "text-xs font-semibold tabular-nums px-2 py-0.5 rounded-full w-10 text-center flex-shrink-0",
            scoreColor
          )}
        >
          {principle.score}
        </span>
        <ChevronDown
          size={14}
          className={cn(
            "text-zinc-400 flex-shrink-0 transition-transform",
            expanded && "rotate-180"
          )}
        />
      </button>

      {expanded && (
        <div className="pb-4 px-2 -mx-2 space-y-3">
          <div className="bg-zinc-50 rounded-xl p-4 space-y-2">
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Observation
            </p>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {principle.observation}
            </p>
          </div>
          <div className="bg-zinc-50 rounded-xl p-4 space-y-2">
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Recommendation
            </p>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {principle.recommendation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function PrinciplesAudit({ principles }: PrinciplesAuditProps) {
  const avg = Math.round(
    principles.reduce((sum, p) => sum + p.score, 0) / principles.length
  );

  return (
    <div>
      <div className="flex items-baseline justify-between mb-6">
        <p className="text-xs text-zinc-400">
          Click any principle to expand observations and recommendations
        </p>
        <span className="text-xs font-medium text-zinc-400">
          Avg: <span className="text-zinc-700">{avg}</span>
        </span>
      </div>
      <div>
        {principles.map((principle) => (
          <PrincipleRow key={principle.principle} principle={principle} />
        ))}
      </div>
    </div>
  );
}
