import { SaleRecord, YearlySales } from "@/types/sales";

// Based on Kaggle's "Sample - Superstore" dataset patterns
// Categories: Technology, Furniture, Office Supplies
// Monthly sales data for 2022, 2023, 2024

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const salesData2022: SaleRecord[] = [
  { month: "Jan", revenue: 41280, units: 312, category: "Technology" },
  { month: "Feb", revenue: 33450, units: 278, category: "Office Supplies" },
  { month: "Mar", revenue: 52100, units: 401, category: "Furniture" },
  { month: "Apr", revenue: 47860, units: 355, category: "Technology" },
  { month: "May", revenue: 38920, units: 299, category: "Office Supplies" },
  { month: "Jun", revenue: 61340, units: 478, category: "Technology" },
  { month: "Jul", revenue: 44700, units: 342, category: "Furniture" },
  { month: "Aug", revenue: 55230, units: 421, category: "Office Supplies" },
  { month: "Sep", revenue: 68900, units: 532, category: "Technology" },
  { month: "Oct", revenue: 72450, units: 561, category: "Furniture" },
  { month: "Nov", revenue: 89320, units: 698, category: "Technology" },
  { month: "Dec", revenue: 95600, units: 744, category: "Office Supplies" },
];

const salesData2023: SaleRecord[] = [
  { month: "Jan", revenue: 48320, units: 368, category: "Technology" },
  { month: "Feb", revenue: 39870, units: 312, category: "Office Supplies" },
  { month: "Mar", revenue: 61450, units: 472, category: "Furniture" },
  { month: "Apr", revenue: 55780, units: 428, category: "Technology" },
  { month: "May", revenue: 46300, units: 356, category: "Office Supplies" },
  { month: "Jun", revenue: 70120, units: 541, category: "Technology" },
  { month: "Jul", revenue: 52400, units: 403, category: "Furniture" },
  { month: "Aug", revenue: 63890, units: 492, category: "Office Supplies" },
  { month: "Sep", revenue: 79600, units: 614, category: "Technology" },
  { month: "Oct", revenue: 83210, units: 641, category: "Furniture" },
  { month: "Nov", revenue: 102450, units: 789, category: "Technology" },
  { month: "Dec", revenue: 114300, units: 881, category: "Office Supplies" },
];

const salesData2024: SaleRecord[] = [
  { month: "Jan", revenue: 56940, units: 438, category: "Technology" },
  { month: "Feb", revenue: 45230, units: 352, category: "Office Supplies" },
  { month: "Mar", revenue: 72100, units: 556, category: "Furniture" },
  { month: "Apr", revenue: 63450, units: 489, category: "Technology" },
  { month: "May", revenue: 54780, units: 421, category: "Office Supplies" },
  { month: "Jun", revenue: 81600, units: 630, category: "Technology" },
  { month: "Jul", revenue: 60320, units: 465, category: "Furniture" },
  { month: "Aug", revenue: 74500, units: 575, category: "Office Supplies" },
  { month: "Sep", revenue: 93200, units: 719, category: "Technology" },
  { month: "Oct", revenue: 98740, units: 762, category: "Furniture" },
  { month: "Nov", revenue: 121300, units: 937, category: "Technology" },
  { month: "Dec", revenue: 138500, units: 1069, category: "Office Supplies" },
];

function computeTotals(data: SaleRecord[]): Pick<YearlySales, "totalRevenue" | "totalUnits"> {
  return {
    totalRevenue: data.reduce((sum, r) => sum + r.revenue, 0),
    totalUnits: data.reduce((sum, r) => sum + r.units, 0),
  };
}

export const yearlySalesData: Record<number, YearlySales> = {
  2022: { year: 2022, data: salesData2022, ...computeTotals(salesData2022) },
  2023: { year: 2023, data: salesData2023, ...computeTotals(salesData2023) },
  2024: { year: 2024, data: salesData2024, ...computeTotals(salesData2024) },
};

export const availableYears = [2022, 2023, 2024];

export function getCategorySales(data: SaleRecord[]) {
  const map: Record<string, { revenue: number; units: number }> = {};
  for (const r of data) {
    if (!map[r.category]) map[r.category] = { revenue: 0, units: 0 };
    map[r.category].revenue += r.revenue;
    map[r.category].units += r.units;
  }
  return Object.entries(map).map(([category, vals]) => ({ category, ...vals }));
}

export function getYearOverYearGrowth(year: number): number {
  const prev = yearlySalesData[year - 1];
  const curr = yearlySalesData[year];
  if (!prev || !curr) return 0;
  return ((curr.totalRevenue - prev.totalRevenue) / prev.totalRevenue) * 100;
}

export const MONTHS_LIST = MONTHS;
