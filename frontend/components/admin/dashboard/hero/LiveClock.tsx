"use client";

import { useEffect, useState } from "react";

export default function LiveClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-center">

      <p className="text-xs uppercase tracking-[0.20em] text-blue-200">
        Today
      </p>
     

      <p className="mt-4 text-lg font-semibold text-white">
        {now.toLocaleDateString("en-IN", {
          weekday: "long",
        })}
      </p>

      <p className="text-blue-100">
        {now.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })}
      </p>

      <h2 className="mt-3 text-2xl font-black tracking-wider text-cyan-300">
        {now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })}
      </h2>

    </div>
  );
}