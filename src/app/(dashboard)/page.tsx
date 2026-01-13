import MachineCardMinimal from "@/src/components/machine-details/MachineCardMinimalist";
import { MachineCardData } from "@/src/types/machine-types";
import RunningMachineChart from "@/src/components/dashboard/RunningMachineChart";
import { GaugeChartOee } from "@/src/components/dashboard/GaugeChartOee";
import { LatestErrorCard } from "@/src/components/dashboard/LatestError";
import SummaryProduction from "@/src/components/dashboard/SummaryProduction";

const data: MachineCardData[] = [
  {
    name: "Machine A",
    model: "APX-A",
    status: "running",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "07:31:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine B",
    model: "APX-B",
    status: "off",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine C",
    model: "APX-C",
    status: "running",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine D",
    model: "APX-D",
    status: "off",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine E",
    model: "APX-E",
    status: "running",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine F",
    model: "APX-F",
    status: "off",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine G",
    model: "APX-G",
    status: "running",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine H",
    model: "APX-H",
    status: "off",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine I",
    model: "APX-I",
    status: "running",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine J",
    model: "APX-J",
    status: "off",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine K",
    model: "APX-K",
    status: "running",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine L",
    model: "APX-L",
    status: "off",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine M",
    model: "APX-M",
    status: "running",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
  {
    name: "Machine N",
    model: "APX-N",
    status: "off",
    totalQty: 10,
    okQty: 8,
    ngQty: 2,
    runningTime: "00:00:00",
    offTime: "00:00:00",
  },
];

const availability = 92.4;
const performance = 88.6;
const quality = 94.1;

const totalOee = Number(
  ((availability * performance * quality) / 10000).toFixed(2)
);

type MachineError = {
  id: string;
  code: string;
  message: string;
  machine: string;
  severity: "low" | "medium" | "high";
  time: string;
};

const errorHistory: MachineError[] = [
  {
    id: "1",
    code: "AT021-102",
    message: "Overcurrent detected",
    machine: "AT-02 (1)",
    severity: "high",
    time: "2 min ago",
  },
  {
    id: "2",
    code: "AT06-045",
    message: "Sensor misalignment",
    machine: "AT-06",
    severity: "medium",
    time: "10 min ago",
  },
  {
    id: "3",
    code: "STC-001",
    message: "Oil leak detected",
    machine: "STC",
    severity: "medium",
    time: "33 min ago",
  },
  {
    id: "4",
    code: "MT3-021",
    message: "Pressure sensor misalignment",
    machine: "MT-3",
    severity: "high",
    time: "1 hour ago",
  },
  {
    id: "5",
    code: "STC-001",
    message: "Oil leak detected",
    machine: "STC",
    severity: "medium",
    time: "3 hours ago",
  },
];

export default function Page() {
  return (
    <div className="p-4 space-y-3">
      <div className="grid grid-cols-5 gap-3">
        <div className="col-span-3">
          <div className="grid grid-cols-4 gap-4">
            <GaugeChartOee
              trendSeries={[98.2, 87.1, 98.8, 93.2, 98.2]}
              title="Overall OEE"
              previousValue={93.2}
              value={totalOee}
              bgColor="transparent"
            />
            <GaugeChartOee
              trendSeries={[91.4, 88.3, 98.8, 93.2, 91.4]}
              title="Availability"
              previousValue={91.4}
              value={availability}
              bgColor="transparent"
            />
            <GaugeChartOee
              trendSeries={[88.2, 94.1, 90.8, 85.2, 89.2]}
              title="Performance"
              previousValue={88.3}
              value={performance}
              bgColor="transparent"
            />
            <GaugeChartOee
              trendSeries={[79.2, 90.2, 84.8, 89.9, 93.6]}
              title="Quality"
              previousValue={98.8}
              value={quality}
              bgColor="transparent"
            />
          </div>
        </div>
        <div className="col-span-2">
          <SummaryProduction />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2">
          <RunningMachineChart />
        </div>
        <div>
          <LatestErrorCard errors={errorHistory} />
        </div>
      </div>
    </div>
  );
}
