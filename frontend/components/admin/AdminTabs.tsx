"use client";

import { useState } from "react";

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface Props {
  tabs: Tab[];
}

export default function AdminTabs({ tabs }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div>

      <div className="flex gap-2 border-b mb-8 overflow-x-auto">

        {tabs.map((tab, index) => (

          <button
            key={index}
            onClick={() => setActive(index)}
            className={`px-5 py-3 rounded-t-xl whitespace-nowrap transition
              ${
                active === index
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 hover:bg-slate-200"
              }`}
          >
            {tab.label}
          </button>

        ))}

      </div>

      {tabs[active].content}

    </div>
  );
}