
import { auth } from "@/lib/auth/auth";
import { redirect } from "next/navigation";
import OwnerSidebar from "@/components/owner/OwnerSidebar";

export default async function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "OWNER") {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen bg-slate-100">

      <OwnerSidebar />

      <main className="flex-1 p-8">
        {children}
      </main>

    </div>
  );
}
