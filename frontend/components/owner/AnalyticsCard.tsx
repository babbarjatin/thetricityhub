
import { LucideIcon } from "lucide-react";

interface AnalyticsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color:
    | "blue"
    | "green"
    | "emerald"
    | "yellow"
    | "red";
}

const colors = {
  blue: {
    bg: "bg-blue-50",
    text: "text-blue-600",
  },
  green: {
    bg: "bg-green-50",
    text: "text-green-600",
  },
  emerald: {
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },
  yellow: {
    bg: "bg-yellow-50",
    text: "text-yellow-600",
  },
  red: {
    bg: "bg-red-50",
    text: "text-red-600",
  },
};

export default function AnalyticsCard({
  title,
  value,
  icon: Icon,
  color,
}: AnalyticsCardProps) {
  return (
    <div
      className={`
        ${colors[color].bg}
        rounded-xl
        min-w-[150px]
        p-2
        text-center
        border
        border-slate-100
        hover:shadow-md
        transition-all
        duration-300
      `}
    >
      <div className="flex justify-center mb-2">
        <Icon
          size={20}
          className={colors[color].text}
        />
      </div>

      <p className="text-xs uppercase tracking-wide text-gray-500">
        {title}
      </p>

      <h3 className="mt-2 text-1xl font-semibold text-slate-800">
        {value}
      </h3>
    </div>
  );
}

