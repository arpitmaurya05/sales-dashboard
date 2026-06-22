"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { CategorySales } from "@/types/sales";
import { formatCurrency } from "@/lib/utils";

interface CategoryChartProps {
  data: CategorySales[];
}

const CATEGORY_COLORS: Record<string, string> = {
  Technology: "#3b82f6",
  Furniture: "#8b5cf6",
  "Office Supplies": "#10b981",
};

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-slate-700 bg-slate-900/95 p-3 shadow-xl">
        <p className="text-sm font-semibold text-slate-200 mb-1">{label}</p>
        <p className="text-xs text-slate-400">
          Revenue:{" "}
          <span className="font-semibold text-white">
            {formatCurrency(payload[0].value)}
          </span>
        </p>
      </div>
    );
  }
  return null;
};

export default function CategoryChart({ data }: CategoryChartProps) {
  const axisStyle = { fill: "#64748b", fontSize: 11 };

  return (
    <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5">
      <div className="mb-5">
        <h2 className="text-base font-bold text-white">Revenue by Category</h2>
        <p className="text-xs text-slate-500 mt-0.5">Annual breakdown</p>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barSize={40} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
          <XAxis
            type="number"
            tickFormatter={(v) => `$${v / 1000}k`}
            tick={axisStyle}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="category"
            tick={axisStyle}
            axisLine={false}
            tickLine={false}
            width={95}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "#ffffff05" }} />
          <Bar dataKey="revenue" radius={[0, 6, 6, 0]}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={CATEGORY_COLORS[entry.category] ?? "#3b82f6"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {data.map((d) => (
          <div
            key={d.category}
            className="rounded-xl bg-slate-900/50 p-3 text-center border border-slate-700/30"
          >
            <div
              className="w-2 h-2 rounded-full mx-auto mb-1.5"
              style={{ background: CATEGORY_COLORS[d.category] }}
            />
            <p className="text-xs text-slate-400 mb-0.5 truncate">{d.category}</p>
            <p className="text-xs font-bold text-white">{formatCurrency(d.revenue)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
