"use client";

import { SaleRecord } from "@/types/sales";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface SalesTableProps {
  data: SaleRecord[];
  threshold: number;
}

export default function SalesTable({ data, threshold }: SalesTableProps) {
  return (
    <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5">
      <div className="mb-4">
        <h2 className="text-base font-bold text-white">Monthly Breakdown</h2>
        <p className="text-xs text-slate-500 mt-0.5">All months · sorted by revenue</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700/50">
              <th className="text-left py-2 pr-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Month
              </th>
              <th className="text-right py-2 pr-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Revenue
              </th>
              <th className="text-right py-2 pr-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Units
              </th>
              <th className="text-left py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Category
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/30">
            {[...data]
              .sort((a, b) => b.revenue - a.revenue)
              .map((row) => (
                <tr
                  key={row.month}
                  className={cn(
                    "transition-colors hover:bg-slate-700/20",
                    row.revenue < threshold && "opacity-40"
                  )}
                >
                  <td className="py-2.5 pr-4 font-medium text-slate-200">{row.month}</td>
                  <td className="py-2.5 pr-4 text-right font-mono text-sm">
                    <span
                      className={cn(
                        row.revenue >= threshold ? "text-blue-400" : "text-slate-500"
                      )}
                    >
                      {formatCurrency(row.revenue)}
                    </span>
                  </td>
                  <td className="py-2.5 pr-4 text-right text-slate-400 font-mono text-xs">
                    {formatNumber(row.units)}
                  </td>
                  <td className="py-2.5">
                    <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-slate-700/60 text-slate-300">
                      {row.category}
                    </span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
