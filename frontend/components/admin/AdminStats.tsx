import { prisma } from "@/lib/prisma";
import StatCard from "@/components/ui/StatCard"; 
import DashboardGrid from "@/components/ui/DashboardGrid";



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
    
<DashboardGrid>

<StatCard
title="Businesses"
value={stats.businesses}
icon="🏢"
subtitle="+12 this month"
color="from-blue-500 to-cyan-500"
/>

<StatCard
title="Owners"
value={stats.owners}
icon="👤"
subtitle="Growing steadily"
color="from-purple-500 to-pink-500"
/>

<StatCard
title="Users"
value={stats.users}
icon="👥"
subtitle="Active members"
color="from-green-500 to-emerald-500"
/>

<StatCard
title="Reviews"
value={stats.reviews}
icon="⭐"
subtitle="Customer feedback"
color="from-yellow-500 to-orange-500"
/>

<StatCard
title="Enquiries"
value={stats.enquiries}
icon="📨"
subtitle="New leads"
color="from-indigo-500 to-violet-500"
/>

<StatCard
title="Revenue"
value={`₹${stats.revenue.toLocaleString()}`}
icon="💰"
subtitle="Monthly income"
color="from-emerald-500 to-teal-500"
/>

</DashboardGrid>

  );
}
