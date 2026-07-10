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
    <div className="flex flex-col justify-start h-full">

      {/* Greeting */}

      <p className="text-2xl font-semibold text-blue-100">
        {greeting}, <span className="text-white font-bold">Jatin</span>
      </p>
        
      {/* Console */}

      <p className="mt-12 uppercase tracking-[0.35em] text-blue-200 text-xs font-semibold">
        Enterprise Administration Console
      </p>

      {/* Product */}

{/* Product */}

<div className="mt-3">

  <div className="flex items-start gap-2">

    <h1 className="text-5xl xl:text-6xl font-black tracking-tight text-white leading-none">
      TheTriCityHUB
    </h1>

    <span className="mt-1 text-lg font-bold text-cyan-300">
      ™
    </span>

  </div>

  <div className="mt-3 flex items-center gap-4 flex-wrap">

    <h2 className="text-3xl xl:text-4xl font-semibold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
      Business Command Center
    </h2>

    <span className="rounded-full border border-blue-300/30 bg-white/10 px-4 py-1.5 text-sm font-semibold text-blue-100">
      Ver. 1.0.0
    </span>

  </div>

</div>

      {/* Divider */}

      <div className="mt-8 h-[3px] w-20 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />

      {/* Innovexa */}

      <div className="pt-8 space-y-2">

  <p className="text-blue-100 text-sm">
    Designed & Engineered by
  </p>

  <p className="text-xl font-bold text-white">
    Innovexa Technologies
  </p>

  

</div>

      {/* Tagline */}

     

<div className="mt-2">

  <p className="text-1xl font-bold">

    <span className="text-cyan-300">
      Connecting Businesses
    </span>

    <span className="mx-2 text-slate-400">
      |
    </span>

    <span className="text-cyan-300">
      Empowering Growth
    </span>

  </p>

</div>

      {/* Description */}

       
      <p className="mt-3 max-w-2xl leading-6 text-blue-100">
        
        "Manage businesses, business owners, subscriptions,
        analytics and marketplace operations from one
        unified enterprise platform".
      </p>
      <p className="pt-3 text-xs text-blue-200/70">
    © 2026 TheTriCityHUB. All Rights Reserved.
  </p>  
      {/* Button */}

      <div className="mt-10">

        <HeroButton />

      </div>
    
    </div>
  );
}