
import DashboardHeader from "@/components/admin/dashboard/DashboardHeader";
import DashboardStats from "@/components/admin/dashboard/DashboardStats";

import { loadDashboardStats } from "@/actions/dashboard/getDashboardStats";
import RevenueChart from "@/components/admin/dashboard/RevenueChart"; 
import VisitorsChart from "@/components/admin/dashboard/VisitorsChart";
import RecentEnquiries from "@/components/admin/dashboard/RecentEnquiries";
import { loadRecentEnquiries } from "@/actions/dashboard/getRecentEnquiries";
import TopBusinesses from "@/components/admin/dashboard/TopBusinesses";
import { loadTopBusinesses } from "@/actions/dashboard/getTopBusinesses";
import RecentReviews from "@/components/admin/dashboard/RecentReviews";
import { loadRecentReviews } from "@/actions/dashboard/getRecentReviews";
import SubscriptionSummary from "@/components/admin/dashboard/SubscriptionSummary";
import { loadSubscriptionSummary } from "@/actions/dashboard/getSubscriptionSummary";
import RecentOwners from "@/components/admin/dashboard/RecentOwners";
import { loadRecentOwners } from "@/actions/dashboard/getRecentOwners";
import RecentBusinesses from "@/components/admin/dashboard/RecentBusinesses";
import { loadRecentBusinesses } from "@/actions/dashboard/getRecentBusinesses";
import CategoryPerformance from "@/components/admin/dashboard/CategoryPerformance";
import { loadCategoryPerformance } from "@/actions/dashboard/getCategoryPerformance";
import QuickActions from "@/components/admin/dashboard/QuickActions";
import PlatformHealth from "@/components/admin/dashboard/PlatformHealth";
import { loadPlatformHealth } from "@/actions/dashboard/getPlatformHealth";
import Hero from "@/components/admin/dashboard/Hero";
import ActivityTimeline from "@/components/admin/dashboard/ActivityTimeline";
import { loadActivityTimeline } from "@/actions/dashboard/getActivityTimeline";
import DashboardFilters from "@/components/admin/dashboard/DashboardFilters";
import { DashboardProvider } from "@/contexts/DashboardContext";
import CommandRibbon from "@/components/admin/dashboard/CommandRibbon";
import { loadRevenueChart } from "@/actions/dashboard/getRevenueChart";

export default async function AdminDashboard() {
  const stats = await loadDashboardStats();
  const enquiries = await loadRecentEnquiries();
  const topBusinesses = await loadTopBusinesses();
  const reviews = await loadRecentReviews();
  
  const recentBusinesses = await loadRecentBusinesses();
  const categories = await loadCategoryPerformance();
  const platformHealth = await loadPlatformHealth();
  const recentOwners = await loadRecentOwners();
  const activities = await loadActivityTimeline();
  const subscriptionSummary = await loadSubscriptionSummary();
  const revenue = await loadRevenueChart();

 
  return (
    <DashboardProvider>
    <div className="min-h-screen bg-gradient-to-br 
from-slate-50
via-slate-100
to-blue-50">
      <div className="max-w-[1600px] mx-auto px-5 py-8 space-y-10">
      {/* Header */}

      <Hero />  
      <CommandRibbon />
      
      <DashboardFilters />
      {/* Statistics */}
      <DashboardStats stats={stats} />

    <div className="grid lg:grid-cols-2 gap-8">
         <SubscriptionSummary summary={subscriptionSummary} />
         <QuickActions />
    </div>
      {/* Charts Placeholder */}
      <div className="grid lg:grid-cols-2 gap-8">
        <RevenueChart data={revenue} />
        <VisitorsChart />
      </div>

      {/* Bottom Section */}

      <div className="grid lg:grid-cols-2 gap-8">

        <RecentEnquiries enquiries={enquiries} />
        <RecentReviews reviews={reviews} />
        
        <TopBusinesses businesses={topBusinesses} />
        <RecentBusinesses businesses={recentBusinesses} />

        <CategoryPerformance categories={categories} />
        <PlatformHealth health={platformHealth} />
        
        <ActivityTimeline activities={activities} />
  
        
        
      </div>
</div> 

    </div>
    </DashboardProvider>

  );
}

