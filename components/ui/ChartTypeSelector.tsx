"use client";

import { BarChart2, LineChart, PieChart } from "lucide-react";
import { ChartType } from "@/types/sales";
import { cn } from "@/lib/utils";

interface ChartTypeSelectorProps {
  selected: ChartType;
  onChange: (type: ChartType) => void;
}

const types: { type: ChartType; label: string; Icon: React.ElementType }[] = [
  { type: "bar", label: "Bar", Icon: BarChart2 },
  { type: "line", label: "Line", Icon: LineChart },
  { type: "pie", label: "Pie", Icon: PieChart },
];

export default function ChartTypeSelector({ selected, onChange }: ChartTypeSelectorProps) {
  return (
    <div className="flex items-center gap-1 rounded-xl bg-slate-800/60 p-1 border border-slate-700/50">
      {types.map(({ type, label, Icon }) => (
        <button
          key={type}
          onClick={() => onChange(type)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150",
            selected === type
              ? "bg-violet-600 text-white shadow shadow-violet-500/25"
              : "text-slate-400 hover:text-white hover:bg-slate-700/50"
          )}
        >
          <Icon size={14} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
