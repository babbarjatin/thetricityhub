import AdminStats from "@/components/admin/AdminStats";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Dashboard</h1>

        <p className="text-gray-500">Welcome to The TriCityHUB Admin Panel</p>
      </div>

      <AdminStats />
    </div>
  );
}
