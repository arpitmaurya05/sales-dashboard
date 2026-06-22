"use client";

import { useState } from "react";
import { TrendingUp, DollarSign, ShoppingCart, Calendar } from "lucide-react";
import { ChartType } from "@/types/sales";
import {
  yearlySalesData,
  availableYears,
  getCategorySales,
  getYearOverYearGrowth,
} from "@/lib/salesData";
import { formatCurrency, formatNumber } from "@/lib/utils";

import StatCard from "@/components/ui/StatCard";
import YearSelector from "@/components/ui/YearSelector";
import ChartTypeSelector from "@/components/ui/ChartTypeSelector";
import ThresholdFilter from "@/components/ui/ThresholdFilter";
import RevenueChart from "@/components/charts/RevenueChart";
import CategoryChart from "@/components/charts/CategoryChart";
import ComparisonChart from "@/components/charts/ComparisonChart";
import SalesTable from "@/components/charts/SalesTable";

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState<number>(0);

  const currentData = yearlySalesData[selectedYear];
  const categoryData = getCategorySales(currentData.data);
  const growth = getYearOverYearGrowth(selectedYear);
  const avgMonthly = currentData.totalRevenue / 12;
  const peakMonth = [...currentData.data].sort((a, b) => b.revenue - a.revenue)[0];

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Sales Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Superstore dataset · 2022–2024 analysis
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <YearSelector
            years={availableYears}
            selected={selectedYear}
            onChange={setSelectedYear}
          />
          <ChartTypeSelector selected={chartType} onChange={setChartType} />
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(currentData.totalRevenue)}
          subtitle={`${selectedYear} full year`}
          trend={selectedYear > 2022 ? growth : undefined}
          icon={<DollarSign size={18} />}
          accent="blue"
        />
        <StatCard
          title="Units Sold"
          value={formatNumber(currentData.totalUnits)}
          subtitle="Total units"
          icon={<ShoppingCart size={18} />}
          accent="emerald"
        />
        <StatCard
          title="Avg Monthly"
          value={formatCurrency(avgMonthly)}
          subtitle="Per month average"
          icon={<TrendingUp size={18} />}
          accent="violet"
        />
        <StatCard
          title="Peak Month"
          value={peakMonth.month}
          subtitle={formatCurrency(peakMonth.revenue)}
          icon={<Calendar size={18} />}
          accent="amber"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <RevenueChart
            data={currentData.data}
            chartType={chartType}
            threshold={threshold}
            year={selectedYear}
          />
        </div>
        <div>
          <CategoryChart data={categoryData} />
        </div>
      </div>

      {/* Comparison + Filter + Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <ComparisonChart allYearsData={yearlySalesData} />
          <SalesTable data={currentData.data} threshold={threshold} />
        </div>
        <div className="space-y-4">
          <ThresholdFilter value={threshold} onChange={setThreshold} />
          {/* Quick summary */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5 space-y-3">
            <h3 className="text-sm font-semibold text-slate-200">Year Summary</h3>
            {availableYears.map((year) => {
              const d = yearlySalesData[year];
              const g = getYearOverYearGrowth(year);
              return (
                <div
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`cursor-pointer rounded-xl p-3 border transition-all ${
                    selectedYear === year
                      ? "border-blue-500/40 bg-blue-500/10"
                      : "border-slate-700/30 hover:border-slate-600/50 hover:bg-slate-700/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">{year}</span>
                    {year > 2022 && (
                      <span
                        className={`text-xs font-semibold ${
                          g >= 0 ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {g >= 0 ? "+" : ""}
                        {g.toFixed(1)}%
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {formatCurrency(d.totalRevenue)}
                  </p>
                  {/* Progress bar relative to 2024 */}
                  <div className="mt-2 h-1 rounded-full bg-slate-700">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{
                        width: `${(d.totalRevenue / yearlySalesData[2024].totalRevenue) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
