"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare } from "lucide-react";
import {
  LayoutDashboard,
  Building2,
  Star,
  BarChart3,
  User,
} from "lucide-react";

import LogoutButton from "@/components/admin/LogoutButton";

const menu = [
  {
    title: "Dashboard",
    href: "/owner",
    icon: LayoutDashboard,
  },
  {
    title: "My Businesses",
    href: "/owner/businesses",
    icon: Building2,
  },
  {
    title: "Reviews",
    href: "/owner/reviews",
    icon: Star,
  },
  {
    title: "Analytics",
    href: "/owner/analytics",
    icon: BarChart3,
  },
  {
    title: "Profile",
    href: "/owner/profile",
    icon: User,
  },
  {
    title: "Enquiries",
    href: "/owner/enquiries",
    icon: MessageSquare,
  },
];

export default function OwnerSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col w-72 min-h-screen bg-slate-900 text-white">

      <div className="p-6 border-b border-slate-700">
        <h2 className="text-2xl font-bold">
          Business Owner
        </h2>

        <p className="text-slate-400">
          TheTriCityHub
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">

        {menu.map((item) => {

          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg ${
                pathname === item.href
                  ? "bg-blue-600"
                  : "hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />
              {item.title}
            </Link>
          );

        })}

      </nav>

      <div className="p-4 border-t border-slate-700">
        <LogoutButton />
      </div>

    </aside>
  );
}
