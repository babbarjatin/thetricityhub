import Link from "next/link";

export default function AdminSidebar() {
  const menus = [
    { name: "Dashboard", href: "/admin" },
    { name: "Businesses", href: "/admin/businesses" },
    { name: "Categories", href: "/admin/categories" },
    { name: "Users", href: "/admin/users" },
    { name: "Reviews", href: "/admin/reviews" },
    { name: "Advertisements", href: "/admin/ads" },
    { name: "Settings", href: "/admin/settings" },
  ];

  return (
    <aside className="min-h-screen w-64 bg-slate-900 text-white">
      <div className="border-b border-slate-700 p-6">
        <h2 className="text-2xl font-bold">Admin Panel</h2>

        <p className="mt-1 text-sm text-slate-400">The TriCityHub</p>
      </div>

      <nav className="flex flex-col space-y-2 p-4">
        {menus.map((menu) => (
          <Link
            key={menu.href}
            href={menu.href}
            className="rounded-lg px-4 py-3 transition hover:bg-slate-800"
          >
            {menu.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
