"use client";

import { useEffect, useState } from "react";
import { CategoryScore } from "@/types";
import { cn } from "@/lib/utils";

interface CategoryScoresProps {
  scores: CategoryScore[];
}

function ScoreBar({ score, delay }: { score: number; delay: number }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(score), 400 + delay);
    return () => clearTimeout(timer);
  }, [score, delay]);

  const color =
    score >= 80
      ? "bg-emerald-500"
      : score >= 65
      ? "bg-amber-400"
      : "bg-rose-400";

  return (
    <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
      <div
        className={cn("h-full rounded-full transition-all duration-700 ease-out", color)}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

export function CategoryScores({ scores }: CategoryScoresProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {scores.map((cat, i) => (
        <div key={cat.name} className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-700">{cat.name}</span>
            <span
              className={cn(
                "text-sm font-semibold tabular-nums",
                cat.score >= 80
                  ? "text-emerald-600"
                  : cat.score >= 65
                  ? "text-amber-600"
                  : "text-rose-500"
              )}
            >
              {cat.score}
            </span>
          </div>
          <ScoreBar score={cat.score} delay={i * 60} />
          <p className="text-xs text-zinc-400 leading-relaxed">{cat.observation}</p>
        </div>
      ))}
    </div>
  );
}
