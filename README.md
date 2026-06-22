# SalesPulse — Sales Analytics Dashboard

A modern, interactive sales analytics dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Recharts**. Visualizes sales data from a Kaggle-inspired Superstore dataset across 2022, 2023, and 2024.

---

## Features

### Core Dashboard
- **Year Selector** — Switch between 2022, 2023, and 2024 sales data instantly
- **4 Stat Cards** — Total Revenue, Units Sold, Average Monthly Revenue, and Peak Month at a glance
- **Year-over-Year Growth** — Trend indicator showing % growth vs prior year

### Chart Components (Recharts)
| Component | Description |
|---|---|
| RevenueChart | Monthly revenue as Bar, Line, or Pie chart |
| CategoryChart | Horizontal bar chart for Technology / Furniture / Office Supplies |
| ComparisonChart | Multi-line chart overlaying all three years |

### Interactivity
- **Chart Type Toggle** — Switch between Bar / Line / Pie charts live
- **Revenue Threshold Filter** — Drag a slider; months below threshold are visually dimmed
- **Quick Preset Buttons** — One-click threshold presets ($0, $30k, $60k, $90k)
- **Year Summary Panel** — Clickable year cards with relative progress bars

---

## Architecture (Atomic Design)

```
components/
  ui/                     # Atoms and Molecules
    StatCard.tsx
    Sidebar.tsx
    YearSelector.tsx
    ChartTypeSelector.tsx
    ThresholdFilter.tsx
  charts/                 # Organisms
    RevenueChart.tsx
    CategoryChart.tsx
    ComparisonChart.tsx
    SalesTable.tsx

app/
  dashboard/
    layout.tsx            # Shell with sidebar
    page.tsx              # Main page, assembles all organisms
    trends/page.tsx
    products/page.tsx
    reports/page.tsx
    settings/page.tsx

lib/
  salesData.ts            # Dataset and helpers
  utils.ts                # formatCurrency, formatNumber, cn

types/
  sales.ts                # Shared TypeScript interfaces
```

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 15 (App Router) | React framework |
| TypeScript 5 | Type safety |
| Tailwind CSS 4 | Styling |
| Recharts | Chart library |
| Lucide React | Icons |

---

## Setup

### Prerequisites
- Node.js 18.18+

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/sales-dashboard.git
cd sales-dashboard
npm install
npm run dev
```

Open http://localhost:3000 — it redirects automatically to /dashboard.

### Production build

```bash
npm run build
npm start
```

---

## Dataset

Based on the Kaggle Sample Superstore dataset (https://www.kaggle.com/datasets/vivek468/superstore-dataset-final).
Three product categories: Technology, Furniture, Office Supplies.
Monthly data follows realistic seasonality patterns (Q4 surge, Q1 slow period).

---

## Planned Enhancements

- Real API integration via Kaggle API
- CSV export for filtered data
- Framer Motion chart transitions
- Custom date range picker
