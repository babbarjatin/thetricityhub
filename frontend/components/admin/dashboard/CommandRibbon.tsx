"use client";

import {
  Activity,
  Users,
  Building2,
  MessageSquare,
  Star,
  IndianRupee,
} from "lucide-react";

const items = [
  {
    icon: Activity,
    label: "System",
    value: "Operational",
    color: "text-green-400",
  },
  {
    icon: Users,
    label: "Users Online",
    value: "42",
    color: "text-cyan-300",
  },
  {
    icon: Building2,
    label: "New Businesses",
    value: "5",
    color: "text-blue-300",
  },
  {
    icon: MessageSquare,
    label: "New Enquiries",
    value: "12",
    color: "text-orange-300",
  },
  {
    icon: Star,
    label: "Pending Reviews",
    value: "8",
    color: "text-yellow-300",
  },
  {
    icon: IndianRupee,
    label: "Today's Revenue",
    value: "₹52,450",
    color: "text-emerald-300",
  },
];

export default function CommandRibbon() {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-6 gap-4">

      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="
            group
            rounded-2xl
            border
            border-white/10
            bg-white/70
            backdrop-blur-xl
            p-4
            shadow-sm
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-xl
          "
          >
            <div className="flex items-center gap-3">

              <div
                className="
                h-11
                w-11
                rounded-xl
                bg-gradient-to-br
                from-blue-600
                to-indigo-600
                flex
                items-center
                justify-center
                text-white
              "
              >
                <Icon size={20} />
              </div>

              <div>

                <p className="text-xs uppercase tracking-wider text-slate-500">
                  {item.label}
                </p>

                <h3 className={`text-lg font-bold ${item.color}`}>
                  {item.value}
                </h3>

              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}