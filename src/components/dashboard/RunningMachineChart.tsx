"use client";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const ApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const STATUS_COLOR = {
  running: "#86efac", // green
  idle: "#fde047", // yellow
  stop: "#fca5a5", // red
};

const series = [
  {
    name: "AT-02 (1)",
    data: [
      {
        x: "AT-02 (1)",
        y: [8, 10],
        fillColor: STATUS_COLOR.running,
      },
      {
        x: "AT-02 (1)",
        y: [10, 11],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "AT-02 (1)",
        y: [11, 14],
        fillColor: STATUS_COLOR.running,
      },
      {
        x: "AT-02 (1)",
        y: [14, 15],
        fillColor: STATUS_COLOR.stop,
      },
    ],
  },
  {
    name: "AT-03",
    data: [
      {
        x: "AT-03",
        y: [8, 10],
        fillColor: STATUS_COLOR.running,
      },
      {
        x: "AT-03",
        y: [12, 13],
        fillColor: STATUS_COLOR.stop,
      },
      {
        x: "AT-03",
        y: [14, 17],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
  {
    name: "AT-04 ",
    data: [
      {
        x: "AT-04",
        y: [8, 12],
        fillColor: STATUS_COLOR.running,
      },
      {
        x: "AT-04",
        y: [13, 14],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "AT-04",
        y: [14, 17],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
  {
    name: "AT-05 (1)",
    data: [
      {
        x: "AT-05 (1)",
        y: [8, 13],
        fillColor: STATUS_COLOR.running,
      },
      {
        x: "AT-05 (1)",
        y: [14, 15],
        fillColor: STATUS_COLOR.stop,
      },
    ],
  },
  {
    name: "AT-05 (2)",
    data: [
      {
        x: "AT-05 (2)",
        y: [8, 9],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "AT-05 (2)",
        y: [11, 17],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
  {
    name: "AT-06",
    data: [
      {
        x: "AT-06",
        y: [8.5, 10],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "AT-06",
        y: [12, 13.5],
        fillColor: STATUS_COLOR.stop,
      },
      {
        x: "AT-06",
        y: [14, 17],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
  {
    name: "AT-07 (1)",
    data: [
      {
        x: "AT-07 (1)",
        y: [8.3, 9.4],
        fillColor: STATUS_COLOR.stop,
      },
      {
        x: "AT-07 (1)",
        y: [9.8, 12],
        fillColor: STATUS_COLOR.running,
      },
      {
        x: "AT-07 (1)",
        y: [12, 13.5],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "AT-07 (1)",
        y: [14, 17],
        fillColor: STATUS_COLOR.stop,
      },
    ],
  },
  {
    name: "AT-07 (2)",
    data: [
      {
        x: "AT-07 (2)",
        y: [8, 9],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "AT-07 (2)",
        y: [9, 16],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
  {
    name: "KNOB ASSY 1",
    data: [
      {
        x: "KNOB ASSY 1",
        y: [8, 9],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "KNOB ASSY 1",
        y: [9, 16],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
  {
    name: "KNOB ASSY 2",
    data: [
      {
        x: "KNOB ASSY 2",
        y: [8, 9],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "KNOB ASSY 2",
        y: [9, 16],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
  {
    name: "STC",
    data: [
      {
        x: "STC",
        y: [8, 9],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "STC",
        y: [9, 16],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
  {
    name: "MT-3",
    data: [
      {
        x: "MT-3",
        y: [8, 9],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "MT-3",
        y: [9, 16],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
  {
    name: "MT-2",
    data: [
      {
        x: "MT-2",
        y: [8, 9],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "MT-2",
        y: [9, 16],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
  {
    name: "Shiftlock",
    data: [
      {
        x: "Shiftlock",
        y: [8, 9],
        fillColor: STATUS_COLOR.idle,
      },
      {
        x: "Shiftlock",
        y: [9, 16],
        fillColor: STATUS_COLOR.running,
      },
    ],
  },
];

export default function RunningMachineChart() {
  const options: ApexCharts.ApexOptions = {
    chart: {
      type: "rangeBar",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    legend: {
      show: true,
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: "80%",
        rangeBarGroupRows: true,
      },
    },
    xaxis: {
      type: "numeric",
      min: 8,
      max: 17,
      tickAmount: 9,
      title: {
        text: "Hour",
      },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: "12px",
        },
      },
      title: {
        text: "Machine Name",
      },
    },
    grid: {
      strokeDashArray: 4,
    },
    tooltip: {
      custom: ({ seriesIndex, dataPointIndex, w }) => {
        const data = w.config.series[seriesIndex].data[dataPointIndex];
        return `
        <div class="p-2 text-xs">
          <div><b>${data.x}</b></div>
          <div>Jam: ${data.y[0]} - ${data.y[1]}</div>
        </div>
      `;
      },
    },
  };

  return (
    <Card className="gap-0 py-2">
      <CardHeader className="gap-0">
        <CardTitle>Running Machine</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-0">
        <ApexChart
          options={options}
          series={series}
          type="rangeBar"
          height={420}
        />
      </CardContent>
    </Card>
  );
}
