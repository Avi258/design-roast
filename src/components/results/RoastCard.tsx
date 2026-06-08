"use client";

import { useRef, useState } from "react";
import { RoastResult } from "@/types";
import { scoreToGrade } from "@/lib/utils";
import { Download, Copy, Check } from "lucide-react";
import { toPng } from "html-to-image";

interface RoastCardProps {
  result: RoastResult;
}

export function RoastCard({ result }: RoastCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copying, setCopying] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const modeLabel: Record<string, string> = {
    mentor: "Mentor Mode",
    "creative-director": "Creative Director Mode",
    roast: "Roast Mode",
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#09090b",
      });
      const link = document.createElement("a");
      link.download = `design-roast-${result.overallScore}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      // fail silently
    } finally {
      setDownloading(false);
    }
  };

  const handleCopy = async () => {
    const text = `Design Roast Score: ${result.overallScore}/100 (${scoreToGrade(result.overallScore)})

Best Compliment:
"${result.bestCompliment}"

Best Roast:
"${result.bestRoast}"

Get your design roasted at designroast.app`;

    try {
      await navigator.clipboard.writeText(text);
      setCopying(true);
      setTimeout(() => setCopying(false), 2000);
    } catch {
      // fail silently
    }
  };

  return (
    <div className="space-y-4">
      {/* The exportable card */}
      <div
        ref={cardRef}
        className="rounded-2xl overflow-hidden"
        style={{ background: "#09090b" }}
      >
        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500 tracking-widest uppercase">
              Design Roast
            </span>
            <span className="text-xs text-zinc-600">
              {modeLabel[result.roastMode]}
            </span>
          </div>

          {/* Score */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span
                className="font-bold tabular-nums"
                style={{
                  fontSize: "4rem",
                  lineHeight: 1,
                  color: result.overallScore >= 80
                    ? "#10b981"
                    : result.overallScore >= 65
                    ? "#f59e0b"
                    : "#f43f5e",
                }}
              >
                {result.overallScore}
              </span>
              <span className="text-zinc-600 text-2xl font-light">/100</span>
            </div>
            <p className="text-zinc-500 text-sm">{scoreToGrade(result.overallScore)}</p>
          </div>

          {/* Divider */}
          <div className="h-px bg-zinc-800" />

          {/* Best compliment */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-zinc-600 uppercase tracking-wider">
              Best Compliment
            </p>
            <p className="text-zinc-300 text-sm leading-relaxed italic">
              &ldquo;{result.bestCompliment}&rdquo;
            </p>
          </div>

          {/* Best roast */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-zinc-600 uppercase tracking-wider">
              Best Roast
            </p>
            <p className="text-zinc-300 text-sm leading-relaxed italic">
              &ldquo;{result.bestRoast}&rdquo;
            </p>
          </div>

          {/* Category mini-scores */}
          <div className="grid grid-cols-4 gap-2">
            {result.categoryScores.slice(0, 8).map((cat) => (
              <div
                key={cat.name}
                className="bg-zinc-900 rounded-lg p-2 text-center"
              >
                <p
                  className="text-base font-bold tabular-nums"
                  style={{
                    color:
                      cat.score >= 80
                        ? "#10b981"
                        : cat.score >= 65
                        ? "#f59e0b"
                        : "#f43f5e",
                  }}
                >
                  {cat.score}
                </p>
                <p className="text-[9px] text-zinc-600 mt-0.5 leading-tight">
                  {cat.name.split(" ")[0]}
                </p>
              </div>
            ))}
          </div>

          {/* Footer */}
          <p className="text-xs text-zinc-700 text-center">
            designroast.app
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex-1 flex items-center justify-center gap-2 bg-zinc-900 text-white text-sm font-medium py-3 rounded-xl hover:bg-zinc-700 transition-colors disabled:opacity-50"
        >
          <Download size={14} />
          {downloading ? "Exporting…" : "Save as Image"}
        </button>
        <button
          onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-2 border border-zinc-200 text-zinc-700 text-sm font-medium py-3 rounded-xl hover:bg-zinc-50 transition-colors"
        >
          {copying ? (
            <>
              <Check size={14} className="text-emerald-500" />
              Copied!
            </>
          ) : (
            <>
              <Copy size={14} />
              Copy Results
            </>
          )}
        </button>
      </div>
    </div>
  );
}
