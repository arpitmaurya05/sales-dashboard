"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  trend?: number;
  icon?: ReactNode;
  accent?: "blue" | "emerald" | "violet" | "amber";
}

const accentStyles = {
  blue: "from-blue-500/10 to-blue-600/5 border-blue-500/20",
  emerald: "from-emerald-500/10 to-emerald-600/5 border-emerald-500/20",
  violet: "from-violet-500/10 to-violet-600/5 border-violet-500/20",
  amber: "from-amber-500/10 to-amber-600/5 border-amber-500/20",
};

const iconAccent = {
  blue: "text-blue-400 bg-blue-500/10",
  emerald: "text-emerald-400 bg-emerald-500/10",
  violet: "text-violet-400 bg-violet-500/10",
  amber: "text-amber-400 bg-amber-500/10",
};

export default function StatCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  accent = "blue",
}: StatCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border bg-gradient-to-br p-6 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-black/20",
        accentStyles[accent]
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-400 truncate">{title}</p>
          <p className="mt-1 text-2xl font-bold text-white tracking-tight">{value}</p>
          {subtitle && (
            <p className="mt-1 text-xs text-slate-500 truncate">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className={cn("rounded-xl p-2.5 shrink-0", iconAccent[accent])}>
            {icon}
          </div>
        )}
      </div>
      {trend !== undefined && (
        <div className="mt-3 flex items-center gap-1">
          <span
            className={cn(
              "text-xs font-semibold",
              trend >= 0 ? "text-emerald-400" : "text-red-400"
            )}
          >
            {trend >= 0 ? "▲" : "▼"} {Math.abs(trend).toFixed(1)}%
          </span>
          <span className="text-xs text-slate-500">vs previous year</span>
        </div>
      )}
    </div>
  );
}
