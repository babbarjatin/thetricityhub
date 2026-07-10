import Card from "@/components/ui/Card";
import Link from "next/link";

const actions = [
  {
    title: "Add Business",
    href: "/admin/businesses/new",
    icon: "🏢",
    color: "bg-blue-500",
  },
  {
    title: "Add Category",
    href: "/admin/categories/new",
    icon: "📂",
    color: "bg-green-500",
  },
  {
    title: "Create Owner",
    href: "/admin/users/new",
    icon: "👤",
    color: "bg-purple-500",
  },
  {
    title: "View Enquiries",
    href: "/admin/enquiries",
    icon: "📨",
    color: "bg-orange-500",
  },
  {
    title: "Subscriptions",
    href: "/admin/subscriptions",
    icon: "💎",
    color: "bg-pink-500",
  },
  {
    title: "Analytics",
    href: "/admin/analytics",
    icon: "📈",
    color: "bg-indigo-500",
  },
];

export default function QuickActions() {
  return (
    <Card accent="orange">

      <h2 className="text-xl font-bold mb-6">
        ⚡ Quick Actions
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

        {actions.map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className={`${action.color} text-white rounded-xl p-5 hover:scale-105 transition duration-300 shadow-md`}
          >
            <div className="text-3xl mb-3">
              {action.icon}
            </div>

            <div className="font-semibold">
              {action.title}
            </div>
          </Link>
        ))}

      </div>

    </Card>
  );
}

