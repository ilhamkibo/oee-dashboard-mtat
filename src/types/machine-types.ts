export type MachineStatus = "running" | "off";

export type MachineCardData = {
  name: string;
  status: MachineStatus;
  totalQty: number;
  okQty: number;
  ngQty: number;
  model: string;
  runningTime: string; // contoh: "05:32:10"
  offTime: string; // contoh: "01:12:44"
};
