"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, RefreshCw, CheckCircle2 } from "lucide-react";
import { RoastResult } from "@/types";
import { ScoreRing } from "@/components/results/ScoreRing";
import { CategoryScores } from "@/components/results/CategoryScores";
import { PrinciplesAudit } from "@/components/results/PrinciplesAudit";
import { RoastCard } from "@/components/results/RoastCard";
import { IssueCard } from "@/components/results/IssueCard";
import { scoreToGrade } from "@/lib/utils";

const MODE_LABELS: Record<string, string> = {
  mentor: "Mentor Mode",
  "creative-director": "Creative Director Mode",
  roast: "Roast Mode",
};

const DESIGN_TYPE_LABELS: Record<string, string> = {
  website: "Website",
  "mobile-app": "Mobile App",
  poster: "Poster",
  branding: "Branding",
  "social-media": "Social Media",
  presentation: "Presentation",
  packaging: "Packaging",
  other: "Design",
};

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const [result, setResult] = useState<RoastResult | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const id = params.id as string;
    const stored = sessionStorage.getItem(`roast_${id}`);
    if (stored) {
      try {
        setResult(JSON.parse(stored));
      } catch {
        setNotFound(true);
      }
    } else {
      setNotFound(true);
    }
  }, [params.id]);

  if (notFound) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="text-center space-y-4">
          <h1 className="text-xl font-semibold text-zinc-900">
            Results not found
          </h1>
          <p className="text-sm text-zinc-500">
            Results are session-based and expire when you close the tab.
          </p>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-zinc-700 transition-colors"
          >
            Roast another design
          </Link>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-zinc-200 border-t-zinc-900 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-zinc-100 px-6 h-14 flex items-center sticky top-0 bg-white/90 backdrop-blur-sm z-10">
        <div className="max-w-5xl mx-auto w-full flex items-center justify-between">
          <Link
            href="/upload"
            className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            <ArrowLeft size={14} />
            New roast
          </Link>
          <span className="text-sm font-semibold text-zinc-900">
            Design Roast
          </span>
          <Link
            href="/upload"
            className="flex items-center gap-2 text-sm font-medium bg-zinc-900 text-white px-4 py-2 rounded-full hover:bg-zinc-700 transition-colors"
          >
            <RefreshCw size={12} />
            Roast again
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16 space-y-24">
        {/* Hero score section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full">
                {DESIGN_TYPE_LABELS[result.designType]}
              </span>
              <span className="text-xs font-medium bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full">
                {MODE_LABELS[result.roastMode]}
              </span>
            </div>

            <div>
              <h1 className="text-4xl font-bold text-zinc-900 tracking-tight mb-1">
                {scoreToGrade(result.overallScore)}
              </h1>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-md">
                {result.summary}
              </p>
            </div>

            {/* Quote highlights */}
            <div className="space-y-3">
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                <p className="text-xs font-semibold text-emerald-600 mb-1">
                  Best Compliment
                </p>
                <p className="text-sm text-zinc-700 italic">
                  &ldquo;{result.bestCompliment}&rdquo;
                </p>
              </div>
              <div className="bg-zinc-900 rounded-xl p-4">
                <p className="text-xs font-semibold text-zinc-500 mb-1">
                  Best Roast
                </p>
                <p className="text-sm text-zinc-200 italic">
                  &ldquo;{result.bestRoast}&rdquo;
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <ScoreRing score={result.overallScore} size={200} />
          </div>
        </section>

        {/* Category scores */}
        <section>
          <SectionHeader
            label="Category Breakdown"
            title="Eight dimensions scored"
          />
          <CategoryScores scores={result.categoryScores} />
        </section>

        {/* What works */}
        {result.strengths?.length > 0 && (
          <section>
            <SectionHeader
              label="What Works"
              title={`${result.strengths.length} genuine strengths`}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {result.strengths.map((strength, i) => (
                <div
                  key={i}
                  className="border border-zinc-100 rounded-2xl p-6 space-y-2"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                    <h3 className="text-sm font-semibold text-zinc-900">
                      {strength.title}
                    </h3>
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed pl-5">
                    {strength.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Issues */}
        {result.issues?.length > 0 && (
          <section>
            <SectionHeader
              label="What Needs Work"
              title={`${result.issues.length} issues identified`}
            />
            <div className="space-y-4">
              {result.issues.map((issue, i) => (
                <IssueCard key={i} issue={issue} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Principles audit */}
        {result.principlesAudit?.length > 0 && (
          <section>
            <SectionHeader
              label="Full Principles Audit"
              title="17 design principles reviewed"
            />
            <PrinciplesAudit principles={result.principlesAudit} />
          </section>
        )}

        {/* Roast card */}
        <section>
          <SectionHeader
            label="Share Your Roast"
            title="Export your score card"
          />
          <div className="max-w-sm">
            <RoastCard result={result} />
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="text-center py-12 border-t border-zinc-100">
          <p className="text-zinc-400 text-sm mb-6">
            Ready to iterate on the feedback?
          </p>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 bg-zinc-900 text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-zinc-700 transition-colors"
          >
            Roast another design
          </Link>
        </section>
      </main>
    </div>
  );
}

function SectionHeader({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="mb-8">
      <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">
        {label}
      </p>
      <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">{title}</h2>
    </div>
  );
}
