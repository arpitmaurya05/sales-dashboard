"use client";

import { cn } from "@/lib/utils";

interface YearSelectorProps {
  years: number[];
  selected: number;
  onChange: (year: number) => void;
}

export default function YearSelector({ years, selected, onChange }: YearSelectorProps) {
  return (
    <div className="flex items-center gap-1 rounded-xl bg-slate-800/60 p-1 border border-slate-700/50">
      {years.map((year) => (
        <button
          key={year}
          onClick={() => onChange(year)}
          className={cn(
            "px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-150",
            selected === year
              ? "bg-blue-600 text-white shadow shadow-blue-500/25"
              : "text-slate-400 hover:text-white hover:bg-slate-700/50"
          )}
        >
          {year}
        </button>
      ))}
    </div>
  );
}
