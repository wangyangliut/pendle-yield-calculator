"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type YieldChartPoint = {
  day: number;
  total: number;
};

type YieldChartProps = {
  data: YieldChartPoint[];
  currency: string;
};

const formatCurrency = (value: number, currency: string) =>
  new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);

export function YieldChart({ data, currency }: YieldChartProps) {
  if (typeof window === "undefined") {
    return <div className="h-48 w-full" />;
  }

  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="yieldGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            tickFormatter={(value) => `${value}天`}
            fontSize={11}
            stroke="#94a3b8"
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            width={70}
            tickFormatter={(value) => formatCurrency(value, currency)}
            fontSize={11}
            stroke="#94a3b8"
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value) =>
              formatCurrency(Number(value ?? 0), currency)
            }
            labelFormatter={(label) => `${label} 天`}
            contentStyle={{
              background: "rgba(15, 23, 42, 0.9)",
              border: "1px solid rgba(148, 163, 184, 0.2)",
              borderRadius: "8px",
              color: "#e2e8f0",
            }}
          />
          <Area
            type="monotone"
            dataKey="total"
            stroke="#34d399"
            strokeWidth={2}
            fill="url(#yieldGradient)"
            fillOpacity={1}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
