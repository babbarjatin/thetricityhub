"use client";

import Card from "@/components/ui/Card";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface RevenuePoint {
  month: string;
  revenue: number;
}

interface Props {
  data: RevenuePoint[];
}

export default function RevenueChart({ data }: Props) {
  return (
    <Card>

      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          Monthly Revenue
        </h2>

        <p className="text-sm text-slate-500">
          Revenue trend over the last 6 months
        </p>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>

          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#2563eb" stopOpacity={0.02} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e2e8f0"
          />

          <XAxis
            dataKey="month"
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#2563eb"
            strokeWidth={3}
            fill="url(#revenueGradient)"
          />

        </AreaChart>
      </ResponsiveContainer>

    </Card>
  );
}