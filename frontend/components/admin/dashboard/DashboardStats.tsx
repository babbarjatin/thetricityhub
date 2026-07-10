
import {
  Building2,
  Users,
  UserCheck,
  MessageSquare,
  IndianRupee,
  Star,
  Crown,
} from "lucide-react";

import StatCard from "@/components/ui/StatCard";

interface Props {
  stats: {
    businesses: number;
    owners: number;
    users: number;
    enquiries: number;
    reviews: number;
    premium: number;
    gold: number;
    revenue: number;
  };
}

export default function DashboardStats({
  stats,
}: Props) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

      <StatCard
        icon={<Building2 size={28} />}
        title="Businesses"
        value={stats.businesses}
        trend={12}
      />

      <StatCard
        icon={<UserCheck size={28} />}
        title="Owners"
        value={stats.owners}
        trend={8}
      />

      <StatCard
        icon={<Users size={28} />}
        title="Users"
        value={stats.users}
      />

      <StatCard
        icon={<MessageSquare size={28} />}
        title="Enquiries"
        value={stats.enquiries}
        trend={18}
      />

      <StatCard
        icon={<Star size={28} />}
        title="Reviews"
        value={stats.reviews}
        trend={4}
      />

      <StatCard
        icon={<Crown size={28} />}
        title="Premium"
        value={stats.premium}
        trend={10}
      />

      <StatCard
        icon={<Crown size={28} />}
        title="Gold"
        value={stats.gold}
        trend={7}
      />

      <StatCard
        icon={<IndianRupee size={28} />}
        title="Revenue"
        value={`₹${stats.revenue.toLocaleString()}`}
        trend={24}
      />

    </div>
  );
}
