"use client";
import { ReactNode } from "react";
import Card from "./Card";
import CountUp from "react-countup";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  subtitle?: string;
  color?: string;
  trend?: number;
  trendLabel?: string;
}

export default function StatCard({
  title,
  value,
  icon,
  subtitle,
  color = "from-blue-500 to-indigo-600",
  trend, 
  trendLabel = "vs last month",
}: StatCardProps) {
  return (
    <Card className="group cursor-pointer overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 font-medium">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-2 text-slate-800">

{trend !== undefined && (
  <div className="flex items-center gap-2 mt-3">

    <span
      className={`text-sm font-semibold ${
        trend >= 0
          ? "text-emerald-600"
          : "text-red-500"
      }`}
    >
      {trend >= 0 ? "▲" : "▼"} {Math.abs(trend)}%
    </span>

    <span className="text-xs text-slate-500">
      {trendLabel}
    </span>

  </div>
)}

            {typeof value === "number" ? (
    <CountUp
      end={value}
      duration={2.2}
      separator=","
      enableScrollSpy
      scrollSpyOnce
    />
  ) : (
    value
  )}
  </h2>

          {subtitle && (
            <p className="text-sm text-emerald-600 mt-3">
              {subtitle}
            </p>
          )}
        </div>

        <div
          className={`
            w-16 h-16
            rounded-2xl
            bg-gradient-to-br
            ${color}
            flex items-center
            justify-center
            text-white
            text-3xl
            shadow-lg
            group-hover:scale-110
            transition
            group-hover:rotate-6
group-hover:scale-110
transition-all
duration-500
          `}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}