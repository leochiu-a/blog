"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TooltipContentProps } from "recharts";
import type { Bucket } from "@/lib/page-views/trends";
import { formatBucket, formatCount, formatDay, formatFullDay } from "./format";

export type Point = Bucket & { views: number };

const TICK = { fill: "var(--muted-foreground)", fontSize: 12 };

function PointTooltip({ active, payload }: TooltipContentProps) {
  const point = payload[0]?.payload as Point | undefined;
  if (!active || !point) return null;
  return (
    <div className="rounded-md border border-border bg-popover px-3 py-2 text-sm shadow-lg">
      <p className="font-bold tabular-nums">{formatCount(point.views)} 次瀏覽</p>
      <p className="text-xs text-muted-foreground">{formatBucket(point)}</p>
    </div>
  );
}

export function ViewsChart({ points }: { points: Point[] }) {
  // Weekly points can cover several years; daily ones cover a quarter at most.
  const weekly = points[0]?.from !== points[0]?.to;

  return (
    <div className="h-72">
      <ResponsiveContainer>
        <AreaChart data={points} margin={{ top: 8, right: 36, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
          <XAxis
            dataKey="from"
            tickFormatter={weekly ? formatFullDay : formatDay}
            minTickGap={48}
            tickLine={false}
            axisLine={{ stroke: "hsl(var(--border))" }}
            tick={TICK}
            tickMargin={8}
          />
          <YAxis
            allowDecimals={false}
            tickFormatter={formatCount}
            tickLine={false}
            axisLine={false}
            tick={TICK}
            width={48}
          />
          <Tooltip
            cursor={{ stroke: "var(--muted-foreground)", strokeWidth: 1 }}
            isAnimationActive={false}
            content={PointTooltip}
          />
          <Area
            dataKey="views"
            type="linear"
            stroke="hsl(var(--gold))"
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="hsl(var(--gold))"
            fillOpacity={0.1}
            activeDot={{ r: 4, stroke: "var(--background)", strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
