import Link from "next/link";

export default function Sidebar() {
  const menu = [
    { name: "Dashboard", href: "/admin" },
    { name: "Businesses", href: "/admin/businesses" },
    { name: "Categories", href: "/admin/categories" },
    { name: "Users", href: "/admin/users" },
    { name: "Settings", href: "/admin/settings" },
  ];

  return (
    <aside className="min-h-screen w-64 bg-slate-900 text-white">
      <div className="border-b border-slate-700 p-6 text-3xl font-bold">
        <span className="text-blue-400">TheTriCity</span>

        <span className="text-red-500">HUB</span>
      </div>

      <nav className="mt-6">
        {menu.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="block px-6 py-4 transition hover:bg-slate-800"
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
