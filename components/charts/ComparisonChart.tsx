"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { YearlySales } from "@/types/sales";
import { formatCurrency } from "@/lib/utils";

interface ComparisonChartProps {
  allYearsData: Record<number, YearlySales>;
}

const YEAR_COLORS: Record<number, string> = {
  2022: "#f59e0b",
  2023: "#8b5cf6",
  2024: "#3b82f6",
};

export default function ComparisonChart({ allYearsData }: ComparisonChartProps) {
  const months = allYearsData[2024].data.map((d) => d.month);
  const chartData = months.map((month, i) => ({
    month,
    "2022": allYearsData[2022].data[i]?.revenue ?? 0,
    "2023": allYearsData[2023].data[i]?.revenue ?? 0,
    "2024": allYearsData[2024].data[i]?.revenue ?? 0,
  }));

  const axisStyle = { fill: "#64748b", fontSize: 11 };

  return (
    <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5">
      <div className="mb-5">
        <h2 className="text-base font-bold text-white">Year-over-Year Comparison</h2>
        <p className="text-xs text-slate-500 mt-0.5">2022 · 2023 · 2024</p>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis
            tickFormatter={(v) => `$${v / 1000}k`}
            tick={axisStyle}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <Tooltip
            formatter={(value) => formatCurrency(Number(value))}
            contentStyle={{
              background: "#0f172a",
              border: "1px solid #334155",
              borderRadius: "12px",
              color: "#e2e8f0",
              fontSize: 12,
            }}
          />
          <Legend
            formatter={(value) => (
              <span style={{ color: "#94a3b8", fontSize: 11 }}>{value}</span>
            )}
          />
          {[2022, 2023, 2024].map((year) => (
            <Line
              key={year}
              type="monotone"
              dataKey={String(year)}
              stroke={YEAR_COLORS[year]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
