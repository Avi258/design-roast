"use client";

import { useEffect, useState } from "react";

const ANALYSIS_STATES = [
  "Reviewing visual hierarchy",
  "Evaluating typography",
  "Checking spacing & rhythm",
  "Analyzing color system",
  "Reviewing contrast ratios",
  "Checking accessibility",
  "Evaluating visual balance",
  "Assessing brand communication",
  "Auditing information architecture",
  "Generating recommendations",
];

export function AnalyzingState() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % ANALYSIS_STATES.length);
        setVisible(true);
      }, 300);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center space-y-12 px-6">
        {/* Animated rings */}
        <div className="relative w-24 h-24 mx-auto">
          <div className="absolute inset-0 rounded-full border-2 border-zinc-100 animate-ping" style={{ animationDuration: "2s" }} />
          <div className="absolute inset-2 rounded-full border-2 border-zinc-200 animate-ping" style={{ animationDuration: "2s", animationDelay: "0.3s" }} />
          <div className="absolute inset-4 rounded-full border border-zinc-300 animate-ping" style={{ animationDuration: "2s", animationDelay: "0.6s" }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 8h12M8 2l6 6-6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Status text */}
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-zinc-900">
            Roasting your design
          </h2>
          <div className="h-6 flex items-center justify-center">
            <p
              className={`text-sm text-zinc-400 transition-all duration-300 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
              }`}
            >
              {ANALYSIS_STATES[currentIndex]}
            </p>
          </div>
        </div>

        {/* Skeleton preview */}
        <div className="w-80 space-y-3 mx-auto">
          <div className="h-2 bg-zinc-100 rounded-full animate-pulse" />
          <div className="h-2 bg-zinc-100 rounded-full animate-pulse w-4/5" />
          <div className="h-2 bg-zinc-100 rounded-full animate-pulse w-3/5" />
          <div className="mt-4 grid grid-cols-4 gap-2">
            {[85, 72, 90, 68].map((_, i) => (
              <div
                key={i}
                className="h-8 bg-zinc-100 rounded-lg animate-pulse"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>

        <p className="text-xs text-zinc-300">This usually takes 20–40 seconds</p>
      </div>
    </div>
  );
}
