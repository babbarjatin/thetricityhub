"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "./LogoutButton";
import {
  LayoutDashboard,
  Building2,
  FolderTree,
  Users,
  Star, 
  Settings,
  PlusCircle,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Add Business",
    href: "/admin/businesses/new",
    icon: PlusCircle,
  },
  {
    title: "Businesses",
    href: "/admin/businesses",
    icon: Building2,
  },
  {
    title: "Categories",
    href: "/admin/categories",
    icon: FolderTree,
  },
  {
    title: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Reviews",
    href: "/admin/reviews",
    icon: Star,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
  
];

export default function AdminSidebar() {
  const pathname = usePathname();

return (
  <aside className="flex flex-col min-h-screen w-64 bg-slate-900 text-white">

    <div className="border-b border-slate-700 p-6">
      <h2 className="text-2xl font-bold">
        Admin Panel
      </h2>

      <p className="mt-1 text-sm text-slate-400">
        The TriCityHUB
      </p>
    </div>

    <nav className="flex-1 space-y-2 p-4">

      {menu.map((item) => {

        const Icon = item.icon;

        const active = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all ${
              active
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Icon size={20} />

            <span>{item.title}</span>

          </Link>
        );

      })}

    </nav>

    <div className="p-4 border-t border-slate-700">
      <LogoutButton />
    </div>
<nav>
  ...
</nav>
</aside>
);

}
