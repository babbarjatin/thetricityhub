import { prisma } from "@/lib/prisma";

export default async function AdminStats() {
  const [businesses, categories] = await Promise.all([
    prisma.business.count(),
    prisma.category.count(),
  ]);

  const stats = [
    {
      title: "Businesses",
      value: businesses,
      color: "bg-blue-500",
    },
    {
      title: "Categories",
      value: categories,
      color: "bg-green-500",
    },
    {
      title: "Users",
      value: 0,
      color: "bg-purple-500",
    },
    {
      title: "Reviews",
      value: 0,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.title} className="rounded-xl bg-white p-6 shadow">
          <div className={`h-12 w-12 rounded-lg ${stat.color}`} />

          <h3 className="mt-4 text-gray-500">{stat.title}</h3>

          <p className="mt-2 text-4xl font-bold">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
