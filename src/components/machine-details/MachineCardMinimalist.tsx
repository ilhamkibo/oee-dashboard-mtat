"use client";

import { addOneSecond, cn, slugify } from "@/src/lib/utils";
import { Card } from "../ui/card";
import Link from "next/link";
import { MachineCardData } from "@/src/types/machine-types";
import { useEffect, useState } from "react";
import { Separator } from "../ui/separator";

type Props = MachineCardData;

export default function MachineCardMinimal({
  name,
  status,
  totalQty,
  okQty,
  ngQty,
  model,
  runningTime,
  offTime,
}: Props) {
  const isRunning = status === "running";
  const href = `/${slugify(name)}`;

  const [time, setTime] = useState(isRunning ? runningTime : offTime);

  useEffect(() => {
    setTime(isRunning ? runningTime : offTime);
  }, [isRunning, runningTime, offTime]);

  useEffect(() => {
    if (!isRunning && status !== "off") return;

    const interval = setInterval(() => {
      setTime((prev) => addOneSecond(prev));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, status]);

  return (
    <Link
      href={href}
      className={`group block ${isRunning ? "" : "animate-pulse"}`}
    >
      <Card
        className={cn(
          "relative overflow-hidden rounded-xl p-4",
          "backdrop-blur",
          "transition-all duration-200",
          "hover:-translate-y-0.5 hover:shadow-lg",
          "dark:hover:shadow-black/40"
        )}
      >
        {/* subtle accent line */}
        <div
          className={cn(
            "absolute left-0 top-0 h-full w-0.5",
            isRunning ? "bg-emerald-500/70" : "bg-rose-500/70"
          )}
        />

        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-sm font-medium tracking-wide">{name}</h3>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <span
              className={cn(
                "relative h-2 w-2 rounded-full",
                isRunning
                  ? "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]"
                  : "bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.6)]"
              )}
            />
            <span
              className={cn(
                "font-medium tracking-wide",
                isRunning
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
              )}
            >
              {isRunning ? "RUN" : "OFF"}
            </span>
          </div>
        </div>

        {/* Divider */}
        {model && (
          <>
            <div className="relative flex items-center justify-center">
              <span className="z-10 px-3 font-mono text-2xl uppercase tracking-wider text-muted-foreground">
                {model}
              </span>
              <div className="absolute left-0 right-0 top-1/2 h-px bg-border/60" />
            </div>
          </>
        )}

        {/* Production */}
        <div className="flex items-end justify-between">
          <div className="flex items-end">
            <div>
              <p className="text-[11px] mb-1 uppercase tracking-wide text-muted-foreground">
                Total QTY
              </p>
              <p className="font-mono text-3xl font-semibold tabular-nums">
                {totalQty}/100
              </p>
            </div>

            {/* <div className="text-right text-[11px] font-mono tabular-nums">
            </div> */}
          </div>
          <div className="text-left text-[11px] font-mono tabular-nums">
            <p className="text-cyan-600 dark:text-cyan-400">OK {okQty}</p>
            <p className="text-rose-600 dark:text-rose-400">NG {ngQty}</p>
            <p className="text-cyan-600 dark:text-cyan-400">
              Quality: {((okQty / totalQty) * 100).toFixed(2)}%
            </p>
          </div>
        </div>

        {/* Time */}
        <div className="mt-3 flex justify-between font-mono text-[11px] tabular-nums text-muted-foreground">
          <span>RUN {isRunning ? time : runningTime}</span>
          <span>STOP {!isRunning ? time : offTime}</span>
        </div>
      </Card>
    </Link>
  );
}
