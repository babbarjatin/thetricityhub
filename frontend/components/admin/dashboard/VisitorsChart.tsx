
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

const data = [
  { day: "Mon", visitors: 120 },
  { day: "Tue", visitors: 145 },
  { day: "Wed", visitors: 190 },
  { day: "Thu", visitors: 170 },
  { day: "Fri", visitors: 260 },
  { day: "Sat", visitors: 310 },
  { day: "Sun", visitors: 420 },
];

export default function VisitorsChart() {
  return (
    <Card accent="blue">

      <h2 className="text-xl font-bold mb-6">
        Weekly Visitors
      </h2>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>

          <defs>

            <linearGradient
              id="visitorGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#2563eb"
                stopOpacity={0.35}
              />

              <stop
                offset="100%"
                stopColor="#2563eb"
                stopOpacity={0}
              />

            </linearGradient>

          </defs>

          <CartesianGrid
            strokeDasharray="4 4"
            stroke="#e5e7eb"
          />

          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            tickLine={false}
            axisLine={false}
          />

          <Tooltip
  contentStyle={{
    borderRadius: "16px",
    border: "none",
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
  }}
/>

          <Area
            type="monotone"
            dataKey="visitors"
            stroke="#2563eb"
            strokeWidth={4}
            fill="url(#visitorGradient)"
            animationDuration={2000}
            activeDot={{
              r: 8,
              stroke: "#2563eb",
              strokeWidth: 3,
            }}
          />

        </AreaChart>
      </ResponsiveContainer>
     

    </Card>
  );
}

