"use client";

import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function QuantityDetails() {
  const totalQty = 850;
  const targetQty = 1000;
  const totalOk = 780;
  const totalNg = 70;

  const series = [
    {
      name: "OK",
      data: [120, 135, 140, 150, 160, 175],
    },
    {
      name: "NG",
      data: [10, 15, 12, 18, 10, 5],
    },
  ];

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      labels: {
        colors: "var(--muted-foreground)",
      },
    },
    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      labels: {
        style: {
          colors: "var(--muted-foreground)",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "var(--muted-foreground)",
        },
      },
    },
    colors: ["#22c55e", "#ef4444"],
    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 0.4,
        opacityTo: 0.05,
      },
    },
    grid: {
      borderColor: "var(--border)",
      strokeDashArray: 4,
    },
    tooltip: {
      theme: "dark",
    },
  };

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm h-full flex flex-col">
      {/* Header */}
      <h3 className="text-sm font-semibold text-foreground mb-3">
        Quantity Details
      </h3>

      {/* KPI */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <Kpi label="Target Qty" value={targetQty} />
        <Kpi label="Total Qty" value={totalQty} />
        <Kpi label="Total OK" value={totalOk} color="text-emerald-500" />
        <Kpi label="Total NG" value={totalNg} color="text-red-500" />
      </div>

      {/* Chart */}
      <div className="flex-1">
        <Chart options={options} series={series} type="area" height="100%" />
      </div>
    </div>
  );
}

function Kpi({
  label,
  value,
  color = "text-foreground",
}: {
  label: string;
  value: number;
  color?: string;
}) {
  return (
    <div className="rounded-lg bg-muted/40 px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`text-lg font-semibold ${color}`}>{value}</p>
    </div>
  );
}
