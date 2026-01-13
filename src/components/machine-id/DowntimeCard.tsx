"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const statusColor: Record<string, string> = {
  Running: "#10b981",
  Idle: "#f59e0b",
  Stop: "#ef4444",
};

type MachineEvent = {
  status: "Running" | "Idle" | "Stop";
  start: string; // ISO
  end: string; // ISO
};

export default function MachineActivityCard() {
  const [date, setDate] = useState("2026-01-13");

  const events: MachineEvent[] = [
    { status: "Running", start: "2026-01-13T08:00", end: "2026-01-13T10:00" },
    { status: "Idle", start: "2026-01-13T10:00", end: "2026-01-13T10:45" },
    { status: "Running", start: "2026-01-13T10:45", end: "2026-01-13T13:00" },
    { status: "Stop", start: "2026-01-13T13:00", end: "2026-01-13T13:30" },
    { status: "Running", start: "2026-01-13T13:30", end: "2026-01-13T16:00" },
  ];

  const series = [
    {
      data: events.map((e) => ({
        x: e.status,
        y: [new Date(e.start).getTime(), new Date(e.end).getTime()],
        fillColor: statusColor[e.status],
      })),
    },
  ];

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: "rangeBar",
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: "60%",
        borderRadius: 4,
      },
    },
    xaxis: {
      type: "datetime",
      labels: { style: { colors: "#94a3b8" } },
    },
    yaxis: {
      labels: { style: { colors: "#94a3b8" } },
    },
    grid: {
      borderColor: "rgba(255,255,255,0.06)",
    },
    tooltip: {
      theme: "dark",
    },
  };

  return (
    <div className="h-full rounded-xl border border-border bg-card p-4 shadow-sm flex flex-col gap-4">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Machine Activity</p>

        <span className="flex items-center gap-2 text-xs font-medium text-emerald-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          RUNNING
        </span>
      </div>

      {/* DATE FILTER */}
      <div className="flex items-center gap-2">
        <label className="text-xs text-muted-foreground">Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-md border border-border bg-background px-2 py-1 text-xs"
        />
      </div>

      {/* GANTT */}
      <div className="">
        <Chart
          options={options}
          series={series}
          type="rangeBar"
          height="100%"
        />
      </div>

      {/* LEGEND */}
      <div className="flex justify-between text-xs">
        <Legend label="Running" color="bg-emerald-500" />
        <Legend label="Idle" color="bg-amber-400" />
        <Legend label="Stop" color="bg-red-500" />
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-3 pt-1">
        <Stat label="Running" value="320m" color="text-emerald-500" />
        <Stat label="Idle" value="45m" color="text-amber-500" />
        <Stat label="Stop" value="30m" color="text-red-500" />
      </div>

      {/* EXTRA INFO (ANTI KOSONG) */}
      <div className="grid grid-cols-3 gap-3 text-center text-xs pt-2">
        <Extra label="Uptime" value="84%" />
        <Extra label="Stop Events" value="2x" />
        <Extra label="Last Stop" value="13:00" />
      </div>
    </div>
  );
}

/* ===== Helpers ===== */

function Legend({ label, color }: { label: string; color: string }) {
  return (
    <div className="flex items-center gap-1 text-muted-foreground">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      {label}
    </div>
  );
}

function Stat({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="rounded-lg bg-muted/40 px-3 py-2 text-center">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`text-sm font-semibold ${color}`}>{value}</p>
    </div>
  );
}

function Extra({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-muted/30 px-2 py-2">
      <p className="text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
