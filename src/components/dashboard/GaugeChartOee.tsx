"use client";

import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useTheme } from "next-themes";

const ApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

function getOeeColor(value: number) {
  if (value < 60) {
    return { from: "#ef4444", to: "#fca5a5" }; // red
  }
  if (value < 80) {
    return { from: "#facc15", to: "#fde047" }; // yellow
  }
  return { from: "#22c55e", to: "#86efac" }; // green
}

export function GaugeChartOee({
  title,
  value,
  bgColor,
  previousValue,
  trendSeries,
}: {
  title: string;
  trendSeries: number[];
  previousValue: number;
  value: number;
  bgColor: string;
}) {
  const gaugeSeries = [value];
  const color = getOeeColor(value);
  const { theme } = useTheme();
  const gaugeOptions: ApexCharts.ApexOptions = {
    chart: {
      type: "radialBar",
    },
    colors: [color.from], // 🔥 warna utama
    plotOptions: {
      radialBar: {
        hollow: {
          size: "60%",
          background: bgColor,
        },
        dataLabels: {
          name: {
            show: false,
          },
          value: {
            offsetY: 7,
            color: theme === "dark" ? "#fff" : "#333",
            fontSize: "18px",
            formatter: (val) => `${Math.round(val)}%`,
          },
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        gradientToColors: [color.to], // 🔥 warna ujung
        stops: [0, 100],
      },
    },
    stroke: {
      lineCap: "round",
    },
  };

  const trendOptions: ApexCharts.ApexOptions = {
    chart: {
      type: "area",
      toolbar: {
        show: false,
      },
      sparkline: {
        enabled: true, // 🔥 super clean
      },
    },
    tooltip: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    dataLabels: {
      enabled: false,
    },
    series: [
      {
        name: "Series 1",
        data: trendSeries,
      },
    ],
  };

  return (
    <Card className="rounded-xl border border-border/50 bg-card shadow-sm gap-0 py-2">
      <CardHeader className="gap-0">
        <CardTitle className="text-sm font-medium text-muted-foreground tracking-wide">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="px-4">
        <div className="flex justify-center">
          <ApexChart
            options={gaugeOptions}
            series={gaugeSeries}
            type="radialBar"
            height={200}
          />
        </div>

        <ApexChart
          options={trendOptions}
          series={trendOptions.series}
          type="area"
          height={60}
        />

        <div className="my-2 h-px w-full bg-border/50" />

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Previous Period</span>
          <span className="text-sm font-semibold text-foreground">
            {previousValue}%
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
