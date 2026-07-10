
import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
  accent?: "blue" | "green" | "purple" | "orange" | "red";
}

const accentColors = {
  blue: "from-blue-500 via-indigo-500 to-cyan-500",
  green: "from-emerald-500 via-green-500 to-lime-500",
  purple: "from-violet-500 via-fuchsia-500 to-pink-500",
  orange: "from-orange-500 via-amber-500 to-yellow-500",
  red: "from-red-500 via-rose-500 to-pink-500",
};

export default function Card({
  children,
  className,
  accent = "blue",
}: CardProps) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-3xl bg-white border border-slate-200/70 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-6",
        className
      )}
    >
      <div
        className={clsx(
          "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r",
          accentColors[accent]
        )}
      />

      {children}
    </div>
  );
}

