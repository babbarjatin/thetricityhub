"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock3,
  CloudSun,
  ShieldCheck,
} from "lucide-react";

export default function HeroSidebar() {
  const [now, setNow] = useState(new Date());

useEffect(() => {
  const timer = setInterval(() => {
    setNow(new Date());
  }, 1000);

  return () => clearInterval(timer);
}, []);

  const date = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const time = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="relative flex justify-end">

      {/* Watermark */}

      <div
        className="
        absolute
        inset-0
        flex
        items-center
        justify-center
        pointer-events-none
        select-none
        text-[220px]
        font-black
        text-white/5
        tracking-widest
        "
      >
        TCH
      </div>

      {/* Glass Card */}

      <div
        className="
        relative
        w-full
        max-w-[360px]
        rounded-3xl
        border
        border-white/20
        bg-white/10
        backdrop-blur-2xl
        p-8
        shadow-2xl
        "
      >

        <div className="space-y-8">

          {/* Weather */}

          <div className="flex items-center gap-4">

            <div className="rounded-2xl bg-sky-500/20 p-3">

              <CloudSun className="text-yellow-300" size={30} />

            </div>

            <div>

              <p className="text-3xl font-bold text-white">
                31°
              </p>

              <p className="text-blue-100">
                Zirakpur
              </p>

            </div>

          </div>

          <div className="border-t border-white/10" />

          {/* Date */}

          <div className="flex gap-4">

            <CalendarDays className="text-blue-300" />

            <div>

              <p className="text-white font-semibold">
                Today
              </p>

              <p className="text-blue-100 text-sm">
                {date}
              </p>

            </div>

          </div>

          {/* Time */}

          <div className="flex gap-4">

            <Clock3 className="text-cyan-300" />

            <div>

              <p className="text-white font-semibold">
                Current Time
              </p>

              <p className="text-2xl font-bold text-cyan-300">
                {time}
              </p>

            </div>

          </div>

          <div className="border-t border-white/10" />

          {/* Platform */}

          <div className="flex items-center justify-between">

            <div>

              <p className="text-white font-semibold">
                Platform Status
              </p>

              <p className="text-blue-100 text-sm">
                All services operational
              </p>

            </div>

            <div className="flex items-center gap-2 rounded-full bg-emerald-500/20 px-4 py-2">

              <ShieldCheck
                className="text-emerald-400"
                size={18}
              />

              <span className="text-emerald-300 font-semibold">
                Online
              </span>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}