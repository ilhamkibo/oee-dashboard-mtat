"use client";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { AlertTriangle, Clock, ListChecks } from "lucide-react";

type MachineError = {
  id: string;
  code: string;
  message: string;
  machine: string;
  severity: "low" | "medium" | "high";
  time: string;
};

const severityColor = {
  low: "bg-emerald-500/10 text-emerald-500",
  medium: "bg-yellow-500/10 text-yellow-500",
  high: "bg-red-500/10 text-red-500",
};

export function LatestErrorCard({ errors }: { errors: MachineError[] }) {
  const total = errors.length;
  const highCount = errors.filter((e) => e.severity === "high").length;
  const lastTime = errors[0]?.time ?? "-";

  return (
    // ⬇️ PENTING
    <div className="h-full flex flex-col">
      {/* SUMMARY (FIXED HEIGHT) */}

      <div className="pb-3 flex-none">
        <div className="grid grid-cols-3 gap-3">
          {/* TOTAL */}
          <div className="rounded-lg shadow-sm border border-border/50 bg-card px-3 py-2 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
              <ListChecks size={16} />
            </div>
            <div className="flex flex-col text-xs">
              <span className="text-muted-foreground">Total Error</span>
              <span className="text-sm font-semibold text-foreground">
                {total}
              </span>
            </div>
          </div>

          {/* HIGH */}
          <div className="rounded-lg shadow-sm border border-border/50 bg-card px-3 py-2 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-red-500/10 text-red-500">
              <AlertTriangle size={16} />
            </div>
            <div className="flex flex-col text-xs">
              <span className="text-muted-foreground">High</span>
              <span className="text-sm font-semibold text-red-500">
                {highCount}
              </span>
            </div>
          </div>

          {/* LAST */}
          <div className="rounded-lg shadow-sm border border-border/50 bg-card px-3 py-2 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <Clock size={16} />
            </div>
            <div className="flex flex-col text-xs">
              <span className="text-muted-foreground">Last</span>
              <span className="text-sm font-semibold text-foreground">
                {lastTime}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ERROR CARD (FILL REMAINING HEIGHT) */}
      <Card className="flex-1 flex flex-col gap-0 py-2 rounded-xl border border-border/50 bg-card">
        <CardHeader className="pb-2 flex-none">
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <AlertTriangle size={16} />
            Latest Error History
          </CardTitle>
        </CardHeader>

        {/* LIST AREA */}
        <CardContent className="flex-1 space-y-3 overflow-auto">
          {errors.length === 0 && (
            <div className="text-xs text-muted-foreground text-center py-6">
              No error detected
            </div>
          )}

          {errors.slice(0, 5).map((err) => (
            <div
              key={err.id}
              className="rounded-lg border border-border/50 px-3 py-2"
            >
              <div className="relative space-y-1">
                <div className="absolute right-0 top-0 text-[10px] text-muted-foreground">
                  <h1 className="flex items-center gap-1">
                    <Clock size={12} />
                    {err.time}
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    {err.machine}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      severityColor[err.severity]
                    }`}
                  >
                    {err.severity.toUpperCase()}
                  </span>
                </div>

                <div className="text-xs text-foreground">
                  {err.code} — {err.message}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
