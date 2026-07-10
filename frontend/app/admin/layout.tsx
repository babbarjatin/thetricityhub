import Link from "next/link";
import { auth } from "@/lib/auth/auth"; import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) { redirect("/login"); }
  if (session.user.role !== "ADMIN") { redirect("/"); }
  return (
    <div className="min-h-screen flex bg-slate-100">

      {/* Sidebar */}

      <AdminSidebar/>
      
      {/* Main */}

      <main className="pt-0 px-8 pb-8">

        {children}

      </main>

    </div>
  );
}