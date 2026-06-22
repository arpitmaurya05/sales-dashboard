export interface SaleRecord {
  month: string;
  revenue: number;
  units: number;
  category: string;
}

export interface YearlySales {
  year: number;
  data: SaleRecord[];
  totalRevenue: number;
  totalUnits: number;
}

export interface CategorySales {
  category: string;
  revenue: number;
  units: number;
}

export type ChartType = "bar" | "line" | "pie";

export interface FilterState {
  year: number;
  threshold: number;
  chartType: ChartType;
}
