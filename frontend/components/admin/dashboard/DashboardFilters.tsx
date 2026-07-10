"use client";

import { useState } from "react";
import { useDashboard } from "@/contexts/DashboardContext";

const filters = [
  "Today",
  "7 Days",
  "30 Days",
  "3 Months",
  "6 Months", 
  "1 Year",
];

export default function DashboardFilters() {
const { filter, setFilter } = useDashboard();
 

  return (
    <div className="flex flex-wrap gap-3">

      {filters.map((item) => (

        <button
          key={item}
          onClick={() => setFilter(item)}
          className={`
            px-5
            py-2.5
            rounded-xl
            font-medium
            transition-all
            duration-300

            ${
              filter === item
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                : "bg-white border border-slate-200 text-slate-600 hover:border-blue-500 hover:text-blue-600"
            }
          `}
        >
          {item}
        </button>

      ))}

    </div>
  );
}

