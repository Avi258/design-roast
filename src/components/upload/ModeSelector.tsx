"use client";

import { RoastMode, ROAST_MODES } from "@/types";
import { cn } from "@/lib/utils";

interface ModeSelectorProps {
  value: RoastMode;
  onChange: (mode: RoastMode) => void;
}

export function ModeSelector({ value, onChange }: ModeSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-2 p-1 bg-zinc-100 rounded-xl">
      {ROAST_MODES.map((mode) => (
        <button
          key={mode.value}
          type="button"
          onClick={() => onChange(mode.value)}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 px-2 py-3 rounded-lg text-center transition-all duration-200",
            value === mode.value
              ? "bg-white shadow-sm text-zinc-900"
              : "text-zinc-500 hover:text-zinc-700"
          )}
        >
          <span className="text-xs font-semibold">{mode.label}</span>
          <span className="text-[10px] text-zinc-400 hidden sm:block">
            {mode.description}
          </span>
        </button>
      ))}
    </div>
  );
}
