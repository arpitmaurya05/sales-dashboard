"use client";

import { SlidersHorizontal } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface ThresholdFilterProps {
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
}

export default function ThresholdFilter({
  value,
  onChange,
  min = 0,
  max = 150000,
}: ThresholdFilterProps) {
  return (
    <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal size={16} className="text-amber-400" />
        <h3 className="text-sm font-semibold text-slate-200">Revenue Threshold</h3>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between text-xs text-slate-500">
          <span>{formatCurrency(min)}</span>
          <span className="font-semibold text-amber-400">{formatCurrency(value)}</span>
          <span>{formatCurrency(max)}</span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={1000}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1.5 rounded-full appearance-none bg-slate-700 cursor-pointer accent-amber-400"
        />
        <p className="text-xs text-slate-500">
          Months below threshold are dimmed in the chart
        </p>
        <div className="flex gap-2 mt-2">
          {[0, 30000, 60000, 90000].map((preset) => (
            <button
              key={preset}
              onClick={() => onChange(preset)}
              className="flex-1 text-xs py-1 rounded-lg border border-slate-700 text-slate-400 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
            >
              {preset === 0 ? "All" : `$${preset / 1000}k`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
