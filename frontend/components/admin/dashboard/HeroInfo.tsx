"use client";

import HeroButton from "./HeroButton";

export default function HeroInfo() {
    const hour = new Date().getHours();
    const greeting =
  hour < 12
    ? "Good Morning"
    : hour < 17
    ? "Good Afternoon"
    : "Good Evening";
  
    return (
    <div className="flex flex-col justify-center">

      <p className="text-2xl font-bold text-white tracking-tight">
        {greeting}, <span className="text-blue-300">Jatin</span>
      </p>

      <p className="mt-9 text-sm uppercase tracking-[0.30em] text-blue-200 font-medium">
        Enterprise Administration Console
      </p>

      <div className="mt-3 flex items-center gap-4 flex-wrap">

        <h1 className="text-5xl xl:text-4xl font-black tracking-tight text-white">
          TheTriCityHUB Enterprise
        </h1>
        <p className="mt-2 text-xs uppercase tracking-[0.35em] text-blue-200/80">
                Enterprise Edition
        </p>
        <span
          className="
          rounded-full
          border
          border-blue-400/30
          bg-white/10
          px-3
          py-1.5
          text-sm
          font-semibold
          text-blue-100
          backdrop-blur-sm
          "
        >
          Ver 1.0.0
          
        </span>

      </div>

      <div className="mt-2 w-20 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />

      <div className="mt-8">

        <p className="text-sm text-slate-300">
          Designed & Engineered by
        </p>

        <h2 className="text-2xl font-bold text-blue-300 mt-1">
          Innovexa Technologies
        </h2>

      </div>

      <div className="mt-1 space-y-4">

  <div>

    <h2 className="text-1xl font-bold text-white">
      Connecting Businesses. Empowering Growth.
    </h2>

    <h2 className="text-1xl font-bold text-blue-300">
      Empowering Growth.
    </h2>

  </div>

  <p className="max-w-xl text-lg leading-8 text-slate-300">
    Manage businesses, owners, subscriptions,
    analytics and marketplace operations from one
    unified enterprise platform.
  </p>

</div>

      <div className="mt-12" >
        <HeroButton />
      </div>

    </div>
  );
}