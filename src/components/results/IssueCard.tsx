import { Issue } from "@/types";
import { AlertCircle, Lightbulb } from "lucide-react";

interface IssueCardProps {
  issue: Issue;
  index: number;
}

export function IssueCard({ issue, index }: IssueCardProps) {
  return (
    <div className="border border-zinc-100 rounded-2xl overflow-hidden">
      <div className="px-6 py-5 border-b border-zinc-100 flex items-start gap-3">
        <span className="text-xs font-mono text-zinc-300 mt-0.5 flex-shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-sm font-semibold text-zinc-900">{issue.title}</h3>
      </div>

      <div className="divide-y divide-zinc-50">
        <div className="px-6 py-4 space-y-1">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">
            The Problem
          </p>
          <p className="text-sm text-zinc-600 leading-relaxed">{issue.problem}</p>
        </div>

        <div className="px-6 py-4 space-y-1">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">
            Why It Matters
          </p>
          <p className="text-sm text-zinc-600 leading-relaxed">{issue.whyItMatters}</p>
        </div>

        <div className="px-6 py-4 space-y-1">
          <div className="flex items-center gap-1.5 mb-1">
            <AlertCircle size={11} className="text-zinc-400" />
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">
              UX Impact
            </p>
          </div>
          <p className="text-sm text-zinc-600 leading-relaxed">{issue.impact}</p>
        </div>

        <div className="px-6 py-4 bg-zinc-50 space-y-1">
          <div className="flex items-center gap-1.5 mb-1">
            <Lightbulb size={11} className="text-emerald-500" />
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">
              Actionable Fix
            </p>
          </div>
          <p className="text-sm text-zinc-700 leading-relaxed font-medium">{issue.fix}</p>
        </div>
      </div>
    </div>
  );
}
