import React from "react";

type Machine = {
  name: string;
  model: string;
  status: "running" | "stop";
  produced: number;
  target: number;
};

const machines: Machine[] = [
  {
    name: "AT-02 (1)",
    model: "Model X1",
    status: "running",
    produced: 420,
    target: 500,
  },
  {
    name: "AT-02 (2)",
    model: "Model Y2",
    status: "running",
    produced: 300,
    target: 600,
  },
  {
    name: "AT-03",
    model: "Model Z3",
    status: "stop",
    produced: 120,
    target: 400,
  },
  {
    name: "AT-04",
    model: "Model A7",
    status: "running",
    produced: 900,
    target: 1000,
  },
  {
    name: "AT-05 (1)",
    model: "Model B9",
    status: "stop",
    produced: 80,
    target: 300,
  },
  {
    name: "AT-05 (2)",
    model: "Model B7",
    status: "stop",
    produced: 125,
    target: 325,
  },
  {
    name: "AT-06",
    model: "Model C6",
    status: "running",
    produced: 600,
    target: 700,
  },
  {
    name: "AT-07 (1)",
    model: "Model D8",
    status: "running",
    produced: 800,
    target: 900,
  },
  {
    name: "AT-07 (2)",
    model: "Model D8",
    status: "running",
    produced: 800,
    target: 900,
  },
  {
    name: "AT-08 (1)",
    model: "Model E5",
    status: "running",
    produced: 500,
    target: 600,
  },
  {
    name: "KNOB ASSY 1",
    model: "Model E5",
    status: "running",
    produced: 500,
    target: 600,
  },
  {
    name: "KNOB ASSY 2",
    model: "Model E5",
    status: "running",
    produced: 500,
    target: 600,
  },
  {
    name: "STC",
    model: "Model F8",
    status: "running",
    produced: 144,
    target: 150,
  },
  {
    name: "MT-2",
    model: "Model F8",
    status: "running",
    produced: 144,
    target: 150,
  },
  {
    name: "MT-3",
    model: "Model H9",
    status: "stop",
    produced: 144,
    target: 150,
  },
  {
    name: "Shiftlock",
    model: "Model D3",
    status: "running",
    produced: 12,
    target: 15,
  },
];

export default function SummaryProduction() {
  return (
    <div className="flex max-h-84.5 flex-col rounded-xl border border-border bg-card shadow-sm">
      {/* Header */}
      <div className="border-b border-border px-4 py-3">
        <h3 className="text-sm font-semibold text-foreground">
          Summary Production
        </h3>
      </div>

      {/* Scrollable Table */}
      <div className="flex-1 overflow-y-auto">
        <table className="w-full border-collapse text-sm">
          <thead className="sticky top-0 z-10 bg-card">
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th className="px-4 py-2 text-left font-medium">Machine</th>
              <th className="px-2 py-2 text-left font-medium">Model</th>
              <th className="px-2 py-2 text-left font-medium">Status</th>
              <th className="px-4 py-2 text-right font-medium">Production</th>
            </tr>
          </thead>

          <tbody>
            {machines.map((m, i) => {
              const percent = Math.round((m.produced / m.target) * 100);

              return (
                <tr
                  key={m.name}
                  className={`border-b border-border/60 transition
                    ${i % 2 === 0 ? "bg-muted/30" : ""}
                    hover:bg-muted/50`}
                >
                  <td className="px-4 py-3 font-medium text-foreground">
                    {m.name}
                  </td>

                  <td className="px-2 py-3 text-muted-foreground">{m.model}</td>

                  <td className="px-2 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium
                        ${
                          m.status === "running"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-red-500/10 text-red-600 dark:text-red-400"
                        }`}
                    >
                      {m.status === "running" ? "Running" : "Stop"}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right">
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs text-muted-foreground">
                        {m.produced}/{m.target} ({percent}%)
                      </span>
                      <div className="h-1.5 w-20 rounded-full bg-border">
                        <div
                          className={`h-1.5 rounded-full
                            ${
                              m.status === "running"
                                ? "bg-emerald-500"
                                : "bg-muted-foreground"
                            }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
