"use client";

import WeatherCard from "./WeatherCard";
import LiveClock from "./LiveClock";

export default function HeroSidebar() {
  return (
    <div className="flex justify-end">

      <div
        className="
        w-full
        max-w-[360px]
        rounded-[28px]
        border
        border-white/15
        bg-white/10
        backdrop-blur-2xl
        shadow-[0_25px_60px_rgba(0,0,0,0.25)]
        p-8
        space-y-7
        "
      >
        {/* Weather */}
        <WeatherCard />

        <div className="h-px bg-white/10" />

        {/* Live Clock */}
        <LiveClock />
       
       <div className="h-px bg-white/10" />

        {/* Last Login */}

        <div>
          <p className="text-xs uppercase tracking-[0.20em] text-blue-200">
            Last Login
          </p>

          <p className="mt-2 text-white font-semibold">
            09 Jul 2026
          </p>

          <p className="text-blue-100">
            09:42 PM
          </p>
        </div>

        <div className="h-px bg-white/10" />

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

          <div className="flex items-center gap-2">

            <span className="relative flex h-3 w-3">

              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />

            </span>

            <span className="font-semibold text-emerald-300">
              Online
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}